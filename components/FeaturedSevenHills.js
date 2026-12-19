import Image from "next/image";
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
              A featured SH Infra project, set against the hills, with an apartment residence. Full project details will be published here once they are confirmed.
            </p>
          </Reveal>
          <Reveal delay={0.25} className="mt-8 flex flex-wrap items-center gap-5">
            <Button href="/projects" variant="primary">Explore Project</Button>
          </Reveal>
        </div>

        <div className="relative order-1 lg:order-2 lg:col-span-7">
          <div className="absolute -right-3 -top-3 hidden h-full w-[88%] rounded-t-[999px] border border-gold/60 md:block" aria-hidden="true" />
          <ParallaxImage
            src="/assets/seven-hills.jpg"
            alt="Green hills catching the first light of the day"
            sizes="(min-width:1024px) 52vw, 100vw"
            className="relative aspect-[4/3] w-full rounded-t-[999px] md:aspect-[5/4] md:w-[88%]"
            strength={5}
            priority
          />
          <Reveal className="absolute -bottom-6 right-0 hidden w-[38%] md:block" delay={0.3} y={40}>
            <div className="relative aspect-[4/3] overflow-hidden border-[8px] border-paper bg-sand">
              <Image src="/assets/apartment.jpg" alt="Apartment building with balconies (illustrative)" fill sizes="26vw" quality={85} className="object-cover" />
            </div>
          </Reveal>
          <p className="mt-3 text-xs text-stone">Illustrative photographs, not SH Infra project sites.</p>
        </div>
      </div>
    </section>
  );
}
