import { NextResponse } from "next/server";
import { Resend } from "resend";
import { leadSchema, MIN_FILL_MS } from "@/lib/lead-schema";
import { siteConfig } from "@/lib/site-config";

export const runtime = "nodejs";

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

  // --- spam checks (return ok:true so bots get no signal, but skip side-effects) ---
  const isSpam =
    (data.company && data.company.length > 0) ||
    (typeof data.ts === "number" && Date.now() - data.ts < MIN_FILL_MS);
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
        subject: `New consultation lead: ${data.fullName} (${data.procedure})`,
        text: [
          `New lead from the ${siteConfig.practice} landing page`,
          ``,
          `Name:      ${data.fullName}`,
          `Email:     ${data.email}`,
          `Phone:     ${data.phone}`,
          `Procedure: ${data.procedure}`,
          `Message:   ${data.message || "(none)"}`,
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
    });
  }

  return NextResponse.json({ ok: true, leadId });
}
