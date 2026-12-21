"use client";

import SafeImage from "@/components/SafeImage";
import { images } from "@/lib/images";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Button } from "@/components/ui";
import SplitText from "@/components/SplitText";

const EASE = [0.16, 1, 0.3, 1];

/**
 * Cinematic first look: one full-screen sunset photograph, centred headline, two buttons.
 * Legibility comes from a soft central pool of emerald shade and a gentle vignette, not a heavy overlay.
 */
export default function HomeHero() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-8%"]);
  const p = (v) => (reduce ? 0 : v);

  return (
    <section
      ref={ref}
      className="dark-band relative isolate flex min-h-[max(620px,calc(100svh-5.2rem))] items-center justify-center overflow-hidden bg-ink text-white"
    >
      <motion.div className="absolute inset-[-2%] -z-10" style={{ y: p(bgY) }}>
        <SafeImage
          src={images.hero}
          alt="Open golden farmland under a clear sky at sunset, sun rays across the field (illustrative photograph)"
          fill
          priority
          quality={90}
          sizes="100vw"
          className="object-cover [filter:saturate(1.1)_contrast(1.04)_brightness(1.05)]"
        />
      </motion.div>

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{ background: "radial-gradient(ellipse 62% 56% at 50% 50%, rgba(6,32,24,0.62) 0%, rgba(6,32,24,0.4) 55%, rgba(6,32,24,0) 100%)" }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{ background: "linear-gradient(180deg, rgba(6,32,24,0.35) 0%, rgba(6,32,24,0) 30%, rgba(6,32,24,0) 65%, rgba(6,32,24,0.5) 100%)" }}
      />

      <motion.div className="container-x relative py-16 text-center md:py-24" style={{ y: p(textY) }}>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="mb-7 flex items-center justify-center gap-4 text-xs font-semibold uppercase tracking-[0.28em] text-[#F6D365]"
        >
          <span className="h-px w-10 bg-gold" /> SH INFRA PROJECTS · HYDERABAD <span className="h-px w-10 bg-gold" />
        </motion.p>
        <SplitText
          as="h1"
          immediate
          delay={0.2}
          text="Every common person deserves *a piece of land.*"
          className="h-hero mx-auto max-w-[14ch] font-semibold text-white [filter:drop-shadow(0_2px_20px_rgba(0,0,0,0.45))] sm:max-w-5xl [&_.italic]:font-bold"
        />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1, ease: EASE }}
        >
          <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-white [text-shadow:0_1px_12px_rgba(0,0,0,0.55)]">
            Making land ownership a reality for everyone. Affordable open plots in emerging growth corridors, with clear boundaries and budget-friendly prices.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Button href="/projects" variant="primary">View projects</Button>
            <Button href="/about" variant="ghost">Our story</Button>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
