import { PageHero, ParallaxImage, Reveal, Button } from "@/components/ui";
import { services, photo, IMG } from "@/lib/data";

export const metadata = { title: "Services" };

export default function Services() {
  return (
    <>
      <PageHero
        title="What we offer"
        intro="Four ways we help families own land, from a first plot to a DTCP-approved layout."
        img={photo(IMG.aerialLayout, 2200)}
        alt="Aerial view of a planned plot layout"
      />

      <section className="bg-white py-20 md:py-32">
        <div className="container-x space-y-24 md:space-y-40">
          {services.map((s, i) => (
            <div key={s.title} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-24">
              <ParallaxImage
                src={photo(s.img, 1400)}
                alt={s.title}
                className={`aspect-[5/4] rounded-[1.75rem] ${i % 2 ? "lg:order-2" : ""}`}
              />
              <Reveal>
                <h2 className="display text-[clamp(2.2rem,4.4vw,3.8rem)]">{s.title}</h2>
                <p className="mt-6 max-w-lg text-lg leading-relaxed text-stone">{s.text}</p>
                <div className="mt-8">
                  <Button href="/projects" variant="outline">See projects</Button>
                </div>
              </Reveal>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-moss py-24 text-white md:py-32">
        <div className="container-x flex flex-col items-start justify-between gap-10 md:flex-row md:items-center">
          <h2 className="display max-w-2xl text-[clamp(2rem,4.4vw,3.6rem)]">
            Ready to see a layout in person?
          </h2>
          <Button href="#contact" variant="primary">Visit our office</Button>
        </div>
      </section>
    </>
  );
}
