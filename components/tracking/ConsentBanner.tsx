"use client";

import { useEffect, useState } from "react";
import { getStoredConsent, updateConsent, loadMetaPixel } from "@/lib/tracking";
import { siteConfig } from "@/lib/site-config";

/**
 * CMP banner gating Consent Mode v2 + Meta Pixel. Default denied; nothing
 * non-essential fires until the visitor accepts. On a returning visitor with
 * stored consent, re-applies it silently (and reloads the Pixel if granted).
 */
export function ConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const stored = getStoredConsent();
    if (stored === null) {
      // Show the banner once we know there's no stored choice (reads cookie).
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setVisible(true);
    } else if (stored === "granted") {
      // re-affirm granted consent for this session
      updateConsent(true);
      loadMetaPixel();
    }
  }, []);

  if (!visible) return null;

  const accept = () => {
    updateConsent(true);
    setVisible(false);
  };
  const decline = () => {
    updateConsent(false);
    setVisible(false);
  };

  return (
    <div role="dialog" aria-label="Cookie consent" className="consent-banner">
      <p className="consent-copy">
        We use cookies and similar technologies to measure ad performance and improve your
        experience. See our{" "}
        <a href={siteConfig.legal.privacy}>Privacy Policy</a>.
      </p>
      <div className="consent-actions">
        <button type="button" className="consent-decline" onClick={decline}>
          Decline
        </button>
        <button type="button" className="consent-accept" onClick={accept}>
          Accept
        </button>
      </div>

      <style jsx>{`
        .consent-banner {
          position: fixed;
          left: 16px;
          right: 16px;
          bottom: 16px;
          z-index: var(--z-toast);
          max-width: 520px;
          margin: 0 auto;
          background: var(--bg-surface);
          border: 0.5px solid var(--border-medium);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-modal);
          padding: 18px 20px;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 14px;
        }
        .consent-copy {
          flex: 1;
          min-width: 240px;
          margin: 0;
          font-size: 12px;
          line-height: 1.55;
          color: var(--text-secondary);
          font-family: var(--font-sans);
        }
        .consent-copy a {
          text-decoration: underline;
          color: var(--text-accent);
        }
        .consent-actions {
          display: flex;
          gap: 10px;
          flex-shrink: 0;
        }
        .consent-accept,
        .consent-decline {
          font-size: 11px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          font-weight: 500;
          border-radius: 8px;
          padding: 11px 20px;
          cursor: pointer;
        }
        .consent-accept {
          background: var(--color-primary-800);
          color: var(--text-on-dark);
          border: none;
        }
        .consent-decline {
          background: transparent;
          color: var(--text-secondary);
          border: 0.5px solid var(--border-medium);
        }
      `}</style>
    </div>
  );
}
