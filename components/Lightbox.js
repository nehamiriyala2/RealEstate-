"use client";

import Image from "next/image";
import { useEffect } from "react";
import { motion } from "motion/react";

const pad = (n) => String(n + 1).padStart(2, "0");

/** Fullscreen viewer: Esc closes, arrow keys move, dots show position. Photos shown whole (object-contain). */
export default function Lightbox({ images, index, onIndex, onClose }) {
  const n = images.length;
  useEffect(() => {
    const k = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onIndex((index + 1) % n);
      if (e.key === "ArrowLeft") onIndex((index - 1 + n) % n);
    };
    window.addEventListener("keydown", k);
    document.documentElement.classList.add("lenis-stopped");
    return () => {
      window.removeEventListener("keydown", k);
      document.documentElement.classList.remove("lenis-stopped");
    };
  }, [index, n, onClose, onIndex]);

  const g = images[index];
  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      className="fixed inset-0 z-[70] flex flex-col bg-ink/95 p-4 md:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <div className="flex items-center justify-between text-ivory">
        <p className="display text-2xl">
          {pad(index)} <span className="text-ivory/50">/ {String(n).padStart(2, "0")}</span>
        </p>
        <button
          autoFocus
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
          aria-label="Close"
          className="grid h-12 w-12 place-items-center rounded-full border border-ivory/30 transition-colors hover:bg-gold hover:text-ink"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
      </div>

      <div className="relative mx-auto my-4 min-h-0 w-full max-w-[1280px] flex-1">
        <motion.div key={g.src} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
          <Image src={g.src} alt={g.alt} fill sizes="100vw" quality={90} priority className="object-contain" />
        </motion.div>
      </div>

      <div className="flex flex-col items-center gap-4 text-ivory md:flex-row md:justify-between" onClick={(e) => e.stopPropagation()}>
        <p className="max-w-xl text-sm text-ivory/75">{g.alt}</p>
        <div className="flex flex-wrap items-center justify-center gap-1.5" aria-hidden="true">
          {images.map((x, i) => (
            <span key={x.src} className={`h-1.5 rounded-full transition-all ${i === index ? "w-6 bg-gold" : "w-1.5 bg-ivory/35"}`} />
          ))}
        </div>
        <div className="flex gap-3">
          {[["Previous photo", -1], ["Next photo", 1]].map(([label, d]) => (
            <button
              key={label}
              onClick={() => onIndex((index + d + n) % n)}
              aria-label={label}
              className="grid h-12 w-12 place-items-center rounded-full border border-ivory/30 transition-colors hover:bg-gold hover:text-ink"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ transform: d < 0 ? "scaleX(-1)" : undefined }}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
