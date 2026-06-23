import Image from "next/image";

/**
 * No-link, auto-scrolling before/after proof strip. Sits directly below the
 * lead-form submit — pure persuasion at the decision point. NOT clickable (no
 * exit path), lazy-loaded, and kept out of any tracking/OG context.
 */
const THUMBS = [
  "/img/gallery/ba-02.jpg",
  "/img/gallery/ba-03.jpg",
  "/img/gallery/ba-06.jpg",
  "/img/gallery/ba-05.jpg",
  "/img/gallery/ba-04.jpg",
  "/img/gallery/ba-08.jpg",
];

export function BeforeAfterMarquee() {
  const items = [...THUMBS, ...THUMBS];
  return (
    <div aria-hidden style={{ marginTop: "var(--space-5)" }}>
      <div className="marquee">
        <div className="ba-banner-track">
          {items.map((src, i) => (
            <div className="ba-banner-item" key={`${src}-${i}`}>
              <Image src={src} alt="" width={150} height={110} loading="lazy" />
            </div>
          ))}
        </div>
      </div>
      <p className="ba-banner-caption">Real results · over 5,000 cases · individual results vary · 18+</p>
    </div>
  );
}
