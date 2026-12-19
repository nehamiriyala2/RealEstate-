"use client";

import useEmblaCarousel from "embla-carousel-react";
import { projects } from "@/lib/data";
import ProjectCard from "@/components/ProjectCard";

/** Home: horizontal Embla carousel on mobile; from md up a 2-column equal-height grid (carousel deactivates). */
export default function ProjectCards() {
  const [ref] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
    breakpoints: { "(min-width: 768px)": { active: false } },
  });
  return (
    <div>
      <div ref={ref} className="overflow-hidden md:overflow-visible">
        <ul className="flex gap-4 md:grid md:grid-cols-2 md:gap-8 md:[grid-auto-rows:1fr]">
          {projects.map((p, i) => (
            <li key={p.slug} className="min-w-0 flex-[0_0_84%] md:flex-none">
              <ProjectCard project={p} index={i} sizes="(min-width:1280px) 624px, (min-width:768px) 48vw, 84vw" />
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-6 text-xs text-stone">Photographs are illustrative and not of SH Infra project sites.</p>
    </div>
  );
}
