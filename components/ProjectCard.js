"use client";

import Link from "next/link";
import SafeImage from "@/components/SafeImage";
import { Reveal, StatusMark, Arrow } from "@/components/ui";
import { images } from "@/lib/images";

const slots = {
  "heaven-hills": { src: images.heavenHills, alt: "Open plots beside a landscaped avenue with flowering trees at sunset" },
  "hill-view-township": { src: images.hillView, alt: "Open plots with a landscaped walkway, pergola and avenue at sunset" },
  "golden-farms": { src: images.goldenFarms, alt: "Palm-lined road beside green plots at sunset" },
  "golden-farms-phase-1": { src: images.goldenFarmsPhase1, alt: "Open plots beside a wide road with kerbs and green plantation at sunrise" },
};

/** The one project card, used on Home and Projects. 3:2 image, status top-left, arrow bottom-right. */
export default function ProjectCard({ project: p, index = 0, sizes }) {
  const img = slots[p.slug];
  return (
    <Reveal y={40} delay={(index % 2) * 0.1} className="h-full">
      <Link href={`/projects/${p.slug}`} className="group block h-full" draggable={false}>
        <div className="lift relative aspect-[3/2] overflow-hidden rounded-2xl border border-gold/25 bg-sand">
          <SafeImage
            src={img.src}
            alt={img.alt}
            fill
            sizes={sizes || "(min-width:1280px) 624px, (min-width:768px) 48vw, 100vw"}
            className={`object-cover ${img.pos || "object-[center_60%]"} transition-transform duration-[800ms] ease-out group-hover:scale-105`}
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-ink/80 to-transparent" />
          <div className="absolute left-5 top-5 rounded-full bg-paper/90 px-4 py-1.5 backdrop-blur">
            <StatusMark status={p.status} />
          </div>
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-ivory md:p-8">
            <div>
              <h3 className="display text-4xl md:text-5xl">{p.name}</h3>
              <p className="mt-2 text-ivory/85">
                <span className="display text-2xl">{p.acres}</span> acres ·{" "}
                <span className="display text-2xl">{p.plots}</span> plots
              </p>
            </div>
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-ivory/50 transition-colors duration-500 group-hover:border-gold group-hover:bg-gold group-hover:text-ink">
              <Arrow className="h-5 w-5" />
            </span>
          </div>
        </div>
      </Link>
    </Reveal>
  );
}
