"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";

/**
 * Draggable before/after comparison slider (mouse + touch + keyboard).
 * Highest-attention element on a surgery LP. Reduced-motion safe (no auto
 * animation; the user drives it).
 *
 * Requires a TRUE paired before/after of the same patient. Until paired
 * assets are confirmed, it's fed two real gallery crops as a demo — see the
 * TODO where it's used.
 */
export function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  alt,
  startReveal = false,
}: {
  beforeSrc: string;
  afterSrc: string;
  alt: string;
  /** if true, blur until the user opts to reveal (sensitive imagery) */
  startReveal?: boolean;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [pos, setPos] = useState(50);
  const [revealed, setRevealed] = useState(!startReveal);
  const dragging = useRef(false);

  const setFromClientX = useCallback((clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const p = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(0, Math.min(100, p)));
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    dragging.current = true;
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    setFromClientX(e.clientX);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging.current) return;
    setFromClientX(e.clientX);
  };
  const onPointerUp = () => {
    dragging.current = false;
  };
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") setPos((p) => Math.max(0, p - 4));
    if (e.key === "ArrowRight") setPos((p) => Math.min(100, p + 4));
  };

  if (!revealed) {
    return (
      <button type="button" className="ba-reveal-overlay" onClick={() => setRevealed(true)}>
        <span>Tap to reveal</span>
        <small>Patient results · individual outcomes vary · 18+</small>
      </button>
    );
  }

  return (
    <div
      ref={ref}
      className="ba-slider"
      style={{ ["--ba-pos" as string]: `${pos}%` }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerLeave={onPointerUp}
      role="slider"
      aria-label={`Before and after comparison: ${alt}`}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(pos)}
      tabIndex={0}
      onKeyDown={onKeyDown}
    >
      <Image src={beforeSrc} alt={`${alt} — before`} fill sizes="(max-width:768px) 100vw, 40vw" />
      <Image
        className="ba-slider-after"
        src={afterSrc}
        alt={`${alt} — after`}
        fill
        sizes="(max-width:768px) 100vw, 40vw"
        style={{ clipPath: `inset(0 0 0 ${pos}%)` }}
      />
      <span className="ba-slider-label before">Before</span>
      <span className="ba-slider-label after">After</span>
      <div className="ba-slider-handle">
        <span className="ba-slider-knob" aria-hidden>
          ⟺
        </span>
      </div>
    </div>
  );
}
