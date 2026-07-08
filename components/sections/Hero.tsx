import Image from "next/image";
import { siteConfig } from "@/lib/site-config";
import { Divider } from "@/components/ui/Eyebrow";
import { CallLink } from "@/components/ui/CallLink";

/**
 * Above-the-fold conversion hero. Split layout: copy + CTAs on the left,
 * arched portrait panel on the right. Fits within ~100vh under the header.
 *
 * VARIANT: pass `headline` / `sub` to render a per-procedure variant hero
 * (see procedures-config.ts VARIANT TEMPLATE).
 */
export function Hero({
  headline,
  sub,
}: {
  headline?: React.ReactNode;
  sub?: string;
}) {
  return (
    <section className="hero" id="top">
      <div className="hero-content">
        <h1 className="h-hero">
          {headline ?? (
            <>
              The art of refined
              <br />
              <em>natural beauty.</em>
            </>
          )}
        </h1>

        <Divider />

        <p className="hero-lead">{sub ?? siteConfig.sub}</p>

        <div className="hero-cta-group">
          <a href="#consult" className="btn-primary">
            {siteConfig.cta.primary} <span aria-hidden>→</span>
          </a>
          <CallLink className="btn-secondary" aria-label={`Call ${siteConfig.phone.display}`}>
            {siteConfig.cta.call}
          </CallLink>
        </div>
      </div>

      <div className="hero-image-panel">
        <Image
          className="hero-image"
          src={siteConfig.authority.portrait}
          alt={`${siteConfig.surgeon}, ${siteConfig.credentials}`}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          priority
        />
        <div className="hero-meta">
          <span>MADISON AVENUE</span>
          <span>NEW YORK CITY</span>
        </div>
      </div>
    </section>
  );
}
