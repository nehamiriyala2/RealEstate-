"use client";

import SafeImage from "@/components/SafeImage";
import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { useReducedMotion } from "motion/react";

const Chevron = ({ flip }) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ transform: flip ? "scaleX(-1)" : undefined }}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

/**
 * One large 16:9 image at a time with neighbours peeking in. Drag/swipe, arrows, dots,
 * autoplay that pauses on hover. Images are shown untouched: no overlays, filters or dimming.
 */
export default function ImageCarousel({ images, onOpen, className = "" }) {
  const reduce = useReducedMotion();
  const [ref, api] = useEmblaCarousel(
    { loop: true, align: "center", skipSnaps: false },
    reduce ? [] : [Autoplay({ delay: 4500, stopOnInteraction: false, stopOnMouseEnter: true })]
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

  return (
    <div className={className} role="region" aria-roledescription="carousel" aria-label="Photo carousel">
      <div className="overflow-hidden" ref={ref}>
        <div className="flex">
          {images.map((g, i) => (
            <div key={g.src} className="min-w-0 flex-[0_0_82%] pl-3 md:flex-[0_0_72%] md:pl-6" role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${images.length}`}>
              <button
                type="button"
                onClick={() => api?.clickAllowed() !== false && onOpen?.(i)}
                aria-label={`Open photo ${i + 1} of ${images.length} full screen: ${g.alt}`}
                className="relative block aspect-video w-full cursor-zoom-in overflow-hidden rounded-xl bg-sand shadow-[0_18px_40px_-24px_rgba(31,26,23,0.5)]"
              >
                <SafeImage
                  src={g.src}
                  alt={g.alt}
                  fill
                  sizes="(min-width:1280px) 920px, (min-width:768px) 72vw, 82vw"
                  quality={90}
                  className="object-cover"
                  draggable={false}
                />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between gap-6">
        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Choose photo">
          {images.map((g, i) => (
            <button
              key={g.src}
              role="tab"
              aria-selected={i === index}
              aria-label={`Go to photo ${i + 1}`}
              onClick={() => api?.scrollTo(i)}
              className={`h-2 rounded-full transition-all duration-500 ${i === index ? "w-8 bg-gold" : "w-2 bg-charcoal/25 hover:bg-charcoal/50"}`}
            />
          ))}
        </div>
        <div className="flex shrink-0 gap-3">
          {[["Previous photo", prev, true], ["Next photo", next, false]].map(([label, fn, flip]) => (
            <button
              key={label}
              onClick={fn}
              aria-label={label}
              className="grid h-12 w-12 place-items-center rounded-full border border-charcoal/30 text-charcoal transition-colors hover:border-gold hover:bg-gold hover:text-ink"
            >
              <Chevron flip={flip} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
