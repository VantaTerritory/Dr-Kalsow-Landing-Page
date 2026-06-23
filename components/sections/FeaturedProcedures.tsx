import { featuredProcedures } from "@/lib/procedures-config";
import { Eyebrow, Divider } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/motion/Reveal";

/**
 * Data-driven featured procedure cards. Each CTA scrolls to the lead form
 * (#consult) — never to another page (keep visitors on the LP).
 * `exclude` drops a slug for per-procedure variant cross-sell.
 */
export function FeaturedProcedures({ exclude }: { exclude?: string }) {
  const items = featuredProcedures.filter((p) => p.slug !== exclude);
  return (
    <section className="bg-cream section-py-lg" id="procedures">
      <div className="container">
        <div className="section-header">
          <Eyebrow ornament="diamond">Our Expertise</Eyebrow>
          <h2 className="h-sec">
            A complete approach to
            <br />
            <em>aesthetic surgery.</em>
          </h2>
          <Divider center width={160} />
        </div>

        <div className="procedures-grid">
          {items.map((p, i) => (
            <Reveal key={p.slug} className="procedure-card procedure-card-text" delay={(i % 3) * 70}>
              <div className="procedure-card-body">
                <span className="procedure-number-text">{String(i + 1).padStart(2, "0")}</span>
                <h3>{p.name}</h3>
                <p>{p.blurb}</p>
                <a href="#consult" className="link-arrow procedure-card-cta">
                  Book {p.name} consult →
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
