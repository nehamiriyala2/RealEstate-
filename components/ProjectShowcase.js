import Link from "next/link";
import { ParallaxImage, Reveal, StatusMark, Heading, Arrow } from "@/components/ui";

const Facts = ({ p, tone = "dark" }) => (
  <dl className={`flex flex-wrap gap-x-10 gap-y-3 text-sm ${tone === "light" ? "text-ivory/80" : "text-stone"}`}>
    <div>
      <dt className="sr-only">Area</dt>
      <dd><span className={`display text-3xl ${tone === "light" ? "text-ivory" : "text-forest"}`}>{p.acres}</span> acres</dd>
    </div>
    <div className="self-end">
      <dt className="sr-only">Scope</dt>
      <dd>{p.scope}</dd>
    </div>
  </dl>
);

const ViewLink = ({ p, tone = "dark" }) => (
  <Link
    href={`/projects/${p.slug}`}
    className={`group inline-flex items-center gap-3 pb-1 text-[0.95rem] font-medium ${
      tone === "light" ? "text-ivory" : "text-forest"
    }`}
  >
    <span className="link-underline pb-0.5 group-hover:[background-size:100%_1px]">View {p.name}</span>
    <span
      className={`grid h-9 w-9 place-items-center rounded-full border transition-all duration-500 group-hover:-rotate-45 group-hover:bg-gold group-hover:text-forest-deep group-hover:border-gold ${
        tone === "light" ? "border-ivory/40" : "border-forest/30"
      }`}
    >
      <Arrow className="h-4 w-4" />
    </span>
  </Link>
);

/** 1. Full-bleed, title laid over the image. */
export function ShowcaseBleed({ p }) {
  return (
    <article className="relative isolate overflow-hidden bg-forest-deep text-ivory">
      <ParallaxImage
        src={p.image}
        alt={p.imageAlt}
        sizes="100vw"
        strength={9}
        className="h-[78svh] min-h-[460px] w-full"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/85 via-forest-deep/10 to-forest-deep/30" />
      <div className="container-x absolute inset-x-0 bottom-0 pb-10 md:pb-16">
        <StatusMark status={p.status} tone="light" />
        <Heading as="h3" text={p.name} className="mt-3 text-[clamp(3.4rem,10vw,9.5rem)]" />
        <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
          <Facts p={p} tone="light" />
          <ViewLink p={p} tone="light" />
        </div>
      </div>
    </article>
  );
}

/** 2. Text on the left, image right and dropped lower. */
export function ShowcaseSplit({ p }) {
  return (
    <article className="container-x grid items-center gap-10 py-20 md:py-32 lg:grid-cols-12 lg:gap-8">
      <div className="order-2 lg:order-1 lg:col-span-5">
        <Reveal><StatusMark status={p.status} /></Reveal>
        <Heading as="h3" text={p.name} className="mt-4 text-[clamp(2.8rem,6vw,5.6rem)]" />
        <Reveal delay={0.1} className="mt-8 space-y-7">
          <Facts p={p} />
          <ViewLink p={p} />
        </Reveal>
      </div>
      <div className="order-1 lg:order-2 lg:col-span-7 lg:col-start-6 lg:translate-y-14">
        <ParallaxImage src={p.image} alt={p.imageAlt} sizes="(min-width:1024px) 58vw, 100vw" className="aspect-video w-full" strength={5} />
      </div>
    </article>
  );
}

/** 3. Image left and smaller, text right with a large offset. */
export function ShowcaseOffset({ p }) {
  return (
    <article className="bg-sand">
      <div className="container-x grid items-center gap-10 py-20 md:py-32 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ParallaxImage src={p.image} alt={p.imageAlt} sizes="(min-width:1024px) 58vw, 100vw" className="aspect-video w-full" strength={5} />
        </div>
        <div className="lg:col-span-4 lg:col-start-9 lg:-translate-y-10">
          <Reveal><StatusMark status={p.status} /></Reveal>
          <Heading as="h3" text={p.name} className="mt-4 text-[clamp(2.8rem,6vw,5.6rem)]" />
          <Reveal delay={0.1} className="mt-8 space-y-7">
            <p className="max-w-md text-stone">A completed open plot development of {p.acres} acres.</p>
            <Facts p={p} />
            <ViewLink p={p} />
          </Reveal>
        </div>
      </div>
    </article>
  );
}

/** 4. A quiet closing row, no image. */
export function ShowcaseRow({ p }) {
  return (
    <article className="container-x py-16 md:py-24">
      <Link
        href={`/projects/${p.slug}`}
        className="group grid items-center gap-4 border-y border-line py-10 md:grid-cols-12 md:py-14"
      >
        <StatusMark status={p.status} className="md:col-span-2" />
        <h3 className="display text-[clamp(2.4rem,5vw,4.6rem)] transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:translate-x-4 md:col-span-6">
          {p.name}
        </h3>
        <p className="text-stone md:col-span-3">{p.acres} acres &middot; {p.scope}</p>
        <span className="hidden justify-self-end md:col-span-1 md:block">
          <span className="grid h-12 w-12 place-items-center rounded-full border border-forest/30 transition-all duration-500 group-hover:-rotate-45 group-hover:border-gold group-hover:bg-gold">
            <Arrow className="h-5 w-5" />
          </span>
        </span>
      </Link>
    </article>
  );
}
