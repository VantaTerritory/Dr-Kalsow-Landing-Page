import Image from "next/image";
import { siteConfig } from "@/lib/site-config";
import { Eyebrow, Divider } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/motion/Reveal";

/** Credibility block — bento + portrait + condensed doctor letter + creds. */
export function Authority() {
  const a = siteConfig.authority;
  return (
    <section className="bg-white section-py-lg" id="about">
      <div className="container">
        <div className="about-grid">
          <Reveal className="bento">
            <div className="bento-item bento-1">
              <Image
                src="/img/portrait/dr-kalsow-home.jpg"
                alt={siteConfig.surgeon}
                width={400}
                height={560}
                style={{ objectPosition: "center 20%" }}
                loading="lazy"
              />
            </div>
            <div className="bento-item bento-2">
              <Image
                src="/img/team/team-aesthetics.jpg"
                alt="Dreams Plastic Surgery aesthetics team"
                width={300}
                height={170}
                style={{ objectPosition: "center 25%" }}
                loading="lazy"
              />
            </div>
            <div className="bento-item bento-3">
              <Image
                src="/img/team/team-surgeons.jpg"
                alt={`${siteConfig.surgeonShort} with the surgical team`}
                width={300}
                height={170}
                style={{ objectPosition: "center 20%" }}
                loading="lazy"
              />
            </div>
            <div className="bento-item bento-4">
              <Image
                src="/img/team/team-group.jpg"
                alt={`${siteConfig.surgeonShort} and the full Dreams Plastic Surgery team`}
                width={600}
                height={200}
                style={{ objectPosition: "center 30%" }}
                loading="lazy"
              />
            </div>
          </Reveal>

          <Reveal className="about-body" delay={80}>
            <Eyebrow ornament="leaf">{a.eyebrow}</Eyebrow>
            <h2 className="h-display">
              {a.heading.split("\n").map((line, i) => (
                <span key={i}>
                  {line}
                  {i === 0 ? <br /> : null}
                </span>
              ))}
            </h2>
            <Divider />
            {a.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            <div className="about-credentials">
              {a.credentials.map((c) => (
                <span className="about-cred-pill" key={c}>
                  {c}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
