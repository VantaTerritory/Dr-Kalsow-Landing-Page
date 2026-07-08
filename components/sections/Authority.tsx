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
                src="/img/team/kalsow-team.jpg"
                alt={`${siteConfig.surgeonShort} in consultation at the Madison Avenue practice`}
                width={300}
                height={170}
                style={{ objectPosition: "center 25%" }}
                loading="lazy"
              />
            </div>
            <div className="bento-item bento-3">
              <Image
                src="/img/team/dr-kalsow-whitecoat.jpg"
                alt={siteConfig.surgeonShort}
                width={300}
                height={170}
                style={{ objectPosition: "center 12%" }}
                loading="lazy"
              />
            </div>
            <div className="bento-item bento-4">
              <Image
                src="/img/team/dr-kalsow-or.jpg"
                alt={`${siteConfig.surgeonShort} in the operating room`}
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
            <a
              href="https://www.drkalsow.com/about-1"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
              style={{ marginTop: "auto", alignSelf: "flex-start" }}
            >
              More about Dr. Kalsow <span aria-hidden>→</span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
