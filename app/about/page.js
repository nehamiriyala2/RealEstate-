import Image from "next/image";
import { PageIntro, ParallaxImage, Reveal, Heading, Counter, Button } from "@/components/ui";
import { company } from "@/lib/data";

export const metadata = { title: "About" };

const vision = [
  "Affordable land opportunities for every budget",
  "Strategically selected locations with future growth potential",
  "Quality and thoughtfully planned open plot developments",
  "Building trust and long-term customer relationships",
  "Expanding our presence across emerging growth destinations",
];

const registrations = [
  ["Company", `${company.name}, a private limited company`],
  ["Established", company.founded],
  ["Registered office", company.address.join(", ")],
  ["Layout approval", "DTCP-approved layouts wherever applicable, including Hill View Township"],
];

export default function About() {
  return (
    <>
      <PageIntro
        title="Land, made *within reach.*"
        intro="SH Infra Projects began with one belief: affordable land ownership should be possible for every common person."
      />

      {/* Story: sticky photograph beside flowing text */}
      <section className="container-x grid gap-14 py-20 md:py-20 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <ParallaxImage
              src="/office/office-team.jpg"
              alt="Team members working at their desks in the SH Infra office"
              sizes="(min-width:1024px) 40vw, 100vw"
              className="aspect-video w-full"
              strength={3}
            />
            <p className="mt-3 text-sm text-stone">Inside the SH Infra office.</p>
          </div>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <Heading text="Our *story*" className="text-[clamp(2.5rem,6vw,5rem)]" />
          <div className="mt-10 space-y-6 text-xl leading-[1.7] text-charcoal/85">
            <Reveal>
              <p>
                {company.name} was established in {company.founded} to make affordable land ownership possible for every
                common person.
              </p>
            </Reveal>
            <Reveal>
              <p>
                With the trust of our customers and the support of a dedicated team, we have launched four projects and
                sold more than 500 plots, helping hundreds of families take a step towards owning their dream land.
              </p>
            </Reveal>
            <Reveal><p className="display text-3xl text-gold-gradient">{company.tagline}</p></Reveal>
          </div>
          <dl className="mt-14 grid grid-cols-3 border-t border-line">
            {[["500", "+", "Plots sold"], ["4", "", "Projects"], ["64", "", "Acres"]].map(([v, s, l], i) => (
              <div key={l} className={`flex flex-col py-8 ${i ? "border-l border-line pl-6" : ""}`}>
                <dt className="order-2 text-sm text-stone">{l}</dt>
                <dd className="display text-[clamp(2.5rem,6vw,5rem)] text-gold-gradient"><Counter to={Number(v)} suffix={s} /></dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Chairman: dark editorial spread */}
      <section className="bg-sand text-charcoal">
        <div className="container-x grid gap-14 py-16 md:py-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Heading text="A message from *the Chairman*" className="text-[clamp(2.5rem,6vw,5rem)]" />
            <div className="mt-10 border-l border-orange pl-6">
              <p className="display text-3xl">{company.chairman}</p>
              <p className="text-charcoal/65">Chairman</p>
            </div>
          </div>
          <Reveal className="max-w-2xl space-y-6 text-xl leading-[1.7] text-charcoal/85 lg:col-span-6 lg:col-start-7">
            <p>
              At {company.name}, we believe that owning a piece of land should not be a dream limited to the wealthy, but
              an opportunity for every common person.
            </p>
            <p>
              Our vision is to make land ownership affordable by identifying strategically located properties in emerging
              growth corridors and offering plots at budget-friendly prices.
            </p>
            <p>
              We are committed to creating opportunities for every family to own land, secure their future and grow with
              confidence through transparent practices and responsible development.
            </p>
            <p className="display text-4xl text-gold-gradient md:text-5xl">Every common person deserves a piece of land.</p>
          </Reveal>
        </div>
      </section>

      {/* Vision and mission: typographic spreads, no boxes */}
      <section className="bg-paper py-16 md:py-28">
        <div className="container-x space-y-28 md:space-y-44">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Heading text="Our *vision*" className="text-[clamp(2.5rem,6vw,5rem)]" />
              <Reveal delay={0.1}>
                <p className="display mt-8 max-w-xl text-[clamp(1.8rem,3vw,2.6rem)] leading-[1.15] text-gold-gradient">
                  Making land ownership a reality for everyone.
                </p>
                <p className="mt-6 max-w-lg text-stone">
                  To become a trusted and progressive real estate brand by making land ownership affordable for every
                  common person, identifying tomorrow&apos;s growth destinations today, and creating valuable investment
                  opportunities for generations to come.
                </p>
              </Reveal>
            </div>
            <ul className="self-end lg:col-span-5 lg:col-start-8">
              {vision.map((t) => (
                <li key={t} className="border-t border-line py-5 text-lg last:border-b">
                  <Reveal>{t}</Reveal>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-x-10 gap-y-8 lg:grid-cols-12 lg:items-center lg:gap-x-16">
            <div className="lg:col-span-5 lg:col-start-1 lg:row-span-2 lg:row-start-1">
              <ParallaxImage
                src="/assets/landscape-field.jpg"
                alt="Open green land under a clear sky (illustrative)"
                sizes="(min-width:1280px) 480px, (min-width:1024px) 40vw, 100vw"
                className="aspect-[4/3] w-full rounded-2xl lg:aspect-[4/5]"
                strength={5}
              />
            </div>
            <div className="lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:self-end">
              <Heading text="Our *mission*" className="text-[clamp(2.5rem,6vw,5rem)]" />
            </div>
            <Reveal className="space-y-5 text-lg leading-[1.7] text-stone lg:col-span-6 lg:col-start-7 lg:row-start-2 lg:self-start">
              <p className="display text-[clamp(1.8rem,3vw,2.6rem)] leading-[1.15] text-gold-gradient">
                Quality open plot ventures at affordable prices.
              </p>
              <p>
                To identify strategically located lands, develop quality open plot ventures at affordable prices, and make
                land ownership accessible to every common person.
              </p>
              <p>
                Through a strong network of associates, transparent business practices and responsible development, we aim
                to create valuable opportunities for customers while building a trusted and growing real estate
                organisation.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Goals 2030 */}
      <section className="bg-sand py-16 md:py-24">
        <div className="container-x">
          <Heading text="Where we want to be by *December 2030*" className="max-w-4xl text-[clamp(2.5rem,6vw,5rem)]" />
          <div className="mt-10 grid gap-px bg-walnut/15 md:grid-cols-2">
            {[
              [500, "Associates", "A strong marketing network across emerging destinations."],
              [500, "Acres", "Our target land bank."],
            ].map(([n, l, d]) => (
              <Reveal key={l} className="bg-sand py-10 md:px-10 md:py-14 md:first:pl-0">
                <p className="display text-[clamp(2.5rem,6vw,5rem)] font-light leading-none text-gold-gradient">
                  <Counter to={n} suffix="+" />
                </p>
                <p className="mt-5 text-xl font-medium">{l}</p>
                <p className="text-stone">{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Registrations */}
      <section className="bg-ivory py-16 md:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <Heading text="Registrations *and certifications*" className="text-[clamp(2.5rem,6vw,5rem)] lg:col-span-5" />
          <dl className="lg:col-span-6 lg:col-start-7">
            {registrations.map(([k, v]) => (
              <div key={k} className="grid gap-1 border-t border-line py-6 last:border-b md:grid-cols-3 md:gap-6">
                <dt className="text-stone">{k}</dt>
                <dd className="md:col-span-2">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="container-x mt-16">
          <Button href="/projects" variant="dark">See our projects</Button>
        </div>
      </section>
    </>
  );
}
