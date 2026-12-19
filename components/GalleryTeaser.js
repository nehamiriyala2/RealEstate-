import Image from "next/image";
import { Button, Heading, Reveal } from "@/components/ui";

const picks = [
  { src: "/gallery/site-14.jpg", alt: "Long layout road lined with kerbs and young trees", span: "md:col-span-7", ratio: "aspect-video" },
  { src: "/gallery/site-17.jpg", alt: "Solar street light along the layout road", span: "md:col-span-3 md:mt-16", ratio: "aspect-[9/16]" },
  { src: "/gallery/site-21.jpg", alt: "Open plots with newly planted saplings", span: "md:col-span-5", ratio: "aspect-video" },
  { src: "/gallery/site-11.jpg", alt: "Steel frame structure with water tank in the foreground", span: "md:col-span-4 md:mt-10", ratio: "aspect-video" },
  { src: "/gallery/site-22.jpg", alt: "Plots bounded by concrete kerbs with plantation", span: "md:col-span-3", ratio: "aspect-video" },
];

export default function GalleryTeaser() {
  return (
    <section className="bg-paper py-14 md:py-24">
      <div className="container-x">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Heading text="Seen *on site*" className="text-[clamp(2.4rem,4.4vw,4rem)]" />
          <Reveal delay={0.15}><Button href="/gallery" variant="outline">View all gallery</Button></Reveal>
        </div>
        <div className="grid items-start gap-5 md:grid-cols-12">
          {picks.map((p, i) => (
            <Reveal key={p.src} delay={(i % 3) * 0.08} className={`${p.span} ${p.ratio === "aspect-[9/16]" ? "max-w-[300px] md:max-w-none" : ""}`}>
              <div className="group">
                <span className={`relative block overflow-hidden bg-sand ${p.ratio}`}>
                  <Image src={p.src} alt={p.alt} fill sizes="(min-width:768px) 50vw, 100vw" quality={85} className="object-cover transition-transform duration-[1400ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.05]" />
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
