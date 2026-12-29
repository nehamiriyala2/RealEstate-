import { Heading, Reveal, ParallaxImage } from "@/components/ui";

/**
 * Hyderabad–Warangal growth-corridor information.
 * Every figure below is taken from the Ministry of Road Transport & Highways'
 * reply to Lok Sabha Unstarred Question No. 3357 (answered 12 March 2026),
 * Annexure-A. Nothing here is a forecast, and no SH Infra project is claimed
 * to be on or near the corridor.
 */
const VERIFIED_ON = "29 December 2026";

const works = [
  {
    title: "Uppal elevated corridor",
    detail:
      "Six-lane elevated corridor on NH-163 from km 7/950 (Uppal) to km 14/200 (6.25 km), to de-congest the urban limits of Hyderabad.",
    note: "Ministry-reported estimate: completion 31 Aug 2027",
    progress: 50,
  },
  {
    title: "NH-163 widening near Hyderabad",
    detail: "Widening to six lanes with drains on NH-163 (Hyderabad – Bhoopalapatnam section), km 14/200 to 18/600 (4.4 km).",
    progress: 84,
  },
  {
    title: "NH-163 widening on the Warangal side",
    detail:
      "Widening of the existing two-lane road to four lanes on NH-163, km 150–159 and km 165.4–186 (29.6 km), in Hanumakonda and Mulugu districts.",
    progress: 83,
  },
  {
    title: "Road-safety improvements",
    detail:
      "Strengthening and road-safety works on NH-163 (Hyderabad – Bhupalapatnam section) over 39.7 km, in Mulugu district.",
    progress: 94,
  },
];

export default function CorridorSection() {
  return (
    <section id="corridor" className="scroll-mt-24 bg-sand py-14 md:py-24">
      <div className="container-x">
        <div className="max-w-2xl">
          <Reveal>
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">
              <span className="h-px w-10 bg-gold" /> Regional connectivity
            </p>
          </Reveal>
          <Heading text="Hyderabad – Warangal *Growth Corridor*" className="mt-4 text-[clamp(2.2rem,4.4vw,3.8rem)]" />
          <Reveal delay={0.15} className="mt-4">
            <p className="text-lg text-stone">Exploring Telangana&rsquo;s evolving infrastructure and regional connectivity.</p>
          </Reveal>
        </div>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <ParallaxImage
              src="/images/highway-corridor.jpg"
              alt="Aerial view of a divided highway crossing a grade-separated underpass, with a landscaped median"
              sizes="(min-width:1024px) 50vw, 100vw"
              className="aspect-[16/9] w-full rounded-2xl"
              strength={3}
            />
            <p className="mt-2 text-xs text-stone">Illustrative highway photograph.</p>

            <Reveal delay={0.1} className="mt-6 flex flex-col gap-4 overflow-hidden rounded-2xl border border-line bg-paper sm:flex-row">
              <div className="sm:w-2/5">
                <ParallaxImage
                  src="/images/yadagirigutta-temple.jpg"
                  alt="Aerial view of the Yadagirigutta temple complex"
                  sizes="(min-width:1024px) 20vw, 100vw"
                  className="aspect-[4/3] h-full w-full"
                  strength={2}
                />
              </div>
              <div className="p-5 sm:w-3/5 sm:py-6">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-deep">Regional destination</p>
                <h3 className="display mt-2 text-2xl text-ink">Yadagirigutta</h3>
                <p className="mt-2 text-sm text-stone">
                  A well-known temple town in Yadadri Bhuvanagiri district, listed here as a regional landmark only.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <ul className="divide-y divide-line border-y border-line">
              {works.map((w, i) => (
                <li key={w.title}>
                <Reveal delay={i * 0.08} className="py-5">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="display text-xl text-ink md:text-2xl">{w.title}</h3>
                    <span className="shrink-0 rounded-full border border-gold/60 px-3 py-1 text-xs font-medium text-gold-deep">
                      {w.progress}% physical progress
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-stone md:text-base">{w.detail}</p>
                  {w.note && <p className="mt-1 text-sm text-gold-deep">{w.note}</p>}
                </Reveal>
              </li>
              ))}
            </ul>

            <Reveal delay={0.2} className="mt-6 rounded-xl border border-line bg-paper p-5 text-sm text-stone">
              <p>
                <span className="font-semibold text-ink">NH-163 and NH-163G are different roads.</span> NH-163G is a separate
                greenfield highway (Mancherial – Warangal – Khammam – Vijayawada, part of the Nagpur – Vijayawada corridor) and is
                listed separately in the same ministry reply.
              </p>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.1} className="mt-8 max-w-4xl space-y-2 text-xs leading-relaxed text-stone">
          <p>
            Source: Ministry of Road Transport &amp; Highways, reply to Lok Sabha Unstarred Question No. 3357, answered 12 March
            2026 (Annexure-A,{" "}
            <a
              href="https://sansad.in/getFile/lsapps/loksabhaquestions/annex/187/AU3357_dL4QVB.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-ink"
            >
              view document
            </a>
            ). Progress figures are as stated in that reply and may have changed; see{" "}
            <a href="https://nhai.gov.in/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-ink">
              nhai.gov.in
            </a>{" "}
            for current status. Last verified {VERIFIED_ON}.
          </p>
          <p>
            For information only. This is not a statement about any SH Infra project&rsquo;s distance from the corridor, and it
            does not promise appreciation or returns on any plot.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
