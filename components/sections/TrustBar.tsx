import { siteConfig } from "@/lib/site-config";
import { CountUp } from "@/components/motion/CountUp";

/** 4-stat trust bar with animated count-up on scroll-in. */
export function TrustBar() {
  return (
    <section className="trust-bar-section" aria-label="Practice at a glance">
      <div className="container">
        <div className="trust-bar">
          {siteConfig.stats.map((s) => (
            <div className="stat" key={s.label}>
              <p className="stat-number">
                <CountUp value={s.value} suffix={s.suffix} />
              </p>
              <p className="stat-label">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
