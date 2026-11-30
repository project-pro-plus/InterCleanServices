"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import { imageUrl } from "@/shared/images";

interface Props {
  before: string;
  after: string;
  beforeAlt: string;
  afterAlt: string;
  title: string;
  sizes?: string;
}

/**
 * Draggable before/after comparison.
 * - Mouse and touch: pointer events (drag anywhere on the image).
 * - Keyboard: focus the handle, then Arrow keys (5%), Page Up/Down (10%), Home/End.
 */
export function BeforeAfterSlider({ before, after, beforeAlt, afterAlt, title, sizes = "(min-width: 1024px) 50vw, 100vw" }: Props) {
  const [pos, setPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const setFromClientX = useCallback((clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(100, Math.max(0, pct)));
  }, []);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragging.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    setFromClientX(e.clientX);
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragging.current) setFromClientX(e.clientX);
  };
  const stopDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    dragging.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const steps: Record<string, number> = { ArrowLeft: -5, ArrowDown: -5, ArrowRight: 5, ArrowUp: 5, PageDown: -10, PageUp: 10 };
    if (e.key in steps) {
      e.preventDefault();
      setPos((p) => Math.min(100, Math.max(0, p + steps[e.key])));
    } else if (e.key === "Home") {
      e.preventDefault();
      setPos(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setPos(100);
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative aspect-[4/3] w-full cursor-ew-resize touch-pan-y overflow-hidden rounded-2xl bg-light select-none"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={stopDrag}
      onPointerCancel={stopDrag}
    >
      {/* After (bottom layer) */}
      <Image src={imageUrl(after)} alt={afterAlt} fill sizes={sizes} className="pointer-events-none object-cover" draggable={false} />
      {/* Before (top layer, clipped) */}
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Image src={imageUrl(before)} alt={beforeAlt} fill sizes={sizes} className="pointer-events-none object-cover" draggable={false} />
      </div>

      <span className="pointer-events-none absolute top-3 left-3 rounded-full bg-ink/75 px-3 py-1 text-xs font-semibold tracking-wide text-white uppercase">
        Before
      </span>
      <span className="pointer-events-none absolute top-3 right-3 rounded-full bg-aqua px-3 py-1 text-xs font-semibold tracking-wide text-ink uppercase">
        After
      </span>

      {/* Divider + handle */}
      <div className="pointer-events-none absolute inset-y-0 w-1 -translate-x-1/2 bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.15)]" style={{ left: `${pos}%` }} />
      <div
        role="slider"
        tabIndex={0}
        aria-label={`Before and after comparison: ${title}`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(pos)}
        aria-valuetext={`${Math.round(pos)}% before image shown`}
        onKeyDown={onKeyDown}
        className="absolute top-1/2 flex size-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-white bg-navy text-white shadow-lift focus-visible:outline-4 focus-visible:outline-aqua"
        style={{ left: `${pos}%` }}
      >
        <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m9 7-5 5 5 5M15 7l5 5-5 5" />
        </svg>
      </div>
    </div>
  );
}
