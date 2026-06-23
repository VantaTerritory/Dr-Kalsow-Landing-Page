import { Award, Sparkles, Stethoscope, HeartHandshake } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";

/** Icon-driven value props bento (under the trust bar). */
const PROPS = [
  {
    Icon: Award,
    title: "Board-Certified",
    body: "A surgeon certified by the American Board of Plastic Surgery and leading aesthetic societies.",
  },
  {
    Icon: Sparkles,
    title: "Natural Results",
    body: "An artistic, natural-first philosophy. Refined outcomes that look like you, never overdone.",
  },
  {
    Icon: Stethoscope,
    title: "5,000+ Procedures",
    body: "Over 15 years and more than 5,000 surgeries performed, with safety at every step.",
  },
  {
    Icon: HeartHandshake,
    title: "Personalized Care",
    body: "The same surgeon from your first consultation through recovery: private, attentive, discreet.",
  },
];

export function ValueProps() {
  return (
    <section className="bg-cream section-py" aria-label="Why patients choose Dr. Kalsow">
      <div className="container">
        <div className="valueprops-grid">
          {PROPS.map(({ Icon, title, body }, i) => (
            <Reveal key={title} className="value-card" delay={(i % 4) * 60}>
              <span className="value-icon">
                <Icon size={24} strokeWidth={1.5} aria-hidden />
              </span>
              <div className="value-card-body">
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
