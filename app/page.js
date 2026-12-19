import Hero from "@/components/Hero";
import PlotMap from "@/components/PlotMap";
import ServicesAccordion from "@/components/ServicesAccordion";
import ProjectCard from "@/components/ProjectCard";
import { Button, Counter, Reveal, ScrollWords, ParallaxImage } from "@/components/ui";
import { stats, projects, company, photo, IMG } from "@/lib/data";

export default function Home() {
  const featured = [projects[0], projects[1], projects[2]];
  return (
    <>
      <Hero />

      {/* Key numbers */}
      <section className="border-b border-line bg-white">
        <div className="container-x grid grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`px-2 py-12 md:px-8 md:py-16 ${i % 2 === 1 ? "border-l border-line" : ""} ${i > 0 ? "lg:border-l lg:border-line" : ""} ${i > 1 ? "border-t border-line lg:border-t-0" : ""}`}
            >
              <p className="display text-[clamp(2.8rem,6vw,5rem)] text-ink">
                <Counter to={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-2 text-stone">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Statement */}
      <section className="bg-white py-28 md:py-40">
        <div className="container-x">
          <ScrollWords
            className="display max-w-5xl text-[clamp(1.9rem,4.4vw,3.8rem)] !leading-[1.12]"
            text="We look for land in the corridors where the city is heading next, lay it out into plots with clear boundaries, and price it so an ordinary family can afford to say yes."
          />
          <div className="mt-12">
            <Button href="/about" variant="dark">Read our story</Button>
          </div>
        </div>
      </section>

      <PlotMap />

      {/* Services */}
      <section className="bg-chalk py-24 md:py-36">
        <div className="container-x">
          <div className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <h2 className="display max-w-2xl text-[clamp(2.3rem,5vw,4.4rem)]">
              Land for every budget, in places worth growing into.
            </h2>
            <Button href="/services" variant="outline">All services</Button>
          </div>
          <ServicesAccordion />
        </div>
      </section>

      {/* Featured projects */}
      <section className="bg-white py-24 md:py-36">
        <div className="container-x">
          <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <h2 className="display text-[clamp(2.3rem,5vw,4.4rem)]">Featured projects</h2>
            <Button href="/projects" variant="outline">See every project</Button>
          </div>
          <div className="grid gap-x-8 gap-y-16 md:grid-cols-12">
            <Reveal className="md:col-span-7">
              <ProjectCard project={featured[0]} />
            </Reveal>
            <Reveal className="md:col-span-5 md:mt-28" delay={0.1}>
              <ProjectCard project={featured[1]} tall />
            </Reveal>
            <Reveal className="md:col-span-5 md:-mt-10">
              <ProjectCard project={featured[2]} tall />
            </Reveal>
            <Reveal className="flex flex-col justify-center md:col-span-6 md:col-start-7" delay={0.1}>
              <p className="display text-[clamp(1.8rem,3.4vw,2.8rem)]">
                Four layouts. 64 acres. One promise: plots that families can actually afford.
              </p>
              <div className="mt-8">
                <Button href="/gallery" variant="dark">Browse the gallery</Button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Chairman */}
      <section className="relative isolate overflow-hidden bg-moss text-white">
        <div className="container-x grid items-center gap-12 py-24 md:py-36 lg:grid-cols-[1fr_1.1fr]">
          <ParallaxImage
            src={photo(IMG.farm, 1400)}
            alt="Farmland in warm evening light"
            className="aspect-[4/5] rounded-[1.75rem]"
          />
          <div>
            <blockquote className="display text-[clamp(1.9rem,3.8vw,3.2rem)] !leading-[1.15]">
              Owning a piece of land should not be a dream limited to the wealthy. It should be an opportunity for every
              common person.
            </blockquote>
            <p className="mt-8 text-lg font-semibold">{company.chairman}</p>
            <p className="text-white/60">Chairman, {company.name}</p>
            <div className="mt-10">
              <Button href="/about" variant="primary">Meet the company</Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
