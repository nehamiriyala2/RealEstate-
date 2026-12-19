import { PageHero, ParallaxImage, Reveal, Counter, Button } from "@/components/ui";
import { company, photo, IMG } from "@/lib/data";

export const metadata = { title: "About us" };

const credentials = [
  { title: "Private limited company", text: `${company.name}, established ${company.founded}.` },
  { title: "DTCP-approved layouts", text: "Plots offered in DTCP-approved layouts wherever applicable, including Hill View Township." },
  { title: "Registered office", text: company.address.join(", ") + "." },
];

export default function About() {
  return (
    <>
      <PageHero
        title="Land, made within reach."
        intro="SH Infra Projects began with one belief: affordable land ownership should be possible for every common person."
        img={photo(IMG.hills, 2200)}
        alt="Green hills under morning cloud"
      />

      {/* Story */}
      <section className="bg-white py-24 md:py-36">
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-24">
          <ParallaxImage
            src={photo(IMG.aerialHomes, 1400)}
            alt="Aerial view of a planned residential community"
            className="aspect-[4/5] rounded-[1.75rem]"
          />
          <div className="flex flex-col justify-center">
            <h2 className="display text-[clamp(2.2rem,4.6vw,4rem)]">Our story</h2>
            <div className="mt-8 max-w-xl space-y-5 text-lg leading-relaxed text-stone">
              <p>
                {company.name} was established in {company.founded} to make affordable land ownership possible for
                every common person.
              </p>
              <p>
                With the trust of our customers and the support of a dedicated team, we have launched four projects
                and sold more than 500 plots, helping hundreds of families take a step towards owning their dream land.
              </p>
              <p>{company.tagline}</p>
            </div>
            <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-line pt-8">
              {[["500", "+", "Plots sold"], ["4", "", "Projects"], ["64", "", "Acres"]].map(([v, s, l]) => (
                <div key={l}>
                  <dt className="sr-only">{l}</dt>
                  <dd className="display text-5xl"><Counter to={Number(v)} suffix={s} /></dd>
                  <p className="mt-1 text-sm text-stone">{l}</p>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Chairman */}
      <section className="bg-moss py-24 text-white md:py-36">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <h2 className="display text-[clamp(2.2rem,4.6vw,4rem)]">A message from the Chairman</h2>
          <Reveal>
            <div className="max-w-2xl space-y-6 text-xl leading-relaxed text-white/85">
              <p>
                At {company.name}, we believe that owning a piece of land should not be a dream limited to the wealthy,
                but an opportunity for every common person.
              </p>
              <p>
                Our vision is to make land ownership affordable by identifying strategically located properties in
                emerging growth corridors and offering plots at budget-friendly prices.
              </p>
              <p>
                We are committed to creating opportunities for every family to own land, secure their future and grow
                with confidence through transparent practices and responsible development.
              </p>
              <p className="display text-3xl text-saffron">Every common person deserves a piece of land.</p>
            </div>
            <p className="mt-10 text-lg font-semibold">{company.chairman}</p>
            <p className="text-white/60">Chairman</p>
          </Reveal>
        </div>
      </section>

      {/* Vision and mission */}
      <section className="bg-chalk py-24 md:py-36">
        <div className="container-x grid gap-8 lg:grid-cols-2">
          <Reveal className="rounded-[1.75rem] bg-white p-9 md:p-14">
            <h2 className="display text-5xl">Our vision</h2>
            <p className="mt-5 text-2xl font-semibold">Making land ownership a reality for everyone.</p>
            <p className="mt-5 leading-relaxed text-stone">
              To become a trusted and progressive real estate brand by making land ownership affordable for every
              common person, identifying tomorrow&apos;s growth destinations today, and creating valuable investment
              opportunities for generations to come.
            </p>
            <ul className="mt-8 space-y-3 border-t border-line pt-8">
              {[
                "Affordable land opportunities for every budget",
                "Strategically selected locations with future growth potential",
                "Quality and thoughtfully planned open plot developments",
                "Building trust and long-term customer relationships",
                "Expanding our presence across emerging growth destinations",
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-saffron" />
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1} className="rounded-[1.75rem] bg-ink p-9 text-white md:p-14">
            <h2 className="display text-5xl">Our mission</h2>
            <p className="mt-5 text-2xl font-semibold">
              Quality open plot ventures at affordable prices.
            </p>
            <p className="mt-5 leading-relaxed text-white/70">
              To identify strategically located lands, develop quality open plot ventures at affordable prices, and make
              land ownership accessible to every common person.
            </p>
            <p className="mt-5 leading-relaxed text-white/70">
              Through a strong network of associates, transparent business practices and responsible development, we
              aim to create valuable opportunities for customers while building a trusted and growing real estate
              organisation.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Goals 2030 */}
      <section className="bg-white py-24 md:py-36">
        <div className="container-x">
          <h2 className="display max-w-3xl text-[clamp(2.2rem,4.6vw,4rem)]">Where we want to be by December 2030</h2>
          <div className="mt-14 grid gap-px overflow-hidden rounded-[1.75rem] bg-line md:grid-cols-2">
            <div className="bg-white p-10 md:p-14">
              <p className="display text-[clamp(4rem,9vw,7rem)] leading-none text-saffron">
                <Counter to={2000} suffix="+" />
              </p>
              <p className="mt-4 text-xl font-semibold">Associates</p>
              <p className="mt-1 text-stone">A strong marketing network across emerging destinations.</p>
            </div>
            <div className="bg-white p-10 md:p-14">
              <p className="display text-[clamp(4rem,9vw,7rem)] leading-none text-saffron">
                <Counter to={500} suffix="+" />
              </p>
              <p className="mt-4 text-xl font-semibold">Acres</p>
              <p className="mt-1 text-stone">Our target land bank.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Registrations */}
      <section className="bg-chalk py-24 md:py-32">
        <div className="container-x">
          <h2 className="display text-[clamp(2rem,4vw,3.4rem)]">Registrations and certifications</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {credentials.map((c) => (
              <Reveal key={c.title} className="rounded-3xl border border-line bg-white p-8">
                <h3 className="text-lg font-semibold">{c.title}</h3>
                <p className="mt-3 leading-relaxed text-stone">{c.text}</p>
              </Reveal>
            ))}
          </div>
          <div className="mt-14">
            <Button href="/projects" variant="dark">See our projects</Button>
          </div>
        </div>
      </section>
    </>
  );
}
