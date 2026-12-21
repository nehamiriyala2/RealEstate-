"use client";

import SafeImage from "@/components/SafeImage";
import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { useReducedMotion } from "motion/react";

const Chevron = ({ flip }) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ transform: flip ? "scaleX(-1)" : undefined }}>
    <path d="M9 5l7 7-7 7" />
  </svg>
);

const arrowCls =
  "absolute top-1/2 z-20 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border-2 border-gold bg-white/95 text-ink shadow-[0_8px_22px_-6px_rgba(11,61,46,0.45)] transition-colors duration-300 hover:bg-gold hover:text-ink focus-visible:bg-gold md:h-12 md:w-12";

/**
 * Centred slider, max 1100px wide. Every slide has the same 16:10 frame (height clamp(320px, 55vh, 520px) on large
 * screens); neighbours peek in at a smaller scale. Arrows are always visible and sit over the edges.
 * Drag/swipe, dots, "03 / 12" counter, Left/Right keys when focused. Images are shown untouched.
 */
export default function ImageCarousel({ images, onOpen, className = "" }) {
  const reduce = useReducedMotion();
  const [ref, api] = useEmblaCarousel(
    { loop: true, align: "center", skipSnaps: false },
    reduce ? [] : [Autoplay({ delay: 5000, stopOnInteraction: true, stopOnMouseEnter: true })]
  );
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!api) return;
    const on = () => setIndex(api.selectedScrollSnap());
    on();
    api.on("select", on).on("reInit", on);
    return () => api.off("select", on).off("reInit", on);
  }, [api]);

  const prev = useCallback(() => api?.scrollPrev(), [api]);
  const next = useCallback(() => api?.scrollNext(), [api]);
  const onKey = (e) => {
    if (e.key === "ArrowLeft") { e.preventDefault(); prev(); }
    if (e.key === "ArrowRight") { e.preventDefault(); next(); }
  };
  const pad = (n) => String(n).padStart(2, "0");

  return (
    <div
      className={`mx-auto w-full max-w-[1100px] px-3 outline-none md:px-0 ${className}`}
      role="region"
      aria-roledescription="carousel"
      aria-label="Photo carousel"
      tabIndex={0}
      onKeyDown={onKey}
    >
      <div className="relative isolate">
        <div className="overflow-hidden py-4 [mask-image:linear-gradient(90deg,transparent,#000_7%,#000_93%,transparent)]" ref={ref}>
          <div className="flex">
            {images.map((g, i) => (
              <div
                key={g.src}
                className="min-w-0 flex-none px-2 md:px-3"
                style={{ width: "min(86%, calc(clamp(320px, 55vh, 520px) * 1.6))" }}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${images.length}`}
              >
                <button
                  type="button"
                  onClick={() => api?.clickAllowed() !== false && onOpen?.(i)}
                  aria-label={`Open photo ${i + 1} of ${images.length} full screen: ${g.alt}`}
                  className={`relative block aspect-[16/10] w-full cursor-zoom-in overflow-hidden rounded-[18px] bg-sand shadow-[0_22px_46px_-24px_rgba(11,61,46,0.55)] ring-1 ring-gold/30 transition-transform duration-500 ease-out ${
                    i === index ? "scale-100" : "scale-[0.88]"
                  }`}
                >
                  <SafeImage
                    src={g.src}
                    alt={g.alt}
                    fill
                    sizes="(min-width:1100px) 832px, 86vw"
                    quality={90}
                    priority={i === 0}
                    className="object-cover"
                    draggable={false}
                  />
                </button>
              </div>
            ))}
          </div>
        </div>
        <button type="button" onClick={prev} aria-label="Previous photo" className={`${arrowCls} left-2 md:left-4`}>
          <Chevron flip />
        </button>
        <button type="button" onClick={next} aria-label="Next photo" className={`${arrowCls} right-2 md:right-4`}>
          <Chevron />
        </button>
      </div>

      <div className="mt-4 flex flex-col items-center gap-3">
        <p className="display text-xl tabular-nums text-ink" aria-live="polite">
          {pad(index + 1)} <span className="text-muted">/ {pad(images.length)}</span>
        </p>
        <div className="flex max-w-full flex-wrap items-center justify-center gap-2" role="tablist" aria-label="Choose photo">
          {images.map((g, i) => (
            <button
              key={g.src}
              role="tab"
              aria-selected={i === index}
              aria-label={`Go to photo ${i + 1}`}
              onClick={() => api?.scrollTo(i)}
              className={`h-2 rounded-full transition-all duration-500 ${i === index ? "w-8 bg-gold" : "w-2 bg-ink/25 hover:bg-ink/50"}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
