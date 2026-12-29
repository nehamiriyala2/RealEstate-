import SafeImage from "@/components/SafeImage";
import { images } from "@/lib/images";
import HomeHero from "@/components/HomeHero";
import PlotMap from "@/components/PlotMap";
import FeaturedHeavenHills from "@/components/FeaturedHeavenHills";
import CorridorSection from "@/components/CorridorSection";
import NewsClippings from "@/components/NewsClippings";
import OfficeSection from "@/components/OfficeSection";
import ServicesShowcase from "@/components/ServicesShowcase";
import ProjectCards from "@/components/ProjectCards";
import QuoteSection from "@/components/QuoteSection";
import { Button, CountUp, Heading, Reveal, SlideIn } from "@/components/ui";
import { stats, company } from "@/lib/data";

export default function Home() {
  return (
    <>
      <HomeHero />

      <CorridorSection />

      <NewsClippings />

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
                <dd className="display text-[clamp(3rem,7vw,6.5rem)] font-light leading-none text-gold-gradient">
                  <CountUp to={s.value} suffix={s.suffix} />
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      <FeaturedHeavenHills />

      {/* About: portrait photograph sliding in from the left, with a floating stat card */}
      <section className="section-pad overflow-x-clip bg-ivory">
        <div className="container-x grid items-center gap-16 lg:grid-cols-12 lg:gap-24">
          <div className="relative order-1 lg:order-2 lg:col-span-6 lg:col-start-7">
            <SlideIn from="right" className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-sand lg:min-h-[70vh]">
              <SafeImage
                src={images.aboutFamily}
                alt="Wide layout road with kerbs, young plantation and street lights between open plots"
                fill
                quality={90}
                sizes="(min-width:1280px) 600px, (min-width:1024px) 46vw, 100vw"
                className="object-cover"
              />
            </SlideIn>
            <Reveal className="absolute -bottom-6 left-4 md:-left-6" delay={0.5} y={30}>
              <div className="rounded-2xl border border-line bg-paper px-7 py-5 shadow-[0_30px_60px_-30px_rgba(11,61,46,0.45)]">
                <p className="display text-5xl text-gold-gradient">500+</p>
                <p className="text-sm text-stone">plots sold</p>
              </div>
            </Reveal>
          </div>
          <div className="order-2 lg:order-1 lg:col-span-5 lg:col-start-1">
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

      {/* Vision and 2030 goals */}
      <section className="dark-band section-pad bg-ink text-ivory">
        <div className="container-x">
          <Reveal>
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-gold-light">
              <span className="h-px w-10 bg-gold" /> Our vision
            </p>
          </Reveal>
          <Heading text="Making Land Ownership *a Reality for Everyone.*" className="h-section mt-4 max-w-5xl" />
          <p className="mt-10 text-lg text-ivory/85">Where we want to be by December 2030</p>
          <div className="mt-6 grid gap-px bg-gold/30 md:grid-cols-2">
            {[
              [500, "Associates", "A strong marketing network across emerging destinations."],
              [500, "Acres", "Our target land bank."],
            ].map(([n, l, d]) => (
              <Reveal key={l} className="bg-ink py-10 md:px-10 md:py-14 md:first:pl-0">
                <p className="display text-[clamp(3rem,7vw,6.5rem)] font-light leading-none text-gold-gradient">
                  <CountUp to={n} suffix="+" />
                </p>
                <p className="mt-5 text-xl font-medium">{l}</p>
                <p className="text-ivory/85">{d}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-12">
            <p className="display text-[clamp(1.8rem,3.4vw,3rem)] text-ivory">Building a Stronger Future Together.</p>
          </Reveal>
        </div>
      </section>

      {/* Closing invitation */}
      <section className="gold-band section-pad bg-[linear-gradient(135deg,#f6d365_0%,#e0a826_50%,#d4a017_100%)] text-ink">
        <div className="container-x grid items-end gap-10 lg:grid-cols-12">
          <Heading text="Come and walk the land *before you decide.*" className="h-section lg:col-span-8" />
          <Reveal delay={0.2} className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <Button href="/projects" variant="dark">Explore Projects</Button>
          </Reveal>
        </div>
      </section>
    </>
  );
}
