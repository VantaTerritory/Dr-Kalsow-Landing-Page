/* ============================================================
   CONSENT-AWARE TRACKING HELPERS  (client-side)

   Architecture: GTM is the tag hub. This module only (a) manages
   Google Consent Mode v2 defaults/updates, (b) pushes neutral,
   procedure-free events to the dataLayer, and (c) mirrors the lead
   conversion to Meta (Pixel custom event + server CAPI) with a
   shared event_id for deduplication.

   HEALTH-RESTRICTED DOMAIN RULES (Meta classifies plastic surgery
   as Health & Wellness):
   - Neutral event name only ("ContactComplete"), never "Lead" or a
     procedure name. Register/approve it in Events Manager first.
   - No URL path/query, no content_name/category, no procedure or
     condition data in anything sent to Meta.
   - PII is hashed (SHA-256) and only sent with consent granted.
   ============================================================ */

export const CONSENT_COOKIE = "dps_consent";
export const NEUTRAL_LEAD_EVENT = "ContactComplete"; // approve in Events Manager

const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID;

type ConsentState = "granted" | "denied";

declare global {
  interface Window {
    dataLayer: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

/* ---------- cookies ---------- */
export function getCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : null;
}

function setCookie(name: string, value: string, days = 180) {
  if (typeof document === "undefined") return;
  const expires = new Date(Date.now() + days * 864e5).toUTCString();
  document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/; SameSite=Lax`;
}

export function getStoredConsent(): ConsentState | null {
  const v = getCookie(CONSENT_COOKIE);
  return v === "granted" || v === "denied" ? v : null;
}

export function hasConsent(): boolean {
  return getStoredConsent() === "granted";
}

/* ---------- dataLayer ---------- */
function dl(): Window["dataLayer"] {
  if (typeof window === "undefined") return [];
  window.dataLayer = window.dataLayer || [];
  return window.dataLayer;
}

export function pushEvent(event: string, params: Record<string, unknown> = {}) {
  dl().push({ event, ...params });
}

/* ---------- Google Consent Mode v2 ---------- */
/** Called inline before GTM loads — everything denied by default. */
export const CONSENT_DEFAULT_SNIPPET = `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('consent','default',{
  'ad_storage':'denied',
  'analytics_storage':'denied',
  'ad_user_data':'denied',
  'ad_personalization':'denied',
  'functionality_storage':'granted',
  'security_storage':'granted',
  'wait_for_update': 500
});
`;

export function updateConsent(granted: boolean) {
  const state: ConsentState = granted ? "granted" : "denied";
  setCookie(CONSENT_COOKIE, state);
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("consent", "update", {
      ad_storage: state,
      analytics_storage: state,
      ad_user_data: state,
      ad_personalization: state,
    });
  }
  pushEvent("consent_update", { consent: state });
  if (granted) loadMetaPixel();
}

/* ---------- Meta Pixel (lazy, consent-gated) ---------- */
let pixelLoaded = false;
export function loadMetaPixel() {
  if (pixelLoaded || !META_PIXEL_ID || typeof window === "undefined") return;
  pixelLoaded = true;
  /* eslint-disable */
  (function (f: any, b, e, v) {
    if (f.fbq) return;
    const n: any = (f.fbq = function () {
      n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
    });
    if (!f._fbq) f._fbq = n;
    n.push = n;
    n.loaded = true;
    n.version = "2.0";
    n.queue = [];
    const t = b.createElement(e) as HTMLScriptElement;
    t.async = true;
    t.src = v;
    const s = b.getElementsByTagName(e)[0];
    s.parentNode?.insertBefore(t, s);
  })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
  /* eslint-enable */
  window.fbq?.("init", META_PIXEL_ID);
  window.fbq?.("track", "PageView");
}

/* ---------- Events (all consent-gated) ---------- */
export function trackFormStart() {
  if (!hasConsent()) return;
  pushEvent("form_start");
}

export function trackClickToCall() {
  if (!hasConsent()) return;
  pushEvent("click_to_call");
  // neutral custom Meta event (no procedure context)
  window.fbq?.("trackCustom", "CallClick", {}, undefined);
}

/**
 * Fire the lead conversion. Call ONLY from /thank-you.
 * - GA4 generate_lead + Google Ads conversion (Enhanced Conversions)
 *   are fired by GTM off the `lead_complete` dataLayer event; we attach
 *   hashed PII (sha256) for EC.
 * - Meta Pixel custom event + server CAPI share `eventId` for dedup.
 * Nothing here carries a procedure name or any health context.
 */
export async function trackLeadComplete(opts: {
  eventId: string;
  hashedEmail?: string;
  hashedPhone?: string;
}) {
  if (!hasConsent()) return;
  const { eventId, hashedEmail, hashedPhone } = opts;

  // Google (GA4 + Ads EC via GTM)
  pushEvent("lead_complete", {
    event_id: eventId,
    enhanced_conversion_data: {
      sha256_email_address: hashedEmail,
      sha256_phone_number: hashedPhone,
    },
  });

  // Meta Pixel (browser) — neutral event name, deduped by eventID
  window.fbq?.("trackCustom", NEUTRAL_LEAD_EVENT, {}, { eventID: eventId });

  // Meta CAPI (server) — recovers browser-blocked conversions
  try {
    await fetch("/api/capi", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        eventId,
        eventName: NEUTRAL_LEAD_EVENT,
        hashedEmail,
        hashedPhone,
        fbp: getCookie("_fbp") ?? undefined,
        fbc: getCookie("_fbc") ?? undefined,
        // event_source_url intentionally generic (no procedure/query)
        eventSourceUrl:
          typeof window !== "undefined"
            ? `${window.location.origin}/thank-you`
            : undefined,
      }),
      keepalive: true,
    });
  } catch {
    // swallow — conversion tracking must never break the UX
  }
}
