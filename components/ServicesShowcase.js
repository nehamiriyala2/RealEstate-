"use client";

import SafeImage from "@/components/SafeImage";
import { motion } from "motion/react";
import { services } from "@/lib/data";
import { Reveal } from "@/components/ui";
import SplitText from "@/components/SplitText";

const EASE = [0.16, 1, 0.3, 1];

/** Big alternating image/text rows. Images unveil from the side; the photograph zooms slowly on hover. */
export default function ServicesShowcase() {
  return (
    <ul className="space-y-[clamp(4rem,8vw,8rem)]">
      {services.map((s, i) => {
        const flip = i % 2 === 1;
        return (
          <li key={s.title} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-16">
            <motion.div
              className={`group relative min-h-[60vh] overflow-hidden rounded-2xl bg-sand lg:col-span-7 ${flip ? "lg:order-2" : ""}`}
              initial={{ clipPath: flip ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)" }}
              whileInView={{ clipPath: "inset(0 0% 0 0%)" }}
              viewport={{ once: true, margin: "0px 0px -12% 0px" }}
              transition={{ duration: 1.4, ease: EASE }}
            >
              <SafeImage
                src={s.src}
                alt={s.alt}
                fill
                sizes="(min-width:1024px) 58vw, 100vw"
                quality={85}
                className="object-cover transition-transform duration-[1800ms] ease-out group-hover:scale-[1.06]"
              />
            </motion.div>
            <div className={`lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
              <Reveal>
                <p className="display text-6xl text-gold md:text-7xl">{String(i + 1).padStart(2, "0")}</p>
              </Reveal>
              <SplitText as="h3" text={s.title} className="mt-3 text-[clamp(2rem,3.6vw,3.4rem)]" />
              <Reveal delay={0.2} className="mt-5 max-w-md text-lg leading-relaxed text-stone">
                <p>{s.text}</p>
              </Reveal>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
