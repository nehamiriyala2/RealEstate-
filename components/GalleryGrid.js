"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { gallery } from "@/lib/data";

const cats = ["All", ...Array.from(new Set(gallery.map((g) => g.cat)))];

export default function GalleryGrid() {
  const [cat, setCat] = useState("All");
  const [open, setOpen] = useState(null);
  const items = gallery.filter((g) => cat === "All" || g.cat === cat);

  useEffect(() => {
    if (open === null) return;
    const k = (e) => {
      if (e.key === "Escape") setOpen(null);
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
    <section className="bg-white py-20 md:py-28">
      <div className="container-x">
        <div role="tablist" aria-label="Filter photos" className="mb-12 flex flex-wrap gap-3">
          {cats.map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={cat === c}
              onClick={() => setCat(c)}
              className={`rounded-full border px-6 py-2.5 text-sm font-semibold transition-colors duration-300 ${
                cat === c ? "border-ink bg-ink text-white" : "border-line hover:border-ink"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
          <AnimatePresence mode="popLayout">
            {items.map((g, i) => (
              <motion.button
                key={g.src}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                onClick={() => setOpen(i)}
                aria-label={`Enlarge photo: ${g.alt}`}
                className="group relative mb-5 block w-full break-inside-avoid overflow-hidden rounded-2xl"
              >
                <span className={`relative block w-full ${g.ratio}`}>
                  <Image
                    src={g.src}
                    alt={g.alt}
                    fill
                    sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-[1200ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.08]"
                  />
                  <span className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/35" />
                  <span className="absolute bottom-4 left-4 translate-y-3 rounded-full bg-white px-4 py-1.5 text-sm font-semibold opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    {g.cat}
                  </span>
                </span>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {open !== null && items[open] && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Photo viewer"
            className="fixed inset-0 z-[70] grid place-items-center bg-ink/95 p-4 md:p-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
          >
            <motion.div
              key={items[open].src}
              className="relative h-full w-full max-w-6xl"
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <Image src={items[open].src} alt={items[open].alt} fill sizes="100vw" className="object-contain" />
            </motion.div>
            <button
              onClick={() => setOpen(null)}
              aria-label="Close"
              className="absolute right-5 top-5 grid h-12 w-12 place-items-center rounded-full bg-white text-ink"
            >
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
            </button>
            <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-sm text-white/70">{items[open].alt}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
