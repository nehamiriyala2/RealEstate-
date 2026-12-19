"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { projects } from "@/lib/data";
import { StatusMark, Arrow } from "@/components/ui";

const filters = ["All", "Ongoing", "Completed"];

/** Editorial index of projects. On desktop a photograph follows the cursor; on touch each row shows its own thumbnail. */
export default function ProjectIndex() {
  const [f, setF] = useState("All");
  const [hover, setHover] = useState(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 28 });
  const sy = useSpring(y, { stiffness: 220, damping: 28 });
  const list = projects.filter((p) => f === "All" || p.status === f);
  const count = (s) => projects.filter((p) => s === "All" || p.status === s).length;

  return (
    <section
      className="container-x py-16 md:py-24"
      onMouseMove={(e) => {
        x.set(e.clientX + 28);
        y.set(e.clientY - 120);
      }}
    >
      <div role="group" aria-label="Filter projects" className="mb-10 flex flex-wrap gap-x-8 gap-y-3">
        {filters.map((s) => (
          <button
            key={s}
            aria-pressed={f === s}
            onClick={() => setF(s)}
            className={`link-underline pb-1 text-lg transition-colors ${
              f === s ? "text-orange-deep [background-size:100%_1px]" : "text-stone hover:text-orange-deep"
            }`}
          >
            {s} <sup className="text-xs">{count(s)}</sup>
          </button>
        ))}
      </div>

      <ul className="border-b border-line">
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <motion.li
              key={p.slug}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="border-t border-line"
              onMouseEnter={() => setHover(p.slug)}
              onMouseLeave={() => setHover(null)}
            >
              <Link href={`/projects/${p.slug}`} className="group block py-6 md:py-8">
                <div className="relative mb-4 aspect-video overflow-hidden bg-sand lg:hidden">
                  <Image src={p.image} alt={p.imageAlt} fill sizes="100vw" quality={90} className="object-cover" />
                </div>
                <div className="grid items-center gap-3 lg:grid-cols-12">
                  <StatusMark status={p.status} className="lg:col-span-2" />
                  <h2 className="display text-[clamp(2.3rem,4.4vw,4.4rem)] transition-all duration-700 ease-[var(--ease-out-expo)] group-hover:translate-x-5 group-hover:italic lg:col-span-6">
                    {p.name}
                  </h2>
                  <div className="text-stone lg:col-span-3">
                    <p><span className="display text-3xl text-orange-deep">{p.acres}</span> acres</p>
                    <p className="text-sm">{p.scope}</p>
                  </div>
                  <span className="hidden justify-self-end lg:col-span-1 lg:block">
                    <span className="grid h-14 w-14 place-items-center rounded-full border border-walnut/25 transition-all duration-500 group-hover:-rotate-45 group-hover:border-gold group-hover:bg-gold">
                      <Arrow className="h-5 w-5" />
                    </span>
                  </span>
                </div>
              </Link>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

      {/* Cursor-following preview (hover-capable screens only) */}
      <div aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-40 hidden lg:block">
        <motion.div style={{ x: sx, y: sy }}>
          <AnimatePresence>
            {hover &&
              (() => {
                const p = projects.find((q) => q.slug === hover);
                return (
                  <motion.div
                    key={hover}
                    initial={{ opacity: 0, scale: 0.9, clipPath: "inset(0 0 100% 0)" }}
                    animate={{ opacity: 1, scale: 1, clipPath: "inset(0 0 0% 0)" }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="relative aspect-video w-[340px] overflow-hidden bg-sand shadow-[0_30px_60px_-25px_rgba(48,44,40,0.45)]"
                  >
                    <Image src={p.image} alt="" fill sizes="340px" quality={90} className="object-cover" />
                  </motion.div>
                );
              })()}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
