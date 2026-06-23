import { Eyebrow } from "@/components/ui/Eyebrow";
import { siteConfig } from "@/lib/site-config";

const CLASS_MAP: Record<string, string> = {
  Vogue: "press-vogue",
  "Harper's Bazaar": "press-bazaar",
  "The New York Times": "press-nyt",
  ELLE: "press-elle",
  Cosmopolitan: "press-cosmo",
  Glamour: "press-glamour",
};

/** Auto-scrolling press marquee (pause on hover, masked edges). */
export function Press() {
  const items = [...siteConfig.press, ...siteConfig.press]; // duplicate for seamless loop
  return (
    <section className="press-section-bg section-py" aria-label="In the press">
      <div className="container">
        <div className="section-header" style={{ marginBottom: "var(--space-5)" }}>
          <Eyebrow ornament="star">In the Press</Eyebrow>
          <h2 className="h-sec">
            Recognized by leading <em>media.</em>
          </h2>
        </div>
      </div>
      <div className="marquee press-marquee">
        <div className="marquee-track">
          {items.map((name, i) => (
            <div key={`${name}-${i}`} className={`press-item ${CLASS_MAP[name] ?? ""}`}>
              {name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
