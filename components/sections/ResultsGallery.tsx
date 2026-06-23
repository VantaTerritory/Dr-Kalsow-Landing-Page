"use client";

import Image from "next/image";
import { useState } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { BeforeAfterSlider } from "@/components/proof/BeforeAfterSlider";

type Filter = "All" | "Face" | "Breast" | "Body";

interface GalleryItem {
  src: string;
  label: string;
  category: Exclude<Filter, "All">;
}

// Real crops from the practice gallery. Sensitive imagery sits behind
// tap-to-reveal + an 18+ disclaimer. TODO: visually QA these before launch
// (prefer face/profile; ensure none are explicit) — swap freely, more exist.
const ITEMS: GalleryItem[] = [
  { src: "/img/gallery/ba-02.jpg", label: "Rhinoplasty", category: "Face" },
  { src: "/img/gallery/ba-03.jpg", label: "Facelift", category: "Face" },
  { src: "/img/gallery/ba-06.jpg", label: "Breast Augmentation", category: "Breast" },
  { src: "/img/gallery/ba-05.jpg", label: "Lipo 360 + BBL", category: "Body" },
  { src: "/img/gallery/ba-04.jpg", label: "Mommy Makeover", category: "Body" },
  { src: "/img/gallery/ba-08.jpg", label: "Tummy Tuck", category: "Body" },
  { src: "/img/gallery/ba-01.jpg", label: "Gynecomastia", category: "Body" },
  { src: "/img/gallery/ba-07.jpg", label: "Skinny BBL", category: "Body" },
];

function RevealThumb({ item }: { item: GalleryItem }) {
  const [revealed, setRevealed] = useState(false);
  return (
    <div className="ba-thumb ba-thumb-grad-1">
      {revealed ? (
        <>
          <Image src={item.src} alt={`${item.label} — patient result`} fill sizes="(max-width:768px) 50vw, 22vw" loading="lazy" />
          <span className="ba-caption">{item.label}</span>
        </>
      ) : (
        <button type="button" className="ba-reveal-overlay" onClick={() => setRevealed(true)}>
          <span>{item.label}</span>
          <small>Tap to reveal · 18+</small>
        </button>
      )}
    </div>
  );
}

export function ResultsGallery({ defaultFilter = "All" }: { defaultFilter?: Filter }) {
  const [filter, setFilter] = useState<Filter>(defaultFilter);
  const filtered = ITEMS.filter((i) => filter === "All" || i.category === filter).slice(0, 4);

  return (
    <section className="ba-section-bg section-py-lg" id="results">
      <div className="container">
        <div className="section-header">
          <Eyebrow ornament="compass" dark>
            Results that speak
          </Eyebrow>
          <h2 className="h-sec on-dark">
            Before &amp; after <em>gallery.</em>
          </h2>
          <p className="ba-subtitle">
            Real patients · individual outcomes vary · over 5,000 cases performed · 18+
          </p>
        </div>

        <div className="filter-pills" role="group" aria-label="Filter results">
          {(["All", "Face", "Breast", "Body"] as Filter[]).map((f) => (
            <button
              key={f}
              type="button"
              className="filter-pill"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
            >
              {f.toUpperCase()}
            </button>
          ))}
        </div>

        <div className="ba-bento">
          <div className="ba-featured">
            {/* TODO: replace with a TRUE paired before/after of the same patient. */}
            <BeforeAfterSlider
              beforeSrc="/img/gallery/ba-02.jpg"
              afterSrc="/img/gallery/ba-04.jpg"
              alt="Featured result"
              startReveal
            />
            <span className="ba-slider-label after" style={{ top: 12, bottom: "auto", right: "auto", left: 12 }}>
              Drag to compare
            </span>
          </div>
          {filtered.map((item) => (
            <RevealThumb key={item.src} item={item} />
          ))}
        </div>

        <div className="ba-cta-wrapper">
          <a href="#consult" className="btn-light">
            Book to see your potential <span aria-hidden>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
