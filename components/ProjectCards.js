"use client";

import Image from "next/image";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import { projects } from "@/lib/data";
import { Reveal, StatusMark, Arrow } from "@/components/ui";

// Curated residential/landscape photography for the home page (never the site gallery).
const images = {
  "heaven-hills": { src: "/assets/heaven-hills-apartment.jpg", alt: "Contemporary apartment building with balconies" },
  "hill-view-township": { src: "/assets/about-aerial-homes.jpg", alt: "Aerial view of a planned residential neighbourhood" },
  "golden-farms": { src: "/assets/about-golden-field.jpg", alt: "Golden open land at sunset" },
  "golden-farms-phase-1": { src: "/assets/landscape-field.jpg", alt: "Wide green landscape" },
};

/** Horizontal Embla carousel on mobile; a 2-column grid of large cards from md up (carousel deactivates). */
export default function ProjectCards() {
  const [ref] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
    breakpoints: { "(min-width: 768px)": { active: false } },
  });
  return (
    <div>
      <div ref={ref} className="overflow-hidden md:overflow-visible">
        <ul className="flex gap-4 md:grid md:grid-cols-2 md:gap-8">
          {projects.map((p, i) => {
            const img = images[p.slug];
            return (
              <li key={p.slug} className="min-w-0 flex-[0_0_84%] md:flex-none">
                <Reveal delay={(i % 2) * 0.1}>
                  <Link href={`/projects/${p.slug}`} className="group block" draggable={false}>
                    <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-sand md:aspect-[5/6]">
                      <Image
                        src={img.src}
                        alt={img.alt}
                        fill
                        sizes="(min-width:1280px) 620px, (min-width:768px) 48vw, 84vw"
                        quality={90}
                        className="object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-[1.06]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/5 to-transparent" />
                      <div className="absolute left-5 top-5 rounded-full bg-paper/90 px-4 py-1.5 backdrop-blur">
                        <StatusMark status={p.status} />
                      </div>
                      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-ivory md:p-8">
                        <div>
                          <h3 className="display text-4xl md:text-5xl">{p.name}</h3>
                          <p className="mt-2 text-ivory/85">
                            <span className="display text-2xl">{p.acres}</span> acres · {p.scope}
                          </p>
                        </div>
                        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-ivory/50 transition-all duration-500 group-hover:border-gold group-hover:bg-gold group-hover:text-ink">
                          <Arrow className="h-5 w-5" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
      <p className="mt-6 text-xs text-stone">Photographs are illustrative and not of SH Infra project sites.</p>
    </div>
  );
}
