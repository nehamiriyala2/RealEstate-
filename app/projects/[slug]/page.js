import Link from "next/link";
import { notFound } from "next/navigation";
import { ParallaxImage, Reveal, Heading, StatusMark, Button, Arrow } from "@/components/ui";
import { projects, company } from "@/lib/data";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return p ? { title: p.name, description: `${p.name}: ${p.acres} acres, ${p.scope.toLowerCase()}, by ${company.short}.` } : {};
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const i = projects.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];

  const facts = [
    ["Area", `${p.acres} acres`],
    ["Scope", p.scope],
    ["Client", p.client],
    ["Approval", p.approval || "Approval details shared on enquiry"],
    ["Location", p.location || "Shared on enquiry"],
    [p.illustrative ? "Number of units" : "Number of plots", p.plots || "Shared on enquiry"],
  ];

  return (
    <>
      <section className="container-x pt-10 md:pt-14">
        <Link href="/projects" className="link-underline inline-flex items-center gap-2 pb-0.5 text-sm text-stone hover:text-orange-deep">
          <Arrow className="h-4 w-4 rotate-180" /> All projects
        </Link>
        <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-end">
          <Heading as="h1" text={p.name} className="text-[clamp(2.3rem,4.4vw,4.4rem)] lg:col-span-9" delay={0.1} />
          <Reveal delay={0.5} className="lg:col-span-3 lg:pb-4 lg:text-right">
            <StatusMark status={p.status} />
          </Reveal>
        </div>
      </section>

      {/* Image and facts */}
      <section className="container-x grid gap-12 py-12 md:py-20 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <ParallaxImage
            src={p.image}
            alt={p.imageAlt}
            priority
            sizes="(min-width:1024px) 66vw, 100vw"
            className="aspect-video w-full"
            strength={4}
          />
        </div>
        <dl className="lg:col-span-4">
          {facts.map(([k, v]) => (
            <div key={k} className="border-t border-line py-4 last:border-b">
              <dt className="text-sm text-stone">{k}</dt>
              <dd className={`mt-0.5 ${k === "Area" ? "display text-5xl text-orange-deep" : "text-lg"}`}>{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Overview, built only from confirmed facts */}
      <section className="container-x grid gap-10 py-16 md:py-16 lg:grid-cols-12">
        <Heading text="Overview" className="text-[clamp(2.3rem,4.4vw,4.4rem)] lg:col-span-4" />
        <Reveal className="max-w-2xl space-y-5 text-xl leading-[1.7] text-charcoal/85 lg:col-span-7 lg:col-start-6">
          <p>
            {p.name} is a {p.acres}-acre {p.scope.toLowerCase().replace("dtcp", "DTCP")} by {company.short}.
            {p.status === "Completed" ? " The project is completed." : " The project is currently ongoing."}
          </p>
          {p.approval && <p>The layout is a {p.approval}.</p>}
          <p className="text-base text-stone">
            {p.illustrative ? "Unit details, pricing and availability" : "Plot sizes, pricing and availability"} change as the project progresses. Speak to our team for the latest.
          </p>
        </Reveal>
      </section>

      {p.amenities.length > 0 && (
        <section className="bg-sand py-20 md:py-28">
          <div className="container-x grid gap-10 lg:grid-cols-12">
            <Heading text="Amenities" className="text-[clamp(2.3rem,4.4vw,4.4rem)] lg:col-span-4" />
            <ul className="lg:col-span-7 lg:col-start-6">
              {p.amenities.map((a) => (
                <li key={a} className="border-t border-walnut/15 py-4 text-lg last:border-b">{a}</li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Staggered photographs from the gallery */}
      <section className="container-x py-16 md:py-28">
        <div className="mb-10 flex items-end justify-between gap-6">
          <Heading text={p.illustrative ? "Architecture *and interiors*" : "Site *photographs*"} className="text-[clamp(2.3rem,4.4vw,4.4rem)]" />
          {!p.illustrative && <Link href="/gallery" className="link-underline hidden pb-0.5 text-orange-deep md:block">Open the full gallery</Link>}
        </div>
        <div className="grid items-start gap-5 md:grid-cols-12">
          {p.photos.map((src, k) => (
            <div
              key={src}
              className={[
                "md:col-span-6 md:col-start-1",
                "md:col-span-5 md:col-start-8 md:mt-24",
                "md:col-span-6 md:col-start-3 md:-mt-6",
              ][k]}
            >
              <ParallaxImage
                src={src}
                alt={`${p.name} site photograph ${k + 1}`}
                sizes="(min-width:768px) 48vw, 100vw"
                className={src.includes("site-17") ? "aspect-[9/16] w-full max-w-[320px]" : "aspect-video w-full"}
                strength={3}
              />
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm text-stone">
          {p.illustrative ? "Illustrative architectural photography, not final project renders." : "Photographs from the SH Infra site gallery."}
        </p>
      </section>

      {/* Enquiry */}
      <section className="bg-orange py-16 text-white md:py-20">
        <div className="container-x grid items-end gap-10 lg:grid-cols-12">
          <Heading text={`Interested in *${p.name}?*`} className="text-[clamp(2.3rem,4.4vw,4.4rem)] lg:col-span-8" />
          <Reveal className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <Button href="#contact" variant="dark">Make an enquiry</Button>
          </Reveal>
        </div>
      </section>

      <Link href={`/projects/${next.slug}`} className="group block bg-ivory py-16 md:py-24">
        <div className="container-x flex items-center justify-between gap-6">
          <div>
            <p className="text-sm text-stone">Next project</p>
            <p className="display mt-2 text-[clamp(2.3rem,4.4vw,4.4rem)] transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:translate-x-4 group-hover:italic">
              {next.name}
            </p>
          </div>
          <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full border border-walnut/25 transition-all duration-500 group-hover:-rotate-45 group-hover:border-gold group-hover:bg-gold">
            <Arrow className="h-6 w-6" />
          </span>
        </div>
      </Link>
    </>
  );
}
