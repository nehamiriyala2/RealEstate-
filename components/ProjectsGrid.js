"use client";

import { useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { projects } from "@/lib/data";
import ProjectCard from "@/components/ProjectCard";

const filters = ["All", "Ongoing", "Completed"];

/** Projects page: filter pills with an animated underline, then a uniform 1/2-column grid of identical cards. */
export default function ProjectsGrid() {
  const [f, setF] = useState("All");
  const list = projects.filter((p) => f === "All" || p.status === f);
  const count = (s) => projects.filter((p) => s === "All" || p.status === s).length;

  return (
    <section className="container-x section-pad !pt-12 md:!pt-16">
      <LayoutGroup>
        <div role="group" aria-label="Filter projects" className="mb-12 flex flex-wrap gap-x-8 gap-y-3">
          {filters.map((s) => (
            <button
              key={s}
              aria-pressed={f === s}
              onClick={() => setF(s)}
              className={`relative pb-1.5 text-lg transition-colors ${f === s ? "text-orange-deep" : "text-stone hover:text-orange-deep"}`}
            >
              {s} <sup className="text-xs">{count(s)}</sup>
              {f === s && <motion.span layoutId="project-pill" className="absolute inset-x-0 bottom-0 h-px bg-orange-deep" />}
            </button>
          ))}
        </div>

        <ul className="grid grid-cols-1 gap-8 md:grid-cols-2 [grid-auto-rows:1fr]">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.li key={p.slug} layout exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
                <ProjectCard project={p} index={i} />
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </LayoutGroup>
      <p className="mt-8 text-xs text-stone">Photographs are illustrative and not of SH Infra project sites.</p>
    </section>
  );
}
