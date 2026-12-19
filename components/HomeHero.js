"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Button, Heading } from "@/components/ui";

/** Full-bleed warm hero: golden-hour landscape behind the headline, ivory fading in from the left. */
export default function HomeHero() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);

  return (
    <section ref={ref} className="relative isolate flex min-h-[calc(100svh-88px)] items-center overflow-hidden bg-ivory py-16 md:min-h-[640px] md:py-20">
      <motion.div
        className="absolute inset-[-6%] -z-20"
        style={{ y: reduce ? 0 : y }}
        initial={{ scale: 1.08, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <Image
          src="/assets/hero-residence.jpg"
          alt="Contemporary residence with glass balconies and a pool in warm daylight (illustrative photograph)"
          fill
          priority
          quality={88}
          sizes="100vw"
          className="object-cover object-[72%_50%]"
        />
      </motion.div>
      {/* warm veil: ivory on the text side, clear on the right so the landscape glows */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ivory via-ivory/65 to-transparent max-md:from-ivory/90 max-md:via-ivory/75 max-md:to-ivory/40" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-ivory/60 to-transparent" />

      <div className="container-x">
        <div className="max-w-[62rem]">
          <Heading
            as="h1"
            text="Every common person deserves *a piece of land.*"
            className="text-[clamp(2.7rem,6.2vw,5.8rem)] text-charcoal [&_.italic]:text-orange"
            delay={0.15}
            dropcap
          />
          <svg aria-hidden="true" viewBox="0 0 260 18" className="mt-3 h-4 w-44 text-gold" fill="none">
            <path d="M2 12c40-12 90-12 140-4s80 4 116-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-charcoal/80">
              Affordable open plots in growth corridors around Hyderabad, laid out with clear boundaries and priced for
              ordinary families.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/projects" variant="primary">View projects</Button>
              <Button href="/about" variant="outline">Our story</Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
