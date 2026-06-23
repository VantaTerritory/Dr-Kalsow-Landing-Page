"use client";

import Script from "next/script";
import { CONSENT_DEFAULT_SNIPPET } from "@/lib/tracking";

/**
 * Loads Google Consent Mode v2 defaults (everything denied) INLINE before
 * GTM, then loads the GTM container. GA4 fires consent-mode-aware (cookieless
 * pings while denied). Meta Pixel is NOT loaded here — it loads only after
 * consent is granted (see lib/tracking → loadMetaPixel).
 *
 * No-ops cleanly if NEXT_PUBLIC_GTM_ID is unset (e.g. local dev).
 */
export function GtmScript() {
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID;

  return (
    <>
      {/* 1. Consent defaults — must run before any tag (root layout is the
          supported place for beforeInteractive in App Router) */}
      {/* eslint-disable-next-line @next/next/no-before-interactive-script-outside-document */}
      <Script id="consent-default" strategy="beforeInteractive">
        {CONSENT_DEFAULT_SNIPPET}
      </Script>

      {/* 2. GTM container */}
      {gtmId ? (
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`}
        </Script>
      ) : null}
    </>
  );
}

/** <noscript> GTM fallback — render inside <body> in the root layout. */
export function GtmNoScript() {
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID;
  if (!gtmId) return null;
  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
        height="0"
        width="0"
        style={{ display: "none", visibility: "hidden" }}
        title="gtm"
      />
    </noscript>
  );
}
