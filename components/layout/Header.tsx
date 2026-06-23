import Link from "next/link";
import { Phone } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { CallLink } from "@/components/ui/CallLink";

/**
 * Sticky header with NO navigation menu (kills exit paths) — only the logo,
 * click-to-call, and one primary CTA. Topbar carries the NYC address + social.
 * The CTA anchors to #consult on the LP; on /thank-you it returns home.
 */
export function Header({ ctaHref = "/#consult" }: { ctaHref?: string }) {
  return (
    <>
      <div className="topbar">
        <div className="topbar-inner">
          <div className="topbar-left">
            <span>635 Madison Ave, NYC</span>
            <span className="topbar-divider">·</span>
            <span>{siteConfig.phone.display}</span>
          </div>
          <div className="topbar-right">
            <span style={{ opacity: 0.7 }}>FOLLOW</span>
            <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer">
              IG
            </a>
            <a href={siteConfig.social.youtube} target="_blank" rel="noopener noreferrer">
              YT
            </a>
            <a href={siteConfig.social.facebook} target="_blank" rel="noopener noreferrer">
              FB
            </a>
          </div>
        </div>
      </div>

      <header className="header">
        <div className="header-inner">
          <Link href="/" className="logo-group" aria-label={siteConfig.surgeon}>
            <span className="logo-mark">SK</span>
            <span className="logo-divider" />
            <span className="logo-name">DR. SERGEI KALSOW</span>
          </Link>

          <div className="header-actions">
            <CallLink className="header-phone" aria-label={`Call ${siteConfig.phone.display}`}>
              <Phone className="header-phone-icon" size={16} aria-hidden />
              <span className="phone-text">{siteConfig.phone.display}</span>
            </CallLink>
            <a href={ctaHref} className="btn-primary header-cta">
              <span className="header-cta-full">{siteConfig.cta.primary}</span>
              <span className="header-cta-short">{siteConfig.cta.primaryShort}</span>
            </a>
          </div>
        </div>
      </header>
    </>
  );
}
