import Image from "next/image";
import HomeHero from "@/components/HomeHero";
import PlotMap from "@/components/PlotMap";
import FeaturedSevenHills from "@/components/FeaturedSevenHills";
import OfficeSection from "@/components/OfficeSection";
import GalleryTeaser from "@/components/GalleryTeaser";
import ServicesIndex from "@/components/ServicesIndex";
import { ShowcaseBleed, ShowcaseSplit, ShowcaseOffset, ShowcaseRow } from "@/components/ProjectShowcase";
import { Button, Counter, Heading, Reveal, ParallaxImage, ScrollWords } from "@/components/ui";
import { stats, projects, company } from "@/lib/data";

export default function Home() {
  return (
    <>
      <HomeHero />
      <FeaturedSevenHills />

      {/* Numbers: editorial row, hairline dividers, no cards */}
      <section id="numbers" className="scroll-mt-24 bg-ivory py-16 md:py-24">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Heading text="SH Infra *in numbers*" className="text-[clamp(2.3rem,4.4vw,4.4rem)]" />
            <Reveal delay={0.2}>
              <p className="mt-6 max-w-xs text-stone">Established {company.founded}, and growing with every family that chooses land.</p>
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
                <dd className="display text-[clamp(2.3rem,4.4vw,4.4rem)] font-light text-orange-deep">
                  <Counter to={s.value} suffix={s.suffix} />
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {/* About: asymmetric, two overlapping photographs */}
      <section className="bg-paper py-16 md:py-28">
        <div className="container-x grid items-center gap-16 lg:grid-cols-12">
          <div className="relative lg:col-span-6">
            <ParallaxImage
              src="/assets/residence-exterior.jpg"
              alt="Modern residence with timber cladding and landscaped lawn (illustrative)"
              sizes="(min-width:1024px) 34vw, 70vw"
              className="aspect-[3/4] w-[78%]"
              strength={4}
            />
            <Reveal className="absolute -bottom-10 right-0 w-[52%] md:-bottom-16" delay={0.2} y={50}>
              <div className="relative aspect-video overflow-hidden border-[10px] border-paper bg-sand md:border-[14px]">
                <Image
                  src="/assets/interior-living.jpg"
                  alt="Bright contemporary living room (illustrative)"
                  fill
                  sizes="(min-width:1024px) 22vw, 40vw"
                  quality={90}
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <Heading text="Land should be *within reach* of ordinary families." className="text-[clamp(2.3rem,4.4vw,4.4rem)]" />
            <Reveal delay={0.15} className="mt-8 max-w-md space-y-5 text-stone">
              <p>
                {company.name} was founded on a simple belief: owning land should not be a dream limited to the wealthy.
              </p>
              <p>
                We look for land in emerging growth corridors, lay it out into clear plots, and price it for the families
                who need it most.
              </p>
            </Reveal>
            <Reveal delay={0.25} className="mt-10"><Button href="/about" variant="dark">Read our story</Button></Reveal>
          </div>
        </div>
      </section>

      <OfficeSection />

      {/* Services */}
      <section className="bg-ivory py-16 md:py-28">
        <div className="container-x">
          <div className="mb-10 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <Heading text="Land for every budget, *in places worth growing into.*" className="max-w-3xl text-[clamp(2.3rem,4.4vw,4.4rem)]" />
            <Reveal delay={0.2}><Button href="/services" variant="outline">All services</Button></Reveal>
          </div>
          <ServicesIndex />
        </div>
      </section>

      {/* Projects: each one composed differently */}
      <section className="bg-ivory">
        <div className="container-x pb-14 pt-8 md:pb-20">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <Heading text="Featured *projects*" className="text-[clamp(2.3rem,4.4vw,4.4rem)]" />
            <Reveal delay={0.2}><Button href="/projects" variant="outline">See every project</Button></Reveal>
          </div>
        </div>
        <ShowcaseBleed p={projects[0]} />
        <ShowcaseSplit p={projects[1]} />
        <ShowcaseOffset p={projects[2]} />
        <ShowcaseRow p={projects[3]} />
      </section>

      {/* Full-width landscape band */}
      <section className="relative isolate overflow-hidden bg-ink text-ivory">
        <ParallaxImage src="/assets/residence-dusk.jpg" alt="Contemporary home glowing at dusk (illustrative)" sizes="100vw" strength={8} className="h-[46svh] min-h-[320px] w-full" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-ink/10" />
        <div className="container-x absolute inset-x-0 bottom-0 pb-8 md:pb-12">
          <Heading as="p" text="Land that grows *with your family.*" className="text-[clamp(2rem,4vw,3.6rem)]" />
          <p className="mt-2 text-xs text-ivory/70">Illustrative landscape photograph.</p>
        </div>
      </section>

      <GalleryTeaser />

      <PlotMap />

      {/* Chairman */}
      <section className="bg-sand py-16 md:py-28">
        <div className="container-x grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span aria-hidden="true" className="display block h-16 text-[8rem] leading-[0.9] text-gold md:h-24 md:text-[11rem]">&ldquo;</span>
            <Heading
              as="h2"
              text="Owning a piece of land should not be a dream limited to the wealthy. It should be *an opportunity for every common person.*"
              className="mt-2 text-[clamp(2rem,3.9vw,3.7rem)] !leading-[1.08]"
            />
            <Reveal delay={0.2} className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
              <div>
                <p className="display text-2xl text-orange-deep">{company.chairman}</p>
                <p className="text-sm text-stone">Chairman, {company.name}</p>
              </div>
              <Button href="/about" variant="dark">Meet the company</Button>
            </Reveal>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <ParallaxImage
              src="/assets/residence-lawn.jpg"
              alt="Elegant family home set in a landscaped garden (illustrative)"
              sizes="(min-width:1024px) 32vw, 100vw"
              className="aspect-[4/5] w-full"
              strength={5}
            />
          </div>
        </div>
      </section>

      {/* Closing invitation */}
      <section className="bg-orange py-16 text-white md:py-24">
        <div className="container-x grid items-end gap-10 lg:grid-cols-12">
          <Heading text="Come and walk the land *before you decide.*" className="text-[clamp(2.3rem,4.4vw,4.4rem)] lg:col-span-8" />
          <Reveal delay={0.2} className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <Button href="#contact" variant="dark">Contact us</Button>
            <Button href="/projects" variant="ghost">Explore Projects</Button>
          </Reveal>
        </div>
      </section>
    </>
  );
}
