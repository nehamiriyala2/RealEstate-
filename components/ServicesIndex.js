"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { services } from "@/lib/data";

/**
 * Editorial index: large serif titles separated by hairlines. Hover or focus a title to bring up its photograph.
 * On small screens each row carries its own photo, so nothing depends on hover.
 */
export default function ServicesIndex() {
  const [active, setActive] = useState(0);
  return (
    <div className="grid gap-12 lg:grid-cols-12">
      <ul className="lg:col-span-6">
        {services.map((s, i) => {
          const on = active === i;
          return (
            <li key={s.title} className="border-t border-line last:border-b">
              <button
                type="button"
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                aria-expanded={on}
                className="group flex w-full items-start justify-between gap-6 py-7 text-left md:py-9"
              >
                <span>
                  <span
                    className={`display block text-[clamp(2rem,4vw,3.6rem)] transition-all duration-700 ${
                      on ? "translate-x-3 text-forest" : "text-charcoal/55"
                    }`}
                  >
                    {s.title}
                  </span>
                  <span
                    className={`grid transition-all duration-700 ease-[var(--ease-out-expo)] ${
                      on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <span className="overflow-hidden">
                      <span className="mt-4 block max-w-lg translate-x-3 text-stone">{s.text}</span>
                    </span>
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className={`mt-3 grid h-11 w-11 shrink-0 place-items-center rounded-full border transition-all duration-500 ${
                    on ? "border-gold bg-gold text-forest-deep" : "border-line text-charcoal/50"
                  }`}
                >
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                    <path d={on ? "M5 12h14" : "M12 5v14M5 12h14"} />
                  </svg>
                </span>
              </button>
              <div className="relative mb-7 aspect-video overflow-hidden lg:hidden">
                <Image src={s.src} alt={s.alt} fill sizes="100vw" quality={90} className="object-cover" />
              </div>
            </li>
          );
        })}
      </ul>

      <div className="relative hidden lg:col-span-6 lg:block">
        <div className="sticky top-32 aspect-video overflow-hidden bg-sand">
          <AnimatePresence mode="popLayout">
            <motion.div
              key={active}
              className="absolute inset-0"
              initial={{ clipPath: "inset(100% 0 0 0)" }}
              animate={{ clipPath: "inset(0% 0 0 0)" }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            >
              <Image
                src={services[active].src}
                alt={services[active].alt}
                fill
                sizes="(min-width:1024px) 48vw, 100vw"
                quality={90}
                className="object-cover"
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
