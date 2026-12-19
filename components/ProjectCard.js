import Image from "next/image";
import { photo } from "@/lib/data";

const tone = {
  Ongoing: "bg-saffron text-white",
  Completed: "bg-white text-ink",
  Upcoming: "bg-ink text-white",
};

export default function ProjectCard({ project, tall = false }) {
  return (
    <article className="group">
      <div className={`relative overflow-hidden rounded-[1.75rem] ${tall ? "aspect-[4/5]" : "aspect-[5/4]"}`}>
        <Image
          src={photo(project.img, 1400)}
          alt={`${project.name} site`}
          fill
          sizes="(min-width:1024px) 45vw, 100vw"
          className="object-cover transition-transform duration-[1400ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.07]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent" />
        <span className={`absolute left-5 top-5 rounded-full px-4 py-1.5 text-sm font-semibold ${tone[project.status]}`}>
          {project.status}
        </span>
        <span className="display absolute bottom-5 right-6 text-5xl text-white">
          {project.acres}
          <span className="ml-1 text-xl">acres</span>
        </span>
      </div>
      <div className="mt-6 flex items-start justify-between gap-6">
        <div>
          <h3 className="display text-3xl md:text-4xl">{project.name}</h3>
          <p className="mt-2 text-stone">{project.scope}</p>
        </div>
        <p className="shrink-0 pt-2 text-right text-sm text-stone">
          Client
          <span className="block font-semibold text-ink">{project.client}</span>
        </p>
      </div>
    </article>
  );
}
