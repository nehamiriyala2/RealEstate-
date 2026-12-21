import { Button, ParallaxImage, ScrollWords, Reveal } from "@/components/ui";
import { company } from "@/lib/data";
import { images } from "@/lib/images";

/** Full-bleed parallax photograph with the chairman's quote lighting up word by word as you scroll. */
export default function QuoteSection() {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-ivory">
      <div className="absolute inset-0 -z-10">
        <ParallaxImage
          src={images.quote}
          alt="Wide open green land under a clear sky (illustrative photograph)"
          sizes="100vw"
          strength={5}
          quality={90}
          className="h-full w-full"
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-ink/60" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
      <div className="container-x section-pad">
        <span aria-hidden="true" className="display block h-16 text-[8rem] leading-[0.9] text-gold md:h-24 md:text-[11rem]">&ldquo;</span>
        <ScrollWords
          text="Owning a piece of land should not be a dream limited to the wealthy. It should be an opportunity for every common person."
          className="display max-w-5xl text-[clamp(2rem,4.6vw,4.4rem)] font-medium leading-[1.1] text-white [text-shadow:0_2px_18px_rgba(0,0,0,0.45)]"
        />
        <Reveal className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-5">
          <div>
            <p className="display text-[clamp(2.2rem,4vw,3.4rem)] font-semibold leading-none text-[#F5D78E] [text-shadow:0_2px_14px_rgba(0,0,0,0.6)]">{company.chairman}</p>
            <p className="mt-2 text-base font-medium text-white/90 [text-shadow:0_1px_8px_rgba(0,0,0,0.6)]">Chairman, {company.name}</p>
          </div>
          <Button href="/about" variant="ghost">Meet the company</Button>
        </Reveal>
      </div>
    </section>
  );
}
