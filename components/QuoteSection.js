import { Button, ParallaxImage, Reveal } from "@/components/ui";
import { company } from "@/lib/data";
import { images } from "@/lib/images";

/**
 * Full-bleed, sharp photograph (native resolution, no blur, no heavy overlay) with the chairman's quote.
 * Legibility comes from two soft, localised gradients behind the text, not from darkening the picture.
 */
export default function QuoteSection() {
  return (
    <section className="relative isolate flex min-h-[min(100vh,760px)] items-center overflow-hidden bg-ink text-white">
      <div className="absolute inset-0 -z-10 [filter:brightness(1.15)_saturate(1.2)_contrast(1.08)]">
        <ParallaxImage
          src={images.quote}
          alt="Wide open farmland under a clear sky at golden hour, sun rays across the field (illustrative photograph)"
          sizes="100vw"
          strength={2}
          quality={85}
          className="h-full w-full"
        />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{ background: "linear-gradient(90deg, rgba(6,32,24,0.65) 0%, rgba(6,32,24,0.35) 50%, rgba(6,32,24,0.05) 85%)" }}
      />
      {/* Soft pool of shade only behind the quote lines, so the sun glow never washes out the white text */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{ background: "radial-gradient(ellipse 55% 34% at 62% 52%, rgba(6,32,24,0.62) 0%, rgba(6,32,24,0.4) 55%, rgba(6,32,24,0) 100%)" }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 md:hidden"
        style={{ background: "radial-gradient(ellipse 130% 30% at 50% 42%, rgba(6,32,24,0.6) 0%, rgba(6,32,24,0.38) 60%, rgba(6,32,24,0) 100%)" }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{ background: "linear-gradient(0deg, rgba(6,32,24,0.6) 0%, rgba(6,32,24,0) 40%)" }}
      />
      <div className="container-x section-pad w-full">
        <span
          aria-hidden="true"
          className="display block h-16 bg-[linear-gradient(135deg,#FFE08A,#F2B632)] bg-clip-text text-[8rem] leading-[0.9] text-transparent md:h-24 md:text-[11rem]"
        >
          &ldquo;
        </span>
        <Reveal>
          <p className="display max-w-5xl text-[clamp(1.75rem,6vw,3rem)] font-medium leading-[1.12] text-white [text-shadow:0_2px_18px_rgba(0,0,0,0.5)] md:text-[clamp(2rem,4.6vw,4.4rem)]">
            Owning a piece of land should not be a dream limited to the wealthy. It should be an opportunity for every common person.
          </p>
        </Reveal>
        <Reveal className="mt-12 flex flex-col items-start gap-x-8 gap-y-6 sm:flex-row sm:flex-wrap sm:items-center">
          <div>
            <p className="display text-[clamp(2.4rem,4.4vw,3.8rem)] font-bold leading-none text-[#FFD76A] [text-shadow:0_2px_14px_rgba(0,0,0,0.55)]">
              {company.chairman}
            </p>
            <p className="mt-2 text-base font-medium text-white [text-shadow:0_1px_10px_rgba(0,0,0,0.65)]">Chairman, {company.name}</p>
          </div>
          <Button href="/about" variant="primary" style={{ background: "linear-gradient(135deg,#F6D365,#E0A826)" }}>
            Meet the company
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
