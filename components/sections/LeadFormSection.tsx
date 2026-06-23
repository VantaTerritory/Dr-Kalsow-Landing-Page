import Image from "next/image";
import { siteConfig } from "@/lib/site-config";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { LeadForm } from "@/components/sections/LeadForm";

/** Primary conversion block (#consult). The fee line qualifies the lead. */
export function LeadFormSection() {
  return (
    <section className="form-section" id="consult">
      <div className="form-image">
        <Image
          src="/img/team/team-portrait.jpg"
          alt={`${siteConfig.surgeon} and team`}
          fill
          sizes="(max-width:768px) 100vw, 50vw"
          style={{ objectPosition: "center 28%" }}
          loading="lazy"
        />
      </div>
      <div className="form-content">
        <Eyebrow ornament="card">Request a Consultation</Eyebrow>
        <h2 className="h-display">
          Begin your <em>journey.</em>
        </h2>
        <p className="form-helper">
          Consultation fee: <strong>{siteConfig.consultation.inPerson}</strong> ·{" "}
          <strong>{siteConfig.consultation.virtual}</strong>. {siteConfig.consultation.note}.
        </p>
        <LeadForm variant="full" idPrefix="main" />
      </div>
    </section>
  );
}
