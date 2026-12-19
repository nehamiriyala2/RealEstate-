"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Button, Heading } from "@/components/ui";
import { stats } from "@/lib/data";

const quick = [
  { label: "Open plots", href: "/services" },
  { label: "Apartments", href: "/projects/heaven-hills" },
  { label: "DTCP layouts", href: "/projects" },
];

/** Full-bleed residential hero with an overlapping facts bar, in the spirit of a real-estate agency landing page. */
export default function HomeHero() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);

  return (
    <section ref={ref} className="relative isolate bg-ivory pb-24 md:pb-28">
      <div className="relative isolate min-h-[min(720px,calc(100svh-88px))] overflow-hidden bg-ink">
        <motion.div className="absolute inset-[-4%]" style={{ y: reduce ? 0 : y }}>
          <Image
            src="/assets/hero-residence.jpg"
            alt="Modern white residence with glass balconies beside a turquoise pool (illustrative photograph)"
            fill
            priority
            quality={95}
            sizes="100vw"
            className="object-cover object-[60%_50%]"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/45 to-ink/5" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />

        <div className="container-x relative flex min-h-[inherit] items-center py-20 md:py-28">
          <div className="max-w-2xl text-ivory">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-gold"
            >
              <span className="h-px w-10 bg-gold" /> SH Infra Projects · Hyderabad
            </motion.p>
            <Heading
              as="h1"
              text="Find the land, and the home, *you will grow into.*"
              className="text-[clamp(2.6rem,6.2vw,5.6rem)] [&_.italic]:text-gold"
              delay={0.15}
            />
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-ivory/85">
                Affordable open plots and apartments in growth corridors around Hyderabad, with clear boundaries and honest pricing.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Button href="/projects" variant="primary">View projects</Button>
                <Button href="/about" variant="ghost">Our story</Button>
              </div>
              <ul className="mt-8 flex flex-wrap gap-2">
                {quick.map((q) => (
                  <li key={q.label}>
                    <Link
                      href={q.href}
                      className="inline-block rounded-full border border-ivory/35 bg-ink/25 px-4 py-1.5 text-sm text-ivory backdrop-blur transition-colors hover:border-gold hover:text-gold"
                    >
                      {q.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Overlapping facts bar */}
      <div className="container-x relative z-10 -mt-14 md:-mt-16">
        <motion.dl
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-2 divide-x divide-line rounded-2xl border border-line bg-paper shadow-[0_30px_60px_-30px_rgba(59,44,34,0.35)] md:grid-cols-4"
        >
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col px-5 py-6 md:px-8 md:py-8 [&:nth-child(n+3)]:border-t [&:nth-child(n+3)]:border-line md:[&:nth-child(n+3)]:border-t-0">
              <dd className="display order-1 text-4xl font-light text-orange-deep md:text-5xl">
                {s.value.toLocaleString("en-IN")}{s.suffix}
              </dd>
              <dt className="order-2 mt-1 text-sm text-stone">{s.label}</dt>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
