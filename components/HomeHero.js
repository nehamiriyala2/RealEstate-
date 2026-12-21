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
    <section ref={ref} className="relative isolate flex min-h-[max(560px,calc(100svh-5.2rem))] items-center justify-center overflow-hidden bg-ink text-ivory">
      <motion.div className="absolute inset-[-2%]" style={{ y: p(bgY) }}>
        <div className="kenburns absolute inset-0">
          <SafeImage
            src={images.hero}
            alt="Open farmland and land at golden hour (illustrative photograph)"
            fill
            priority
            quality={90}
            sizes="100vw"
            className="object-cover"
          />
        </div>
      </motion.div>
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ background: "linear-gradient(180deg, rgba(10,25,18,0.78) 0%, rgba(10,25,18,0.55) 45%, rgba(10,25,18,0.85) 100%)" }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ background: "radial-gradient(ellipse 60% 55% at 50% 50%, rgba(5,14,9,0.55) 0%, rgba(5,14,9,0.15) 60%, rgba(5,14,9,0.5) 100%)" }}
      />

      {/* Floating cards, sliding in from the screen edges */}
      <motion.div
        aria-hidden="true"
        className="absolute bottom-[10%] left-6 hidden w-[11vw] max-w-[230px] xl:block"
        style={{ y: p(leftY) }}
      >
        <motion.div
          initial={{ x: "-140%", opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.9, ease: EASE }}
          className="relative aspect-[3/4] overflow-hidden rounded-xl border-2 border-gold/80 shadow-[0_24px_50px_-18px_rgba(0,0,0,0.75)]"
        >
          <SafeImage src={images.heroCard1} alt="" fill sizes="250px" quality={90} className="object-cover" />
        </motion.div>
      </motion.div>
      <motion.div
        aria-hidden="true"
        className="absolute right-6 top-[8%] hidden w-[12vw] max-w-[280px] xl:block"
        style={{ y: p(rightY) }}
      >
        <motion.div
          initial={{ x: "140%", opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1.5, delay: 1.1, ease: EASE }}
          className="relative aspect-[4/3] overflow-hidden rounded-xl border-2 border-gold/80 shadow-[0_24px_50px_-18px_rgba(0,0,0,0.75)]"
        >
          <SafeImage src={images.heroCard2} alt="" fill sizes="300px" quality={90} className="object-cover" />
        </motion.div>
      </motion.div>

      <motion.div className="container-x relative py-16 text-center" style={{ y: p(textY) }}>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="mb-6 flex items-center justify-center gap-3 text-xs font-semibold uppercase tracking-[0.26em] text-[#F0D07A]"
        >
          <span className="h-px w-10 bg-gold" /> SH INFRA PROJECTS · HYDERABAD <span className="h-px w-10 bg-gold" />
        </motion.p>
        <SplitText
          as="h1"
          immediate
          delay={0.2}
          text="Every common person deserves *a piece of land.*"
          className="h-hero mx-auto max-w-[14ch] font-semibold text-white [filter:drop-shadow(0_2px_20px_rgba(0,0,0,0.45))] sm:max-w-4xl [&_.italic]:bg-[linear-gradient(90deg,#F7DC8A,#E3B948,#F7DC8A)] [&_.italic]:bg-clip-text [&_.italic]:pr-[0.08em] [&_.italic]:font-semibold [&_.italic]:text-transparent"
        />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1, ease: EASE }}
        >
          <p className="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-white/90 [text-shadow:0_1px_12px_rgba(0,0,0,0.55)]">
            Making land ownership a reality for everyone. Affordable open plots in emerging growth corridors, with clear boundaries and budget-friendly prices.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Button href="/projects" variant="primary">View projects</Button>
            <Button href="/about" variant="ghost">Our story</Button>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
