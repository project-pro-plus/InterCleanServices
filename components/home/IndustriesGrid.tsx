"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { industries } from "@/content/home";
import { imageUrl } from "@/shared/images";
import { Icon } from "@/components/ui/Icon";

type Industry = (typeof industries)[number];

const AUTO_MS = 3000;
/** After a swipe or tap, wait this long before auto-sliding again. */
const RESUME_MS = 5000;
const N = industries.length;
/** Three copies of the list so the slider can loop and always has a slide peeking on both sides. */
const loopSlides = [...industries, ...industries, ...industries];

function IndustryTile({ industry, sizes, priority = false }: { industry: Industry; sizes: string; priority?: boolean }) {
  return (
    <div className="group relative size-full overflow-hidden rounded-2xl bg-navy">
      <Image
        src={imageUrl(industry.image)}
        alt=""
        fill
        sizes={sizes}
        quality={75}
        loading={priority ? "eager" : "lazy"}
        className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-navy-900/95 from-0% via-navy-900/70 via-30% to-transparent to-60%"
      />
      <div className="absolute inset-x-0 bottom-0 flex items-center gap-2.5 p-4 sm:p-5">
        <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-aqua/90 text-white">
          <Icon name={industry.icon} className="size-5" />
        </span>
        <span className="font-heading text-base font-semibold text-white sm:text-lg">
          {industry.name}
        </span>
      </div>
    </div>
  );
}

/** Wide screens: 5 tiles in the first row, 3 wider tiles in the second. */
function IndustriesWideGrid() {
  return (
    <ul className="hidden grid-cols-15 gap-4 lg:grid xl:gap-5">
      {industries.map((ind, i) => (
        <li
          key={ind.name}
          className={`reveal h-56 xl:h-64 ${i < 5 ? "col-span-3" : "col-span-5"}`}
        >
          <IndustryTile
            industry={ind}
            sizes={i < 5 ? "(min-width: 1440px) 280px, 20vw" : "(min-width: 1440px) 470px, 33vw"}
          />
        </li>
      ))}
    </ul>
  );
}

/**
 * Phones and tablets: a swipeable slider that moves on by itself every 3 s.
 * The centred slide is narrower than the screen so the previous and next
 * slides peek in on the left and right. It loops endlessly.
 */
function IndustriesSlider() {
  const trackRef = useRef<HTMLUListElement>(null);
  const indexRef = useRef<number>(N); // index into loopSlides of the centred slide
  const lastTouchRef = useRef(0);
  const hoverRef = useRef(false);
  const [active, setActive] = useState(0); // 0..N-1, for the dots

  const slideLeft = useCallback((i: number) => {
    const track = trackRef.current;
    const slide = track?.children[i] as HTMLElement | undefined;
    if (!track || !slide) return 0;
    return slide.offsetLeft + slide.offsetWidth / 2 - track.clientWidth / 2;
  }, []);

  const goTo = useCallback(
    (i: number, smooth: boolean) => {
      const track = trackRef.current;
      if (!track) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      track.scrollTo({ left: slideLeft(i), behavior: smooth && !reduce ? "smooth" : "instant" });
      indexRef.current = i;
      setActive(((i % N) + N) % N);
    },
    [slideLeft],
  );

  /** Index of the slide nearest the centre, mapped into the middle copy, plus how far off-centre it is. */
  const centred = useCallback(() => {
    const track = trackRef.current;
    if (!track) return { index: N, offset: 0 };
    const centre = track.scrollLeft + track.clientWidth / 2;
    let index: number = N;
    let offset = Infinity;
    Array.from(track.children).forEach((el, i) => {
      const s = el as HTMLElement;
      const d = Math.abs(s.offsetLeft + s.offsetWidth / 2 - centre);
      if (d < offset) {
        offset = d;
        index = i;
      }
    });
    const inMiddle = index >= N && index < 2 * N;
    return { index: ((index % N) + N) % N + N, offset: inMiddle ? offset : Infinity };
  }, []);

  // Start on the first slide of the middle copy; keep it centred on resize.
  useEffect(() => {
    goTo(indexRef.current, false);
    const onResize = () => goTo(indexRef.current, false);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [goTo]);

  // When scrolling settles, work out the centred slide and, if it is in the
  // first or last copy, jump silently to the same slide in the middle copy.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let timer: number | undefined;
    const onScroll = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        const { index, offset } = centred();
        if (index !== indexRef.current || offset > 2) goTo(index, false);
      }, 120);
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      track.removeEventListener("scroll", onScroll);
      window.clearTimeout(timer);
    };
  }, [goTo, centred]);

  // Auto-slide, paused while the user is touching or hovering the slider.
  useEffect(() => {
    const id = window.setInterval(() => {
      const track = trackRef.current;
      if (!track || track.offsetParent === null) return; // hidden on wide screens
      if (document.hidden || hoverRef.current) return;
      if (Date.now() - lastTouchRef.current < RESUME_MS) return;
      // Measure where the slider really is, so a cut-short scroll never makes it drift.
      const { index, offset } = centred();
      if (offset > 2) goTo(index, false);
      goTo(index + 1, true);
    }, AUTO_MS);
    return () => window.clearInterval(id);
  }, [goTo, centred]);

  const touched = () => {
    lastTouchRef.current = Date.now();
  };

  return (
    <div className="-mx-4 sm:-mx-6 lg:hidden">
      <ul
        ref={trackRef}
        aria-label="Industries we serve"
        className="relative flex snap-x snap-mandatory gap-3 overflow-x-auto py-1 [scrollbar-width:none] sm:gap-4 [&::-webkit-scrollbar]:hidden"
        onTouchStart={touched}
        onTouchEnd={touched}
        onPointerDown={touched}
        onMouseEnter={() => (hoverRef.current = true)}
        onMouseLeave={() => (hoverRef.current = false)}
      >
        {loopSlides.map((ind, i) => {
          const isCopy = i < N || i >= 2 * N;
          return (
            <li
              key={`${ind.name}-${i}`}
              aria-hidden={isCopy || undefined}
              className="aspect-[4/3] w-[80%] shrink-0 snap-center sm:w-[58%] md:w-[44%]"
            >
              <IndustryTile
                industry={ind}
                sizes="(min-width: 768px) 44vw, (min-width: 640px) 58vw, 80vw"
                priority={i === N}
              />
            </li>
          );
        })}
      </ul>
      <div className="mt-5 flex justify-center gap-2" aria-hidden="true">
        {industries.map((ind, i) => (
          <button
            key={ind.name}
            type="button"
            tabIndex={-1}
            onClick={() => {
              touched();
              goTo(N + i, true);
            }}
            className={`h-2 rounded-full transition-all duration-300 ${
              i === active ? "w-6 bg-aqua-700" : "w-2 bg-line"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export function IndustriesGrid() {
  return (
    <>
      <IndustriesWideGrid />
      <IndustriesSlider />
    </>
  );
}
