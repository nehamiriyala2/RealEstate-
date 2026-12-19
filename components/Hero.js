"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Button } from "@/components/ui";
import { photo, IMG } from "@/lib/data";

const lines = ["Every common person", "deserves a piece", "of land."];

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.05, 1.25]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-moss text-white">
      <motion.div className="absolute inset-0 -z-20" style={{ y, scale }}>
        <Image
          src={photo(IMG.field, 2400, 82)}
          alt="Open farmland under a setting sun"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/25 to-black/45" />

      <motion.div className="container-x pb-14 pt-40 md:pb-20" style={{ opacity: fade }}>
        <motion.p
          className="mb-6 max-w-sm text-base text-white/80 md:text-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 1 }}
        >
          Affordable open plots in growth corridors around Hyderabad.
        </motion.p>
        <h1 className="display text-[clamp(2.6rem,6.9vw,7.4rem)]">
          {lines.map((l, i) => (
            <span key={l} className="line-mask">
              <motion.span
                className="block"
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1.3, delay: 0.3 + i * 0.14, ease: [0.16, 1, 0.3, 1] }}
              >
                {l}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.div
          className="mt-12 flex flex-col gap-8 md:flex-row md:items-end md:justify-between"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex flex-wrap gap-4">
            <Button href="/projects" variant="primary">View projects</Button>
            <Button href="/about" variant="ghost">Our story</Button>
          </div>

          <Link
            href="/projects"
            className="group flex w-full max-w-sm items-center gap-4 rounded-2xl border border-white/20 bg-white/10 p-3 pr-6 backdrop-blur-md transition-colors hover:bg-white/20 md:w-auto"
          >
            <span className="relative block h-16 w-20 shrink-0 overflow-hidden rounded-xl">
              <Image src={photo(IMG.hills, 400)} alt="" fill sizes="80px" className="object-cover transition-transform duration-700 group-hover:scale-110" />
            </span>
            <span>
              <span className="block text-xs text-white/70">Signature project</span>
              <span className="display block text-2xl">Heaven Hills</span>
              <span className="block text-sm text-white/70">20 acres, now open</span>
            </span>
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
