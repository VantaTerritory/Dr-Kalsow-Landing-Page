import { siteConfig } from "@/lib/site-config";
import { CallLink } from "@/components/ui/CallLink";

/** Repeat primary CTA + phone before the footer. */
export function FinalCta() {
  return (
    <section className="final-cta section-py-lg">
      <div className="container-tight">
        <h2 className="h-sec">
          Your journey to confidence <em>begins here.</em>
        </h2>
        <p className="final-cta-sub">
          {siteConfig.consultation.inPerson} · {siteConfig.consultation.virtual},{" "}
          {siteConfig.consultation.note}.
        </p>
        <div className="final-cta-actions">
          <a href="#consult" className="btn-light">
            {siteConfig.cta.primary} <span aria-hidden>→</span>
          </a>
          <CallLink className="btn-secondary" aria-label={`Call ${siteConfig.phone.display}`}>
            {siteConfig.cta.call} · {siteConfig.phone.display}
          </CallLink>
        </div>
      </div>
    </section>
  );
}
