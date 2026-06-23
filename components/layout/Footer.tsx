import { siteConfig } from "@/lib/site-config";
import { CallLink } from "@/components/ui/CallLink";

/** Minimal footer — brand, contact, socials, legal. No sprawling sitemap. */
export function Footer() {
  const nyc = siteConfig.locations[0];
  return (
    <>
      <footer className="footer-main-bg">
        <div className="container">
          <div className="footer-main">
            <div className="footer-brand-block">
              <p className="footer-brand-mark">SK</p>
              <p className="footer-brand-name">DR. SERGEI KALSOW</p>
              <p className="footer-tagline">
                Board-Certified Plastic &amp; Reconstructive Surgery. Refined results, naturally.
              </p>
              <div className="footer-socials">
                <a href={siteConfig.social.instagram} className="footer-social" aria-label="Instagram" target="_blank" rel="noopener noreferrer">
                  IG
                </a>
                <a href={siteConfig.social.youtube} className="footer-social" aria-label="YouTube" target="_blank" rel="noopener noreferrer">
                  YT
                </a>
                <a href={siteConfig.social.facebook} className="footer-social" aria-label="Facebook" target="_blank" rel="noopener noreferrer">
                  FB
                </a>
              </div>
            </div>

            <nav aria-label="Footer contact">
              <p className="footer-col-title">CONTACT</p>
              <ul className="footer-col-list">
                <li>
                  <CallLink>{siteConfig.phone.display}</CallLink>
                </li>
                <li>
                  <a href={nyc.directions} target="_blank" rel="noopener noreferrer">
                    {nyc.address}
                  </a>
                </li>
                <li>{nyc.cityState}</li>
                <li>
                  <a href="#consult">{siteConfig.cta.primary}</a>
                </li>
              </ul>
            </nav>

            <nav aria-label="Footer legal">
              <p className="footer-col-title">LEGAL</p>
              <ul className="footer-col-list">
                <li>
                  <a href={siteConfig.legal.privacy}>Privacy Policy</a>
                </li>
                <li>
                  <a href={siteConfig.legal.terms}>Terms</a>
                </li>
                <li>
                  <a href={siteConfig.legal.accessibility}>Accessibility</a>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </footer>

      <div className="footer-legal-bg">
        <div className="container">
          <div className="footer-legal">
            <span>© {new Date().getFullYear()} {siteConfig.surgeonShort}. All rights reserved.</span>
            <div className="footer-legal-links">
              <a href={siteConfig.legal.privacy}>Privacy</a>
              <a href={siteConfig.legal.terms}>Terms</a>
              <a href={siteConfig.legal.accessibility}>Accessibility</a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
