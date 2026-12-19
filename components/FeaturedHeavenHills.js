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
  const y = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);
  const frameY = useTransform(scrollYProgress, [0, 1], ["4%", "-6%"]);

  return (
    <section ref={ref} aria-labelledby="heaven-hills" className="relative overflow-hidden bg-paper pb-[clamp(5rem,10vw,10rem)] pt-[clamp(2.5rem,5vw,5rem)]">
      <div className="container-x grid items-center gap-14 lg:grid-cols-12">
        <div className="order-2 lg:order-1 lg:col-span-5">
          <Reveal>
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-orange-deep">
              <span className="h-px w-10 bg-orange" /> Featured project
            </p>
          </Reveal>
          <Heading as="h2" text="Heaven *Hills*" className="mt-4 text-[clamp(3.2rem,8vw,7rem)]" />
          <span id="heaven-hills" className="sr-only">Heaven Hills</span>
          <Reveal delay={0.15} className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <StatusMark status={p.status} />
            <span className="text-stone">{p.scope}</span>
          </Reveal>
          <Reveal delay={0.2} className="mt-6 border-t border-line pt-6">
            <p className="display text-6xl text-orange-deep md:text-7xl">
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
            className="relative md:w-[94%] md:ml-auto"
            initial={{ x: 120, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 1.4, ease: EASE }}
          >
            <motion.div
              aria-hidden="true"
              className="absolute -left-4 -top-4 hidden h-full w-full rounded-2xl border border-gold/70 md:block"
              style={{ y: reduce ? 0 : frameY }}
            />
            <div className="relative aspect-[3/2] overflow-hidden rounded-2xl lg:aspect-auto lg:min-h-[70vh] bg-sand">
              <motion.div className="absolute inset-[-6%]" style={{ y: reduce ? 0 : y }}>
                <SafeImage
                  src={images.heavenHills}
                  alt="Apartment buildings with landscaped gardens at golden hour (illustrative photograph)"
                  fill
                  quality={90}
                  sizes="(min-width:1280px) 740px, (min-width:1024px) 58vw, 100vw"
                  className="object-cover"
                />
              </motion.div>
            </div>
          </motion.div>
          <p className="mt-5 text-xs text-stone md:pl-[6%]">Illustrative photograph, not an SH Infra project site.</p>
        </div>
      </div>
    </section>
  );
}
