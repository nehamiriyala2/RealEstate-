import Link from "next/link";
import { notFound } from "next/navigation";
import { ParallaxImage, Reveal, Heading, StatusMark, Button, Arrow } from "@/components/ui";
import { SectionHead, StatusBadge, FactsGrid, AmenitiesGrid, HighlightsGrid, PhotoGrid } from "@/components/ProjectSections";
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
    ["Number of plots", p.plots || "Shared on enquiry"],
  ];

  if (!p.premium) {
    return (
      <div className="project-natural">
        <section className="container-x pt-10 md:pt-14">
          <Link href="/projects" className="link-underline inline-flex items-center gap-2 pb-0.5 text-sm text-stone hover:text-orange-deep">
            <Arrow className="h-4 w-4 rotate-180" /> All projects
          </Link>
          <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-end">
            <Heading as="h1" text={p.name} className="text-[clamp(2.5rem,6vw,5rem)] lg:col-span-9" delay={0.1} />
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
                <dd className={`mt-0.5 ${k === "Area" ? "display text-5xl text-gold-gradient" : "text-lg"}`}>{v}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Overview, built only from confirmed facts */}
        <section className="container-x grid gap-10 py-16 md:py-16 lg:grid-cols-12">
          <Heading text="Overview" className="text-[clamp(2.5rem,6vw,5rem)] lg:col-span-4" />
          <Reveal className="max-w-2xl space-y-5 text-xl leading-[1.7] text-charcoal/85 lg:col-span-7 lg:col-start-6">
            <p>
              {p.name} is a {p.acres}-acre {p.scope.toLowerCase().replace("dtcp", "DTCP")} by {company.short}.
              {p.status === "Completed" ? " The project is completed." : " The project is currently ongoing."}
            </p>
            {p.approval && <p>The layout is a {p.approval}.</p>}
            <p className="text-base text-stone">
              Plot sizes, pricing and availability change as the project progresses. Speak to our team for the latest.
            </p>
          </Reveal>
        </section>

        {p.amenities.length > 0 && (
          <section className="bg-sand py-20 md:py-28">
            <div className="container-x grid gap-10 lg:grid-cols-12">
              <Heading text="Amenities" className="text-[clamp(2.5rem,6vw,5rem)] lg:col-span-4" />
              <ul className="lg:col-span-7 lg:col-start-6">
                {p.amenities.map((a) => (
                  <li key={a} className="border-t border-walnut/15 py-4 text-lg last:border-b">{a}</li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {p.highlights && (
          <section className="container-x grid gap-10 py-16 md:py-20 lg:grid-cols-12">
            <Heading text="Location *highlights*" className="text-[clamp(2.5rem,6vw,5rem)] lg:col-span-4" />
            <ul className="lg:col-span-7 lg:col-start-6">
              {p.highlights.map((h) => (
                <li key={h} className="border-t border-line py-3.5 text-lg last:border-b">{h}</li>
              ))}
            </ul>
          </section>
        )}

        {p.brochure && (
          <section className="container-x py-12 md:py-16">
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
              <div>
                <Heading text="Project *brochure*" className="text-[clamp(2.5rem,6vw,5rem)]" />
                <p className="mt-3 max-w-xl text-stone">Download the brochure for full details, pricing and the location map.</p>
              </div>
              <Button href={p.brochure} variant="primary" download={p.brochure.split("/").pop()}>
                Download brochure
              </Button>
            </div>
          </section>
        )}

        {/* Staggered photographs from the gallery */}
        <section className="container-x py-16 md:py-28">
          <div className="mb-10 flex items-end justify-between gap-6">
            <Heading text={p.illustrative ? "The *land* and surroundings" : "Site *photographs*"} className="text-[clamp(2.5rem,6vw,5rem)]" />
            {!p.illustrative && <Link href="/gallery" className="link-underline hidden pb-0.5 text-orange-deep md:block">Open the full gallery</Link>}
          </div>
          <div className="grid gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
            {p.photos.map((src, k) => (
              <ParallaxImage
                key={src}
                src={src}
                alt={`${p.name} site photograph ${k + 1}`}
                sizes="(min-width:1024px) 32vw, (min-width:640px) 48vw, 100vw"
                className="aspect-[4/3] w-full rounded-2xl"
                strength={3}
              />
            ))}
          </div>
        </section>

        {/* Enquiry */}
        <section className="dark-band bg-ink py-16 text-white md:py-20">
          <div className="container-x grid items-end gap-10 lg:grid-cols-12">
            <Heading text={`Interested in *${p.name}?*`} className="text-[clamp(2.5rem,6vw,5rem)] lg:col-span-8" />
            <Reveal className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              <Button href="/projects" variant="primary">See every project</Button>
            </Reveal>
          </div>
        </section>

        <Link href={`/projects/${next.slug}`} className="group block bg-ivory py-16 md:py-24">
          <div className="container-x flex items-center justify-between gap-6">
            <div>
              <p className="text-sm text-stone">Next project</p>
              <p className="display mt-2 text-[clamp(2.5rem,6vw,5rem)] transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:translate-x-4 group-hover:italic">
                {next.name}
              </p>
            </div>
            <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full border border-walnut/25 transition-all duration-500 group-hover:-rotate-45 group-hover:border-gold group-hover:bg-gold">
              <Arrow className="h-6 w-6" />
            </span>
          </div>
        </Link>
      </div>
    );
  }

  return (
    <div className="project-natural">
      {/* Header + hero */}
      <section className="container-x pt-10 md:pt-14">
        <Link href="/projects" className="link-underline inline-flex items-center gap-2 pb-0.5 text-sm text-stone hover:text-orange-deep">
          <Arrow className="h-4 w-4 rotate-180" /> All projects
        </Link>
        <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-end">
          <Heading as="h1" text={p.name} className="text-[clamp(2.5rem,6vw,5rem)] lg:col-span-9" delay={0.1} />
          <Reveal delay={0.5} className="lg:col-span-3 lg:pb-4 lg:text-right">
            <StatusBadge status={p.status} />
          </Reveal>
        </div>
        <div className="mt-10 rounded-[20px] border border-gold/60 bg-paper p-2 shadow-[0_18px_50px_-20px_rgba(11,61,46,0.35)] md:p-2.5">
          <ParallaxImage
            src={p.image}
            alt={p.imageAlt}
            priority
            sizes="(min-width:1280px) 1180px, 100vw"
            className="aspect-[16/9] w-full rounded-[14px] md:aspect-[2/1]"
            strength={3}
          />
        </div>
      </section>

      {/* Facts */}
      <section className="container-x py-12 md:py-16">
        <FactsGrid facts={facts} />
      </section>

      {/* Overview, built only from confirmed facts */}
      <section className="bg-paper py-16 md:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <SectionHead label="About the project" title="Overview" className="lg:col-span-4" />
          <Reveal className="max-w-2xl space-y-5 text-xl leading-[1.7] text-charcoal lg:col-span-7 lg:col-start-6">
            <p>
              {p.name} is a {p.acres}-acre {p.scope.toLowerCase().replace("dtcp", "DTCP")} by {company.short}.
              {p.status === "Completed" ? " The project is completed." : " The project is currently ongoing."}
            </p>
            {p.approval && <p>The layout is a {p.approval}.</p>}
            <p className="text-base text-stone">
              Plot sizes, pricing and availability change as the project progresses. Speak to our team for the latest.
            </p>
          </Reveal>
        </div>
      </section>

      {p.amenities.length > 0 && (
        <section className="bg-sand py-16 md:py-24">
          <div className="container-x">
            <SectionHead label="Amenities" title="Amenities" className="mb-10" />
            <AmenitiesGrid items={p.amenities} />
          </div>
        </section>
      )}

      {p.highlights && (
        <section className="py-16 md:py-24">
          <div className="container-x">
            <SectionHead label="Location" title="Location *highlights*" className="mb-10" />
            <HighlightsGrid items={p.highlights} />
          </div>
        </section>
      )}

      {(p.brochure || p.layout) && (
        <section className="bg-sand py-14 md:py-20">
          <div className="container-x flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHead
              label={p.brochure ? "Downloads" : "Layout"}
              title={p.brochure && p.layout ? "Brochure & *layout*" : p.brochure ? "Project *brochure*" : "Project *layout*"}
              text={p.layout ? "Download the approved layout plan with plot numbers, sizes and roads." : "Download the brochure for full details, pricing and the location map."}
            />
            <div className="flex flex-wrap gap-3">
              {p.brochure && (
                <Button href={p.brochure} variant="primary" download={p.brochure.split("/").pop()}>
                  Download brochure
                </Button>
              )}
              {p.layout && (
                <Button href={p.layout} variant={p.brochure ? "outline" : "primary"} download={p.layout.split("/").pop()}>
                  Download layout
                </Button>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Photographs */}
      <section className="py-16 md:py-24">
        <div className="container-x">
          <div className="mb-10 flex items-end justify-between gap-6">
            <SectionHead label="Gallery" title={p.illustrative ? "The *land* and surroundings" : "Site *photographs*"} />
            {!p.illustrative && <Link href="/gallery" className="link-underline hidden pb-0.5 text-orange-deep md:block">Open the full gallery</Link>}
          </div>
          <PhotoGrid photos={p.photos} name={p.name} />
        </div>
      </section>

      {/* Enquiry */}
      <section className="dark-band bg-ink py-16 text-white md:py-20">
        <div className="container-x grid items-end gap-10 lg:grid-cols-12">
          <Heading text={`Interested in *${p.name}?*`} className="text-[clamp(2.5rem,6vw,5rem)] lg:col-span-8" />
          <Reveal className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <Button href="/projects" variant="primary">See every project</Button>
          </Reveal>
        </div>
      </section>

      {/* Next project */}
      <section className="bg-sand py-14 md:py-20">
        <div className="container-x">
          <Link
            href={`/projects/${next.slug}`}
            className="group flex items-center justify-between gap-6 rounded-2xl border border-gold/40 bg-paper p-6 shadow-[0_10px_30px_rgba(11,61,46,0.08)] transition duration-500 hover:-translate-y-1 hover:border-gold hover:shadow-[0_22px_44px_-20px_rgba(11,61,46,0.35)] md:p-10"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">Next project</p>
              <p className="display mt-2 text-[clamp(2rem,5vw,4rem)] text-ink">{next.name}</p>
            </div>
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-gold/60 text-ink transition-all duration-500 group-hover:translate-x-1 group-hover:border-gold group-hover:text-ink md:h-16 md:w-16 group-hover:[background:var(--gold-gradient)]">
              <Arrow className="h-6 w-6" />
            </span>
          </Link>
        </div>
      </section>
    </div>
  );
}
