"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { gallery } from "@/lib/data";

const cats = ["All", ...Array.from(new Set(gallery.map((g) => g.cat)))];
const countOf = (c) => gallery.filter((g) => c === "All" || g.cat === c).length;

// Repeating 12-column rhythm: wide, narrow, narrow, wide, even, even. Vertical offsets stagger the rows.
const spans = [
  "md:col-span-7",
  "md:col-span-5 md:mt-24",
  "md:col-span-5",
  "md:col-span-7 md:mt-24",
  "md:col-span-6",
  "md:col-span-6 md:mt-24",
];

const isPortrait = (g) => g.ratio.includes("3/4");
const pad = (n) => String(n + 1).padStart(2, "0");

export default function GalleryGrid() {
  const [cat, setCat] = useState("All");
  const [open, setOpen] = useState(null);
  const trigger = useRef(null);
  const items = gallery.filter((g) => cat === "All" || g.cat === cat);

  const close = () => {
    setOpen(null);
    trigger.current?.focus();
  };

  useEffect(() => {
    if (open === null) return;
    const k = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") setOpen((o) => (o + 1) % items.length);
      if (e.key === "ArrowLeft") setOpen((o) => (o - 1 + items.length) % items.length);
    };
    window.addEventListener("keydown", k);
    document.documentElement.classList.add("lenis-stopped");
    return () => {
      window.removeEventListener("keydown", k);
      document.documentElement.classList.remove("lenis-stopped");
    };
  }, [open, items.length]);

  return (
    <section className="container-x py-14 md:py-24">
      <div role="group" aria-label="Filter photos" className="mb-14 flex flex-wrap gap-x-8 gap-y-3">
        {cats.map((c) => (
          <button
            key={c}
            aria-pressed={cat === c}
            onClick={() => setCat(c)}
            className={`link-underline pb-1 text-lg transition-colors ${
              cat === c ? "text-forest [background-size:100%_1px]" : "text-stone hover:text-forest"
            }`}
          >
            {c} <sup className="text-xs">{countOf(c)}</sup>
          </button>
        ))}
      </div>

      <ul className="grid items-start gap-x-6 gap-y-10 md:grid-cols-12 md:gap-y-14">
        <AnimatePresence mode="popLayout">
          {items.map((g, i) => (
            <motion.li
              key={g.src}
              layout
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className={`${spans[i % spans.length]} ${isPortrait(g) ? "md:justify-self-center" : ""}`}
            >
              <button
                onClick={(e) => {
                  trigger.current = e.currentTarget;
                  setOpen(i);
                }}
                aria-label={`Open photo ${i + 1} of ${items.length}: ${g.alt}`}
                className={`group block w-full cursor-zoom-in text-left ${isPortrait(g) ? "max-w-[340px]" : ""}`}
              >
                {/* Natural aspect ratio: the photographs are shown whole, never cropped. */}
                <span className={`relative block w-full overflow-hidden bg-sand ${isPortrait(g) ? "aspect-[9/16]" : "aspect-video"}`}>
                  <Image
                    src={g.src}
                    alt={g.alt}
                    fill
                    sizes="(min-width:768px) 58vw, 100vw"
                    quality={90}
                    className="object-cover transition-transform duration-[1400ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.05]"
                  />
                </span>
                <span className="mt-3 flex items-baseline justify-between gap-4 text-sm text-stone">
                  <span className="transition-colors group-hover:text-forest">{g.cat}</span>
                  <span className="display text-lg">{pad(i)}</span>
                </span>
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

      <AnimatePresence>
        {open !== null && items[open] && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Photo viewer"
            className="fixed inset-0 z-[70] flex flex-col bg-forest-deep/97 p-4 md:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <div className="flex items-center justify-between text-ivory">
              <p className="display text-2xl">
                {pad(open)} <span className="text-ivory/50">/ {String(items.length).padStart(2, "0")}</span>
              </p>
              <button
                autoFocus
                onClick={(e) => {
                  e.stopPropagation();
                  close();
                }}
                aria-label="Close"
                className="grid h-12 w-12 place-items-center rounded-full border border-ivory/30 transition-colors hover:bg-gold hover:text-forest-deep"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
              </button>
            </div>

            <div className="relative mx-auto my-4 min-h-0 w-full max-w-[1100px] flex-1">
              <motion.div
                key={items[open].src}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <Image src={items[open].src} alt={items[open].alt} fill sizes="1100px" quality={90} className="object-contain" />
              </motion.div>
            </div>

            <div className="flex items-center justify-between gap-4 text-ivory" onClick={(e) => e.stopPropagation()}>
              <p className="max-w-xl text-sm text-ivory/75">{items[open].alt}</p>
              <div className="flex gap-3">
                {[["Previous photo", -1], ["Next photo", 1]].map(([label, d]) => (
                  <button
                    key={label}
                    onClick={() => setOpen((o) => (o + d + items.length) % items.length)}
                    aria-label={label}
                    className="grid h-12 w-12 place-items-center rounded-full border border-ivory/30 transition-colors hover:bg-gold hover:text-forest-deep"
                  >
                    <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ transform: d < 0 ? "scaleX(-1)" : undefined }}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
