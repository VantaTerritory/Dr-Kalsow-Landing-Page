import Image from "next/image";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/motion/Reveal";

/** "Our Practice": clinic photos + copy describing the private NYC space. */
export function OfficeShowcase() {
  return (
    <section className="bg-aubergine section-py-lg" id="practice">
      <div className="container">
        <div className="office-grid">
          <Reveal className="office-copy">
            <Eyebrow ornament="diamond" dark>
              Our Practice
            </Eyebrow>
            <h2 className="h-sec">
              A private practice on <em>Madison Avenue.</em>
            </h2>
            <p>
              Step into a discreet, fully private practice designed for comfort and confidentiality.
              Floor-to-ceiling windows frame the Manhattan skyline while you are cared for in a calm,
              modern setting, never a crowded clinic.
            </p>
            <p>
              From your first consultation through recovery, you are looked after by Dr. Kalsow and a
              dedicated team in an accredited, state-of-the-art facility.
            </p>
          </Reveal>

          <Reveal className="office-gallery" delay={80}>
            <div className="office-cell office-cell-tall">
              <Image src="/img/office/office-lounge.jpg" alt="Private patient lounge with Manhattan views" fill sizes="(max-width:768px) 100vw, 30vw" loading="lazy" />
            </div>
            <div className="office-cell">
              <Image src="/img/office/office-reception.jpg" alt="Reception lounge overlooking the Manhattan skyline" fill sizes="(max-width:768px) 50vw, 25vw" loading="lazy" />
            </div>
            <div className="office-cell">
              <Image src="/img/office/office-suite.jpg" alt="Comfortable consultation lounge" fill sizes="(max-width:768px) 50vw, 25vw" loading="lazy" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
