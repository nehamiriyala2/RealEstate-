"use client";

import SafeImage from "@/components/SafeImage";
import { images } from "@/lib/images";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Button, Heading, Reveal, StatusMark } from "@/components/ui";
import { projects } from "@/lib/data";

const EASE = [0.16, 1, 0.3, 1];
const p = projects.find((x) => x.slug === "heaven-hills");

/** Featured project: Heaven Hills. Image slides in from the right with parallax and a floating frame behind it. */
export default function FeaturedHeavenHills() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-3%", "3%"]);

  return (
    <section ref={ref} aria-labelledby="heaven-hills" className="relative overflow-hidden bg-paper pb-[clamp(5rem,10vw,10rem)] pt-[clamp(2.5rem,5vw,5rem)]">
      <div className="container-x grid items-center gap-14 lg:grid-cols-12">
        <div className="order-2 lg:order-1 lg:col-span-5">
          <Reveal>
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">
              <span className="h-px w-10 bg-gold" /> Featured project
            </p>
          </Reveal>
          <Heading as="h2" text="Heaven *Hills*" className="mt-4 text-[clamp(3.2rem,8vw,7rem)]" />
          <span id="heaven-hills" className="sr-only">Heaven Hills</span>
          <Reveal delay={0.15} className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <StatusMark status={p.status} />
            <span className="text-stone">{p.scope}</span>
          </Reveal>
          <Reveal delay={0.2} className="mt-6 border-t border-line pt-6">
            <p className="display text-6xl text-gold-gradient md:text-7xl">
              {p.acres} <span className="text-3xl text-charcoal md:text-4xl">acres</span>
              <span className="mx-3 text-gold">·</span>
              {p.plots} <span className="text-3xl text-charcoal md:text-4xl">plots</span>
            </p>
          </Reveal>
          <Reveal delay={0.25} className="mt-8">
            <Button href={`/projects/${p.slug}`} variant="primary">Explore Project</Button>
          </Reveal>
        </div>

        <div className="relative order-1 lg:order-2 lg:col-span-7">
          <motion.div
            className="relative rounded-[1.6rem] border border-gold/70 bg-paper p-2.5 shadow-[0_30px_60px_-34px_rgba(11,61,46,0.45)] md:ml-auto md:w-[94%] md:p-3.5"
            initial={{ x: 120, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 1.4, ease: EASE }}
          >
            <div className="relative aspect-[3/2] overflow-hidden rounded-2xl bg-sand lg:aspect-auto lg:min-h-[70vh]">
              <motion.div className="absolute inset-[-4%]" style={{ y: reduce ? 0 : y }}>
                <SafeImage
                  src={images.heavenHills}
                  alt="Open plots beside a landscaped avenue with flowering trees at sunset (illustrative photograph)"
                  fill
                  quality={90}
                  sizes="(min-width:1280px) 740px, (min-width:1024px) 58vw, 100vw"
                  className="object-cover"
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
