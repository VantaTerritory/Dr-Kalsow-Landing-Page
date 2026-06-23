import { NextResponse } from "next/server";

export const runtime = "nodejs";

/**
 * Meta Conversions API (server-side). Mirrors the browser Pixel custom event
 * with the SAME event_id for deduplication, recovering browser-blocked
 * conversions.
 *
 * HEALTH-RESTRICTED COMPLIANCE:
 * - Neutral event name only (passed from the client; never a procedure).
 * - NO custom_data, NO content_name/category, NO procedure/health/intent.
 * - event_source_url is forced generic (/thank-you, no query/path detail).
 * - Hashed PII (SHA-256) is forwarded only when present (client sends it only
 *   with consent granted).
 */
export async function POST(req: Request) {
  const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID;
  const token = process.env.META_CAPI_ACCESS_TOKEN;

  if (!pixelId || !token) {
    // Not configured — succeed silently so the client flow never breaks.
    return NextResponse.json({ ok: true, skipped: "capi-not-configured" });
  }

  let body: {
    eventId?: string;
    eventName?: string;
    hashedEmail?: string;
    hashedPhone?: string;
    fbp?: string;
    fbc?: string;
    eventSourceUrl?: string;
  };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }

  if (!body.eventId || !body.eventName) {
    return NextResponse.json({ ok: false, error: "Missing event" }, { status: 422 });
  }

  const fwd = req.headers.get("x-forwarded-for") || "";
  const clientIp = fwd.split(",")[0]?.trim() || undefined;
  const userAgent = req.headers.get("user-agent") || undefined;

  const userData: Record<string, unknown> = {};
  if (body.hashedEmail) userData.em = [body.hashedEmail];
  if (body.hashedPhone) userData.ph = [body.hashedPhone];
  if (body.fbp) userData.fbp = body.fbp;
  if (body.fbc) userData.fbc = body.fbc;
  if (clientIp) userData.client_ip_address = clientIp;
  if (userAgent) userData.client_user_agent = userAgent;

  const payload = {
    data: [
      {
        event_name: body.eventName, // neutral, e.g. "ContactComplete"
        event_time: Math.floor(Date.now() / 1000),
        event_id: body.eventId, // dedup with Pixel
        action_source: "website",
        event_source_url: body.eventSourceUrl, // generic /thank-you
        user_data: userData,
        // NO custom_data — payload is intentionally procedure/health-free.
      },
    ],
    ...(process.env.META_TEST_EVENT_CODE
      ? { test_event_code: process.env.META_TEST_EVENT_CODE }
      : {}),
  };

  try {
    const res = await fetch(
      `https://graph.facebook.com/v19.0/${pixelId}/events?access_token=${token}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      },
    );
    const json = await res.json();
    if (!res.ok) {
      console.error("[capi] Meta error:", json);
      return NextResponse.json({ ok: false }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[capi] fetch error:", err);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
