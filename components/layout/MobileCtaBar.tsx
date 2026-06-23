"use client";

import { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { trackClickToCall } from "@/lib/tracking";

/**
 * Fixed bottom CTA bar on mobile only (CSS-gated to ≤768px). Slides in after
 * the visitor scrolls past the hero — appearance signals "now's the time".
 */
export function MobileCtaBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`mobile-cta-bar${visible ? " is-visible" : ""}`} aria-label="Quick actions">
      <a
        href={`tel:${siteConfig.phone.tel}`}
        className="mobile-cta-call"
        onClick={() => trackClickToCall()}
        aria-label={`Call ${siteConfig.phone.display}`}
      >
        <Phone size={15} aria-hidden /> {siteConfig.cta.call}
      </a>
      <a href="#consult" className="mobile-cta-book">
        {siteConfig.cta.primary}
      </a>
    </nav>
  );
}
