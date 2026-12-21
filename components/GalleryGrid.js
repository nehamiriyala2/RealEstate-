"use client";

import { useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { gallery } from "@/lib/data";
import SafeImage from "@/components/SafeImage";
import ImageCarousel from "@/components/ImageCarousel";
import Lightbox from "@/components/Lightbox";

const cats = ["All", ...Array.from(new Set(gallery.map((g) => g.cat)))];
const countOf = (c) => gallery.filter((g) => c === "All" || g.cat === c).length;

export default function GalleryGrid() {
  const [cat, setCat] = useState("All");
  const [open, setOpen] = useState(null);
  const trigger = useRef(null);
  const items = gallery.filter((g) => cat === "All" || g.cat === cat);

  const openAt = (i) => {
    trigger.current = document.activeElement;
    setOpen(i);
  };
  const close = () => {
    setOpen(null);
    trigger.current?.focus?.();
  };

  return (
    <section className="py-[clamp(3rem,6vw,6rem)]">
      <div className="container-x">
        <LayoutGroup>
          <div role="group" aria-label="Filter photos" className="mb-10 flex flex-wrap gap-x-8 gap-y-3">
            {cats.map((c) => (
              <button
                key={c}
                aria-pressed={cat === c}
                onClick={() => setCat(c)}
                className={`relative pb-1.5 text-lg transition-colors ${cat === c ? "text-gold-deep font-semibold" : "text-stone hover:text-gold-deep"}`}
              >
                {c} <sup className="text-xs">{countOf(c)}</sup>
                {cat === c && <motion.span layoutId="gallery-pill" className="absolute inset-x-0 bottom-0 h-0.5 bg-gold" />}
              </button>
            ))}
          </div>
        </LayoutGroup>
      </div>

      {/* key resets the carousel when the filter changes */}
      <ImageCarousel key={cat} images={items} onOpen={openAt} className="mx-auto max-w-[1920px] pr-3 md:pr-6 [&>div:last-child]:mx-auto [&>div:last-child]:max-w-[1280px] [&>div:last-child]:px-5 md:[&>div:last-child]:px-10" />

      <div className="container-x mt-[clamp(4rem,8vw,8rem)]">
        <motion.ul layout className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-7">
          <AnimatePresence mode="popLayout">
            {items.map((g, i) => (
              <motion.li
                key={g.src}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                transition={{ duration: 0.8, delay: (i % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
              >
                <button
                  onClick={() => openAt(i)}
                  aria-label={`Open photo ${i + 1} of ${items.length}: ${g.alt}`}
                  className="group relative block aspect-[4/3] w-full cursor-zoom-in overflow-hidden rounded-xl bg-sand shadow-[0_14px_34px_-20px_rgba(31,26,23,0.5)] ring-1 ring-gold/25 transition-shadow duration-500 hover:shadow-[0_26px_50px_-24px_rgba(31,26,23,0.65)] focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <SafeImage
                    src={g.src}
                    alt={g.alt}
                    fill
                    sizes="(min-width:1280px) 410px, (min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-[700ms] ease-out group-hover:scale-[1.05]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 scale-75 place-items-center rounded-full bg-paper text-ink opacity-0 shadow-lg transition-all duration-500 group-hover:scale-100 group-hover:opacity-100"
                  >
                    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" /></svg>
                  </span>
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>

      <AnimatePresence>
        {open !== null && items[open] && <Lightbox images={items} index={open} onIndex={setOpen} onClose={close} />}
      </AnimatePresence>
    </section>
  );
}
