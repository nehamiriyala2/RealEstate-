"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Button, Heading } from "@/components/ui";
import { projects } from "@/lib/data";

const hero = projects[0];

export default function HomeHero() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const frameScale = useTransform(scrollYProgress, [0, 0.6], [1, 1.04]);

  return (
    <section ref={ref} className="bg-ivory pb-6 md:pb-10">
      <div className="container-x grid gap-10 pt-14 md:pt-20 lg:grid-cols-12 lg:items-end">
        <Heading
          as="h1"
          text="Every common person deserves *a piece of land.*"
          className="text-[clamp(3.3rem,8.4vw,9rem)] lg:col-span-8"
          delay={0.15}
        />
        <motion.div
          className="lg:col-span-4 lg:pb-4"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="max-w-sm text-lg leading-relaxed text-stone">
            Affordable open plots in growth corridors around Hyderabad, laid out with clear boundaries and priced for
            ordinary families.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/projects" variant="dark">View projects</Button>
            <Button href="/about" variant="outline">Our story</Button>
          </div>
        </motion.div>
      </div>

      <div className="container-x mt-12 md:mt-16">
        <motion.div
          className="relative h-[62svh] min-h-[380px] overflow-hidden bg-sand md:h-[74svh]"
          initial={{ clipPath: "inset(18% 12% 0 12%)" }}
          animate={{ clipPath: "inset(0% 0% 0 0%)" }}
          transition={{ duration: 1.6, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.div className="absolute inset-[-8%]" style={{ y: reduce ? 0 : y, scale: reduce ? 1 : frameScale }}>
            <Image
              src={hero.image}
              alt={hero.imageAlt}
              fill
              priority
              quality={90}
              sizes="(min-width:1360px) 1280px, 100vw"
              className="object-cover"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/55 via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-6 text-ivory md:bottom-9 md:left-9 md:right-9">
            <div>
              <p className="display text-3xl md:text-4xl">{hero.name}</p>
              <p className="text-sm text-ivory/80">{hero.acres} acres &middot; {hero.scope}</p>
            </div>
            <a
              href="#numbers"
              className="link-underline hidden pb-0.5 text-sm text-ivory md:block"
            >
              Scroll to explore
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
