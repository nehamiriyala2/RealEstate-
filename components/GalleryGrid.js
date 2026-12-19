"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { AnimatePresence } from "motion/react";
import { gallery } from "@/lib/data";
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
        <div role="group" aria-label="Filter photos" className="mb-10 flex flex-wrap gap-x-8 gap-y-3">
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
      </div>

      {/* key resets the carousel when the filter changes */}
      <ImageCarousel key={cat} images={items} onOpen={openAt} className="mx-auto max-w-[1920px] pr-3 md:pr-6 [&>div:last-child]:mx-auto [&>div:last-child]:max-w-[1280px] [&>div:last-child]:px-5 md:[&>div:last-child]:px-10" />

      <div className="container-x mt-[clamp(4rem,8vw,8rem)]">
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
          {items.map((g, i) => (
            <li key={g.src}>
              <button
                onClick={() => openAt(i)}
                aria-label={`Open photo ${i + 1} of ${items.length}: ${g.alt}`}
                className="group relative block aspect-[4/3] w-full cursor-zoom-in overflow-hidden bg-sand"
              >
                <Image
                  src={g.src}
                  alt={g.alt}
                  fill
                  sizes="(min-width:1280px) 410px, (min-width:768px) 33vw, 50vw"
                  quality={85}
                  className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04]"
                />
              </button>
            </li>
          ))}
        </ul>
      </div>

      <AnimatePresence>
        {open !== null && items[open] && <Lightbox images={items} index={open} onIndex={setOpen} onClose={close} />}
      </AnimatePresence>
    </section>
  );
}
