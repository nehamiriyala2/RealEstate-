import { Button, Heading, ParallaxImage, Reveal } from "@/components/ui";

/** Featured project: only the name is shown, because no verified project details have been supplied yet. */
export default function FeaturedSevenHills() {
  return (
    <section aria-labelledby="seven-hills" className="relative overflow-hidden bg-paper py-14 md:py-20">
      <div className="container-x grid items-center gap-10 lg:grid-cols-12">
        <div className="relative order-2 lg:order-1 lg:col-span-5">
          <Reveal>
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-orange-deep">
              <span className="h-px w-10 bg-orange" /> Featured project
            </p>
          </Reveal>
          <Heading as="h2" text="Seven *Hills*" className="mt-4 text-[clamp(3rem,7vw,5.8rem)]" />
          <span id="seven-hills" className="sr-only">Seven Hills</span>
          <Reveal delay={0.15} className="mt-6 max-w-md space-y-3 text-stone">
            <p>
              A featured SH Infra residential project. Full project details will be published here once they are confirmed.
            </p>
          </Reveal>
          <Reveal delay={0.25} className="mt-8 flex flex-wrap items-center gap-5">
            <Button href="/projects" variant="primary">Explore Project</Button>
          </Reveal>
        </div>

        <div className="relative order-1 lg:order-2 lg:col-span-7">
          <div className="relative md:w-[94%]">
            <div className="absolute inset-0 hidden translate-x-3 translate-y-3 rounded-2xl border border-gold/70 md:block" aria-hidden="true" />
            <ParallaxImage
              src="/assets/seven-hills-apartment.jpg"
              alt="Apartment building with a cream facade, balconies and large windows (illustrative photograph)"
              sizes="(min-width:1024px) 54vw, 100vw"
              className="relative aspect-[3/2] w-full rounded-2xl"
              strength={3}
              quality={92}
              priority
            />
          </div>
          <p className="mt-6 text-xs text-stone">Illustrative photograph, not an SH Infra project site.</p>
        </div>
      </div>
    </section>
  );
}
