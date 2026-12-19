"use client";

import Image from "next/image";
import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { BLUR } from "@/components/SafeImage";

const Arrow = ({ flip }) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ transform: flip ? "scaleX(-1)" : undefined }}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

/**
 * Fullscreen viewer: blurred dark backdrop, image up to 90vh, arrows, Esc / arrow keys, swipe on touch,
 * dot indicator, "3 / 12" counter, scale+fade between photos. Neighbouring photos are preloaded.
 */
export default function Lightbox({ images, index, onIndex, onClose }) {
  const n = images.length;
  const go = (d) => onIndex((index + d + n) % n);

  useEffect(() => {
    const k = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onIndex((index + 1) % n);
      if (e.key === "ArrowLeft") onIndex((index - 1 + n) % n);
    };
    window.addEventListener("keydown", k);
    document.documentElement.classList.add("lenis-stopped"); // stops Lenis and locks page scroll
    return () => {
      window.removeEventListener("keydown", k);
      document.documentElement.classList.remove("lenis-stopped");
    };
  }, [index, n, onClose, onIndex]);

  const g = images[index];
  const near = [images[(index + 1) % n], images[(index - 1 + n) % n]];

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      className="fixed inset-0 z-[70] flex flex-col bg-ink/85 p-4 backdrop-blur-md md:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <div className="flex items-center justify-between text-ivory" onClick={(e) => e.stopPropagation()}>
        <p className="display text-2xl tabular-nums" aria-live="polite">
          {index + 1} <span className="text-ivory/50">/ {n}</span>
        </p>
        <button
          autoFocus
          onClick={onClose}
          aria-label="Close"
          className="grid h-12 w-12 place-items-center rounded-full border border-ivory/30 transition-colors hover:bg-gold hover:text-ink"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
      </div>

      <div className="relative mx-auto my-4 flex min-h-0 w-full max-w-[1400px] flex-1 items-center">
        <button
          onClick={(e) => { e.stopPropagation(); go(-1); }}
          aria-label="Previous photo"
          className="absolute left-0 z-10 hidden h-12 w-12 place-items-center rounded-full border border-ivory/30 bg-ink/40 text-ivory backdrop-blur transition-colors hover:bg-gold hover:text-ink md:grid"
        >
          <Arrow flip />
        </button>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={g.src}
            className="relative mx-auto h-full max-h-[90svh] w-full md:w-[calc(100%-8rem)]"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.25}
            onDragEnd={(_, info) => {
              if (info.offset.x < -70) go(1);
              else if (info.offset.x > 70) go(-1);
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <Image src={g.src} alt={g.alt} fill sizes="100vw" quality={90} placeholder="blur" blurDataURL={BLUR} className="pointer-events-none object-contain" />
          </motion.div>
        </AnimatePresence>
        <button
          onClick={(e) => { e.stopPropagation(); go(1); }}
          aria-label="Next photo"
          className="absolute right-0 z-10 hidden h-12 w-12 place-items-center rounded-full border border-ivory/30 bg-ink/40 text-ivory backdrop-blur transition-colors hover:bg-gold hover:text-ink md:grid"
        >
          <Arrow />
        </button>
      </div>

      {/* Preload the neighbouring photos so switching is instant */}
      <div aria-hidden="true" className="pointer-events-none absolute h-px w-px overflow-hidden opacity-0">
        {near.map((x) => (
          <Image key={x.src} src={x.src} alt="" width={1600} height={900} sizes="100vw" quality={90} loading="eager" />
        ))}
      </div>

      <div className="flex flex-col items-center gap-3 text-ivory" onClick={(e) => e.stopPropagation()}>
        <p className="max-w-2xl text-center text-sm text-ivory/80">{g.alt}</p>
        <div className="flex max-w-full flex-wrap items-center justify-center gap-1.5" aria-hidden="true">
          {images.map((x, i) => (
            <span key={x.src} className={`h-1.5 rounded-full transition-all ${i === index ? "w-6 bg-gold" : "w-1.5 bg-ivory/35"}`} />
          ))}
        </div>
      </div>
    </motion.div>
  );
}
