"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "motion/react";
import { photo, services } from "@/lib/data";

/** Desktop: panels that widen on hover/focus. Mobile: stacked cards. */
export default function ServicesAccordion() {
  const [active, setActive] = useState(0);
  return (
    <div className="flex flex-col gap-4 lg:h-[34rem] lg:flex-row">
      {services.map((s, i) => {
        const on = active === i;
        return (
          <motion.button
            key={s.title}
            type="button"
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            onClick={() => setActive(i)}
            aria-pressed={on}
            animate={{ flexGrow: on ? 3.2 : 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative isolate min-h-[22rem] flex-1 overflow-hidden rounded-[1.75rem] text-left text-white lg:min-h-0 lg:basis-0"
          >
            <Image
              src={photo(s.img, 1200)}
              alt=""
              fill
              sizes="(min-width:1024px) 40vw, 100vw"
              className={`-z-10 object-cover transition-transform duration-[1400ms] ${on ? "scale-105" : "scale-100"}`}
            />
            <div className={`absolute inset-0 -z-10 transition-colors duration-700 ${on ? "bg-gradient-to-t from-black/80 via-black/20 to-transparent" : "bg-black/50"}`} />
            <div className="absolute inset-x-0 bottom-0 p-7 md:p-9">
              <h3 className={`display transition-all duration-700 ${on ? "text-3xl md:text-4xl" : "text-2xl lg:text-xl"}`}>{s.title}</h3>
              <p
                className={`mt-3 max-w-md leading-relaxed text-white/85 transition-all duration-700 ${
                  on ? "max-h-40 opacity-100" : "max-h-0 opacity-0 lg:max-h-0"
                } ${on ? "" : "max-lg:max-h-40 max-lg:opacity-100"}`}
              >
                {s.text}
              </p>
            </div>
          </motion.button>
        );
      })}
    </div>
  );
}
