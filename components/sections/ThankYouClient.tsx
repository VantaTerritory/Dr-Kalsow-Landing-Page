"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { siteConfig, RESPONSE_TIME } from "@/lib/site-config";
import { trackLeadComplete } from "@/lib/tracking";
import { CallLink } from "@/components/ui/CallLink";
import { FormSuccess } from "@/components/sections/LeadForm";
import { LEAD_HANDOFF_KEY } from "@/components/sections/LeadForm";

/**
 * Conversion-firing confirmation. ALL lead conversions fire here (never on a
 * procedure-bearing page), keeping the reporting page free of health context.
 * Reads the handoff (eventId + hashed PII) left by the form in sessionStorage.
 */
export function ThankYouClient() {
  const fired = useRef(false);

  useEffect(() => {
    if (fired.current) return;
    fired.current = true;
    try {
      const raw = sessionStorage.getItem(LEAD_HANDOFF_KEY);
      if (raw) {
        const { eventId, hashedEmail, hashedPhone } = JSON.parse(raw) as {
          eventId: string;
          hashedEmail?: string;
          hashedPhone?: string;
        };
        if (eventId) {
          void trackLeadComplete({ eventId, hashedEmail, hashedPhone });
        }
        sessionStorage.removeItem(LEAD_HANDOFF_KEY);
      }
    } catch {
      /* no-op */
    }
  }, []);

  return (
    <main className="section-py-lg" style={{ minHeight: "70vh", display: "grid", placeItems: "center" }}>
      <div className="container-tight" style={{ textAlign: "center" }}>
        <FormSuccess>
          <h1 className="h-sec" style={{ marginTop: "var(--space-3)" }}>
            Thank you, <em>we&apos;ve got it.</em>
          </h1>
          <p
            style={{
              fontFamily: "var(--font-sans)",
              color: "var(--text-secondary)",
              maxWidth: 520,
              margin: "var(--space-3) auto var(--space-5)",
              lineHeight: 1.7,
            }}
          >
            A member of {siteConfig.practice} will reach out within{" "}
            <strong>{RESPONSE_TIME}</strong> to confirm your consultation with{" "}
            {siteConfig.surgeonShort}. Prefer to talk now? We&apos;d love to hear from you.
          </p>
          <div className="final-cta-actions">
            <CallLink className="btn-primary">
              {siteConfig.cta.call} · {siteConfig.phone.display}
            </CallLink>
            <a
              href={siteConfig.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              Follow on Instagram
            </a>
          </div>
          <p style={{ marginTop: "var(--space-6)" }}>
            <Link href="/" className="link-arrow">
              ← Back to home
            </Link>
          </p>
        </FormSuccess>
      </div>
    </main>
  );
}
