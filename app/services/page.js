import { PageIntro, ParallaxImage, Reveal, Heading, Button } from "@/components/ui";
import { services } from "@/lib/data";

export const metadata = { title: "Services" };

export default function Services() {
  return (
    <>
      <PageIntro
        title="What we *offer*"
        intro="Four ways we help families own land, from a first plot to a DTCP-approved layout."
      />

      <section className="py-20 md:py-20">
        <div className="space-y-24 md:space-y-44">
          {services.map((s, i) => {
            const even = i % 2 === 0;
            return (
              <article key={s.title} className="container-x grid items-center gap-10 lg:grid-cols-12">
                <div className={`lg:col-span-7 ${even ? "" : "lg:order-2 lg:col-start-6"}`}>
                  <ParallaxImage
                    src={s.src}
                    alt={s.alt}
                    sizes="(min-width:1024px) 58vw, 100vw"
                    className="aspect-video w-full"
                    strength={5}
                  />
                </div>
                <div className={`lg:col-span-4 ${even ? "lg:col-start-9" : "lg:order-1 lg:col-start-1"}`}>
                  <Heading as="h2" text={s.title} className="text-[clamp(2.3rem,4.4vw,4.4rem)]" />
                  <Reveal delay={0.15}>
                    <p className="mt-6 max-w-md text-lg text-stone">{s.text}</p>
                    <div className="mt-8"><Button href="/projects" variant="outline">See projects</Button></div>
                  </Reveal>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
