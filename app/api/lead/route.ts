import { NextResponse } from "next/server";
import { Resend } from "resend";
import { HONEYPOT_FIELD, leadSchema, MIN_FILL_MS } from "@/lib/lead-schema";
import { siteConfig } from "@/lib/site-config";
import { normalizeAttribution, type LeadAttribution } from "@/lib/lead-attribution";
import { classifySource, DECLARED_LABELS, parseDeclaredSource } from "@/lib/lead-source";

export const runtime = "nodejs";

/** utm_* + click IDs in one line; "—" when the session carried none. */
function campaignLine(a: LeadAttribution | undefined) {
  if (!a) return "—";
  const utm = [a.utmSource, a.utmMedium, a.utmCampaign, a.utmTerm, a.utmContent]
    .filter(Boolean)
    .join(" / ");
  const ids = (["gclid", "gbraid", "wbraid", "fbclid", "msclkid"] as const)
    .filter((k) => a[k])
    .map((k) => `${k} ${a[k]}`);
  return [utm, ...ids].filter(Boolean).join(" · ") || "—";
}

/**
 * Google Ads click data, one fixed "key: value" line per parameter, "—" when
 * the visit did not carry it. Same keys and order as the email sent by
 * drkalsow-website (/api/consultation), so the Hub parses both the same way.
 */
function adsLines(a: LeadAttribution | undefined) {
  const rows: [string, string | undefined][] = [
    ["gclid", a?.gclid],
    ["gbraid", a?.gbraid],
    ["wbraid", a?.wbraid],
    ["utm_source", a?.utmSource],
    ["utm_medium", a?.utmMedium],
    ["utm_campaign", a?.utmCampaign],
    ["utm_term", a?.utmTerm],
    ["utm_content", a?.utmContent],
    ["campaign_id", a?.campaignId],
    ["gad_campaignid", a?.gadCampaignId],
    ["ad_id", a?.adId],
    ["landing_url", a?.landingUrl],
  ];
  return rows.map(([key, value]) => `${key}: ${value || "—"}`);
}

/**
 * Validates the lead, runs spam checks (honeypot + time-trap), emails the
 * practice via Resend, and returns a random leadId used as the conversion
 * event_id (for Pixel↔CAPI dedup on /thank-you).
 *
 * NOTE: procedure/message DO go to Resend/CRM (the practice needs them) but
 * are NEVER forwarded to ad platforms. Conversions fire on /thank-you only.
 */
export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Validation failed" },
      { status: 422 },
    );
  }
  const data = parsed.data;

  // --- lead source: re-sanitized and classified HERE, never trusted from the client.
  // Internal only: goes to the practice email, never to /api/capi, Pixel or dataLayer.
  const attribution = normalizeAttribution(data.attribution);
  const declared = parseDeclaredSource(data.declaredSource);
  const source = classifySource(attribution);

  // --- spam checks (return ok:true so bots get no signal, but skip side-effects) ---
  const isSpam = typeof data.ts === "number" && Date.now() - data.ts < MIN_FILL_MS;
  // A filled honeypot is not dropped: autofill can reach hidden inputs, and a
  // lost patient costs more than a spam email. It is delivered, flagged.
  const suspect = Boolean(data[HONEYPOT_FIELD]?.trim());
  const leadId = crypto.randomUUID();
  if (isSpam) {
    return NextResponse.json({ ok: true, leadId });
  }

  // --- notify the practice via Resend ---
  const apiKey = process.env.RESEND_API_KEY;
  const notify = process.env.LEAD_NOTIFY_EMAIL;
  if (apiKey && notify) {
    try {
      const resend = new Resend(apiKey);
      const from = process.env.LEAD_FROM_EMAIL || "Dreams Plastic Surgery <onboarding@resend.dev>";
      await resend.emails.send({
        from,
        to: notify.split(",").map((e) => e.trim()),
        replyTo: data.email,
        subject: `${suspect ? "[Possible spam] " : ""}New consultation lead: ${data.fullName} (${data.procedure})`,
        text: [
          `Lead source (detected):            ${source.label}`,
          `Detection evidence:                ${source.evidence}`,
          `Lead source (declared by patient): ${declared ? DECLARED_LABELS[declared] : "Not answered"}`,
          ``,
          `New lead from the ${siteConfig.practice} landing page`,
          ``,
          `Name:      ${data.fullName}`,
          `Email:     ${data.email}`,
          `Phone:     ${data.phone}`,
          `Procedure: ${data.procedure}`,
          `Message:   ${data.message || "(none)"}`,
          ``,
          `Page submitted: ${attribution?.page || "—"}`,
          `Entry page:     ${attribution?.landingPage || "—"}`,
          `Campaign:       ${campaignLine(attribution)}`,
          `Referrer:       ${attribution?.referrer || "—"}`,
          ``,
          `GOOGLE ADS TRACKING`,
          ...adsLines(attribution),
          ``,
          `Lead ID:   ${leadId}`,
        ].join("\n"),
      });
    } catch (err) {
      console.error("[lead] Resend error:", err);
      // Still return ok so the visitor reaches /thank-you; lead can be recovered
      // from logs. Failing the UX over an email hiccup would lose the conversion.
    }
  } else {
    console.warn("[lead] RESEND_API_KEY/LEAD_NOTIFY_EMAIL not set — lead not emailed:", {
      leadId,
      name: data.fullName,
      procedure: data.procedure,
      source: source.channel,
    });
  }

  return NextResponse.json({ ok: true, leadId });
}
