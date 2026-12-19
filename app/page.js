import Image from "next/image";
import HomeHero from "@/components/HomeHero";
import PlotMap from "@/components/PlotMap";
import FeaturedSevenHills from "@/components/FeaturedSevenHills";
import OfficeSection from "@/components/OfficeSection";
import ServicesShowcase from "@/components/ServicesShowcase";
import ProjectCards from "@/components/ProjectCards";
import QuoteSection from "@/components/QuoteSection";
import { Button, CountUp, Heading, Reveal, ParallaxImage } from "@/components/ui";
import { stats, company } from "@/lib/data";

export default function Home() {
  return (
    <>
      <HomeHero />

      {/* Numbers: large count-up figures */}
      <section id="numbers" className="section-pad scroll-mt-24 bg-ivory">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Heading text="SH Infra *in numbers*" className="h-section" />
            <Reveal delay={0.2}>
              <p className="mt-6 max-w-xs text-lg text-stone">Established {company.founded}, and growing with every family that chooses land.</p>
            </Reveal>
          </div>
          <dl className="grid grid-cols-2 lg:col-span-8">
            {stats.map((s, i) => (
              <Reveal
                key={s.label}
                delay={i * 0.08}
                className={`flex flex-col border-line py-10 pr-6 md:py-14 ${i % 2 ? "border-l pl-6 md:pl-12" : ""} ${i > 1 ? "border-t" : ""}`}
              >
                <dt className="order-2 mt-3 text-stone">{s.label}</dt>
                <dd className="display text-[clamp(3rem,7vw,6.5rem)] font-light leading-none text-orange-deep">
                  <CountUp to={s.value} suffix={s.suffix} />
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      <FeaturedSevenHills />

      {/* About: two overlapping photographs */}
      <section className="section-pad bg-paper">
        <div className="container-x grid items-center gap-20 lg:grid-cols-12">
          <div className="relative lg:col-span-6">
            <ParallaxImage
              src="/assets/residence-exterior.jpg"
              alt="Modern residence with timber cladding and landscaped lawn (illustrative)"
              sizes="(min-width:1024px) 40vw, 80vw"
              className="aspect-[3/4] w-[78%] rounded-2xl"
              strength={4}
            />
            <Reveal className="absolute -bottom-10 right-0 w-[52%] md:-bottom-16" delay={0.2} y={50}>
              <div className="relative aspect-video overflow-hidden rounded-xl border-[10px] border-paper bg-sand md:border-[14px]">
                <Image src="/assets/interior-living.jpg" alt="Bright contemporary living room (illustrative)" fill sizes="(min-width:1024px) 26vw, 44vw" quality={90} className="object-cover" />
              </div>
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <Heading text="Land should be *within reach* of ordinary families." className="h-section" />
            <Reveal delay={0.15} className="mt-8 max-w-md space-y-5 text-lg text-stone">
              <p>{company.name} was founded on a simple belief: owning land should not be a dream limited to the wealthy.</p>
              <p>
                We look for land in emerging growth corridors, lay it out into clear plots, and price it for the families
                who need it most.
              </p>
            </Reveal>
            <Reveal delay={0.25} className="mt-10"><Button href="/about" variant="dark">Read our story</Button></Reveal>
          </div>
        </div>
      </section>

      {/* Pinned: raw acres become numbered plots */}
      <PlotMap />

      {/* Services */}
      <section className="section-pad bg-ivory">
        <div className="container-x">
          <div className="mb-[clamp(3rem,6vw,6rem)] flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <Heading text="Land for every budget, *in places worth growing into.*" className="h-section max-w-4xl" />
            <Reveal delay={0.2}><Button href="/services" variant="outline">All services</Button></Reveal>
          </div>
          <ServicesShowcase />
        </div>
      </section>

      {/* Featured projects */}
      <section className="section-pad bg-paper">
        <div className="container-x">
          <div className="mb-12 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <Heading text="Featured *projects*" className="h-section" />
            <Reveal delay={0.2}><Button href="/projects" variant="outline">See every project</Button></Reveal>
          </div>
          <ProjectCards />
        </div>
      </section>

      <OfficeSection />

      <QuoteSection />

      {/* Closing invitation */}
      <section className="section-pad bg-orange text-white">
        <div className="container-x grid items-end gap-10 lg:grid-cols-12">
          <Heading text="Come and walk the land *before you decide.*" className="h-section lg:col-span-8" />
          <Reveal delay={0.2} className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <Button href="/projects" variant="ghost">Explore Projects</Button>
          </Reveal>
        </div>
      </section>
    </>
  );
}
