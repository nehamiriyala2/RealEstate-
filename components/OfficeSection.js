import Image from "next/image";
import { Heading, Reveal, ParallaxImage } from "@/components/ui";

/** Office photographs, shown at their true 16:9 ratio. */
export default function OfficeSection({ className = "" }) {
  return (
    <section className={`bg-ivory py-14 md:py-24 ${className}`}>
      <div className="container-x grid items-start gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4 lg:pt-6">
          <Reveal>
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">
              <span className="h-px w-10 bg-gold" /> Our office
            </p>
          </Reveal>
          <Heading text="Where families *meet our team*" className="mt-4 text-[clamp(2.2rem,4vw,3.6rem)]" />
          <Reveal delay={0.15} className="mt-5 max-w-sm text-stone">
            <p>A welcoming reception and a working office where plots are planned, papers are kept in order and every visitor is attended to.</p>
          </Reveal>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
          <ParallaxImage src="/office/office-entrance.jpg" alt="Frosted glass entrance doors of the SH Infra office with the company logo" sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="aspect-video w-full" strength={3} />
          <ParallaxImage src="/office/office-lounge.jpg" alt="SH Infra visitor lounge with sofa, potted palms and glass meeting rooms" sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="aspect-video w-full" strength={3} />
          <ParallaxImage src="/office/office-team.jpg" alt="Team members working at their desks in the SH Infra office" sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="aspect-video w-full" strength={3} />
          <ParallaxImage src="/office/office-corridor.jpg" alt="Glass-partitioned work cabins along the SH Infra office corridor" sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="aspect-video w-full" strength={3} />
        </div>
      </div>
    </section>
  );
}
