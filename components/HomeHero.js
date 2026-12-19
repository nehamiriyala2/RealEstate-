"use client";

import SafeImage from "@/components/SafeImage";
import { images } from "@/lib/images";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Button } from "@/components/ui";
import SplitText from "@/components/SplitText";

const EASE = [0.16, 1, 0.3, 1];

export default function HomeHero() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);
  const leftY = useTransform(scrollYProgress, [0, 1], ["0%", "-35%"]);
  const rightY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const p = (v) => (reduce ? 0 : v);

  return (
    <section ref={ref} className="relative isolate flex h-[calc(100svh-5.2rem)] min-h-[560px] items-center justify-center overflow-hidden bg-ink text-ivory">
      <motion.div className="absolute inset-[-2%]" style={{ y: p(bgY) }}>
        <div className="kenburns absolute inset-0">
          <SafeImage
            src={images.hero}
            alt="Open farmland and land at golden hour (illustrative photograph)"
            fill
            priority
            quality={85}
            sizes="100vw"
            className="object-cover"
          />
        </div>
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-ink/85 via-ink/35 to-ink/25" />

      {/* Floating cards, sliding in from the screen edges */}
      <motion.div
        aria-hidden="true"
        className="absolute bottom-[14%] left-6 hidden w-[14vw] max-w-[250px] xl:block"
        style={{ y: p(leftY) }}
      >
        <motion.div
          initial={{ x: "-140%", opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.9, ease: EASE }}
          className="relative aspect-[3/4] overflow-hidden rounded-2xl border-[6px] border-paper/90 shadow-2xl"
        >
          <SafeImage src={images.heroCard1} alt="" fill sizes="250px" quality={85} className="object-cover" />
        </motion.div>
      </motion.div>
      <motion.div
        aria-hidden="true"
        className="absolute right-6 top-[12%] hidden w-[17vw] max-w-[300px] xl:block"
        style={{ y: p(rightY) }}
      >
        <motion.div
          initial={{ x: "140%", opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1.5, delay: 1.1, ease: EASE }}
          className="relative aspect-[4/3] overflow-hidden rounded-2xl border-[6px] border-paper/90 shadow-2xl"
        >
          <SafeImage src={images.heroCard2} alt="" fill sizes="300px" quality={85} className="object-cover" />
        </motion.div>
      </motion.div>

      <motion.div className="container-x relative text-center" style={{ y: p(textY) }}>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="mb-6 flex items-center justify-center gap-3 text-xs font-semibold uppercase tracking-[0.26em] text-gold"
        >
          <span className="h-px w-10 bg-gold" /> SH INFRA PROJECTS · HYDERABAD <span className="h-px w-10 bg-gold" />
        </motion.p>
        <SplitText
          as="h1"
          immediate
          delay={0.2}
          text="Every common person deserves *a piece of land.*"
          className="h-hero mx-auto max-w-[14ch] sm:max-w-4xl [&_.italic]:text-gold"
        />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1, ease: EASE }}
        >
          <p className="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-ivory/85">
            Making land ownership a reality for everyone. Affordable open plots in emerging growth corridors, with clear boundaries and budget-friendly prices.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Button href="/projects" variant="primary">View projects</Button>
            <Button href="/about" variant="ghost">Our story</Button>
          </div>
        </motion.div>
      </motion.div>

      <div className="absolute inset-x-0 bottom-5 flex flex-col items-center gap-2 text-[0.7rem] uppercase tracking-[0.3em] text-ivory/80" aria-hidden="true">
        Scroll
        <span className="relative block h-10 w-px overflow-hidden bg-ivory/30">
          <span className="scroll-cue absolute inset-0 bg-gold" />
        </span>
      </div>
    </section>
  );
}
