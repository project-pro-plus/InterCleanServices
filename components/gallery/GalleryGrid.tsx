"use client";

import { useState } from "react";
import type { GalleryItem } from "@/content/gallery";
import { BeforeAfterSlider } from "./BeforeAfterSlider";

export function GalleryGrid({ items, filters }: { items: GalleryItem[]; filters: readonly string[] }) {
  const [active, setActive] = useState<string>("All");
  const visible = active === "All" ? items : items.filter((i) => i.category === active);

  return (
    <>
      <div role="group" aria-label="Filter gallery by category" className="mb-10 flex flex-wrap gap-2">
        {filters.map((f) => {
          const count = f === "All" ? items.length : items.filter((i) => i.category === f).length;
          const isActive = f === active;
          return (
            <button
              key={f}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActive(f)}
              className={`min-h-11 rounded-full border-2 px-5 py-2 font-semibold transition-colors ${
                isActive ? "border-navy bg-navy text-white" : "border-line bg-white text-navy hover:border-navy"
              }`}
            >
              {f} <span className={`ml-1 text-sm ${isActive ? "text-aqua-300" : "text-muted"}`}>({count})</span>
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {visible.length} {visible.length === 1 ? "comparison" : "comparisons"}
        {active === "All" ? "" : ` in ${active}`}.
      </p>

      {visible.length === 0 ? (
        <p className="rounded-2xl bg-light p-8 text-center text-muted">No photos in this category yet.</p>
      ) : (
        <ul className="grid gap-8 md:grid-cols-2">
          {visible.map((item) => (
            <li key={item.id}>
              <figure>
                <BeforeAfterSlider {...item} sizes="(min-width: 768px) 50vw, 100vw" />
                <figcaption className="mt-3 flex items-center justify-between gap-3">
                  <span className="font-heading font-semibold text-navy">{item.title}</span>
                  <span className="rounded-full bg-aqua-100 px-3 py-1 text-sm font-semibold text-aqua-700">{item.category}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
