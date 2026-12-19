"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/lib/data";

const filters = ["All", "Ongoing", "Completed"];

export default function ProjectsGrid() {
  const [f, setF] = useState("All");
  const list = projects.filter((p) => f === "All" || p.status === f);
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="container-x">
        <div role="tablist" aria-label="Filter projects" className="mb-14 flex flex-wrap gap-3">
          {filters.map((x) => (
            <button
              key={x}
              role="tab"
              aria-selected={f === x}
              onClick={() => setF(x)}
              className={`rounded-full border px-6 py-2.5 text-sm font-semibold transition-colors duration-300 ${
                f === x ? "border-ink bg-ink text-white" : "border-line text-ink hover:border-ink"
              }`}
            >
              {x}
            </button>
          ))}
        </div>
        <motion.div layout className="grid gap-x-8 gap-y-16 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {list.map((p) => (
              <motion.div
                key={p.slug}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <ProjectCard project={p} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
