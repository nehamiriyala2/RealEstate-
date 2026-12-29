import SafeImage from "@/components/SafeImage";
import { LineHeading, ProgressList, Rise } from "@/components/enter";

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

/*
 * Regional cards under the highway photograph. The airport and textile park pictures are not
 * photographs of those sites, and the note under the section says so. Replace them with genuine
 * photographs, then remove that sentence.
 */
const places = [
  {
    label: "Regional destination",
    title: "Yadagirigutta",
    text: "A well-known temple town in Yadadri Bhuvanagiri district, listed here as a regional landmark only.",
    image: { src: "/images/yadagirigutta-temple.jpg", alt: "Aerial view of the Yadagirigutta temple complex" },
  },
  {
    label: "Upcoming regional infrastructure",
    title: "Mamnoor Airport – Warangal",
    text: "Land acquisition completed and handed over to AAI. Airport development is targeted for completion by August 2028.",
    image: { src: "/images/mamnoor-airport.jpg", alt: "Illustrative image of an airport with a terminal and an aircraft" },
  },
  {
    label: "Industrial growth destination",
    title: "Kakatiya Mega Textile Park – Warangal",
    text: "Telangana's major PM MITRA textile manufacturing hub, inaugurated in May 2026, with commercial production started in operating units.",
    image: { src: "/images/kakatiya-textile-park.jpg", alt: "Illustrative image of large factory sheds beside internal roads" },
  },
];

const projects = [
  {
    title: "Mamnoor Airport – Warangal",
    detail:
      "Airport development at Mamnoor is moving forward. Land has been handed over to the Airports Authority of India (AAI), and completion is targeted for August 2028.",
  },
  {
    title: "Kakatiya Mega Textile Park – Warangal",
    detail:
      "A textile park under the PM MITRA initiative, inaugurated in May 2026, with commercial production commenced in operating units.",
  },
];

export default function CorridorSection() {
  return (
    <section id="corridor" className="bg-sand py-14 md:py-24">
      <div className="container-x">
        <div className="max-w-2xl">
          <Rise>
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">
              <span className="h-px w-10 bg-gold" /> Regional connectivity
            </p>
          </Rise>
          <LineHeading text="Hyderabad – Warangal *Growth Corridor*" className="mt-4 text-[clamp(2.2rem,4.4vw,3.8rem)]" />
          <Rise delay={0.3} className="mt-4">
            <p className="text-lg text-stone">Exploring Telangana&rsquo;s evolving infrastructure and regional connectivity.</p>
          </Rise>
        </div>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 lg:col-span-6 lg:flex lg:flex-col lg:self-stretch">
            {/* The frame matches the file's 1400x651 ratio, so nothing is cropped; the width cap keeps it at 2x on tablets. */}
            <Rise className="max-w-[700px] lg:max-w-none">
              <div className="relative aspect-[1400/651] overflow-hidden rounded-2xl bg-paper">
                <SafeImage
                  src="/images/highway-corridor.jpg"
                  alt="Aerial view of a divided highway crossing a grade-separated underpass, with a landscaped median"
                  fill
                  sizes="(min-width:1280px) 560px, (min-width:1024px) 46vw, (min-width:768px) 700px, 100vw"
                  className="object-cover"
                />
              </div>
              <p className="mt-2 text-xs text-stone">Illustrative highway photograph.</p>
            </Rise>

            {places.map((p) => (
              <Rise
                key={p.title}
                delay={0.1}
                className="mt-6 flex max-w-[700px] flex-col gap-4 overflow-hidden rounded-2xl border border-line bg-paper sm:flex-row lg:max-w-none lg:flex-1"
              >
                <div className="relative aspect-[4/3] w-full bg-sand sm:aspect-auto sm:min-h-44 sm:w-2/5">
                  <SafeImage src={p.image.src} alt={p.image.alt} fill sizes="(min-width:640px) 340px, 100vw" className="object-cover" />
                </div>
                <div className="p-5 sm:w-3/5 sm:py-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9c6a00]">{p.label}</p>
                  <h3 className="place-title mt-2 text-[1.6rem]">{p.title}</h3>
                  <p className="mt-2 text-sm font-medium text-[#333]">{p.text}</p>
                </div>
              </Rise>
            ))}
          </div>

          <div className="min-w-0 lg:col-span-6">
            <ProgressList className="divide-y divide-line border-y border-line">
              {works.map((w) => (
                <li key={w.title} className="py-5">
                  <div className="flex flex-col items-start gap-2 sm:flex-row sm:justify-between sm:gap-4">
                    <h3 className="corridor-title text-[1.4rem] md:text-[1.6rem]">{w.title}</h3>
                    <span className="shrink-0 rounded-full border border-gold-deep bg-[#fce9ae] px-3 py-1 text-xs font-bold text-[#3d2c00]">
                      {w.progress}% physical progress
                    </span>
                  </div>
                  <p className="mt-2 text-sm font-medium text-[#262626] md:text-base">{w.detail}</p>
                  {w.note && <p className="mt-1 text-sm font-semibold text-[#5c4305]">{w.note}</p>}
                  <div aria-hidden="true" className="mt-3 h-1 overflow-hidden rounded-full bg-[#e6d7ae]">
                    {/* The outer span sets the percentage; the inner one is what fills on scroll. */}
                    <span className="block h-full" style={{ width: `${w.progress}%` }}>
                      <span data-bar className="block h-full origin-left rounded-full bg-gold-deep" />
                    </span>
                  </div>
                </li>
              ))}
            </ProgressList>

            <ProgressList className="mt-6 divide-y divide-line border-y border-line">
              {projects.map((p) => (
                <li key={p.title} className="py-5">
                  <h3 className="corridor-title text-[1.4rem] md:text-[1.6rem]">{p.title}</h3>
                  <p className="mt-2 text-sm font-medium text-[#262626] md:text-base">{p.detail}</p>
                  {/* Decorative line, same fill animation as the highway bars. It states no percentage. */}
                  <div aria-hidden="true" className="mt-3 h-1 overflow-hidden rounded-full">
                    <span data-bar className="block h-full origin-left rounded-full bg-gold-deep" />
                  </div>
                </li>
              ))}
            </ProgressList>

            <Rise className="mt-6 rounded-xl border border-line bg-paper p-5 text-sm text-stone">
              <p>
                <span className="font-semibold text-ink">NH-163 and NH-163G are different roads.</span> NH-163G is a separate
                greenfield highway (Mancherial – Warangal – Khammam – Vijayawada, part of the Nagpur – Vijayawada corridor) and is
                listed separately in the same ministry reply.
              </p>
            </Rise>
          </div>
        </div>

        <Rise className="mt-8 max-w-4xl space-y-2 text-xs leading-relaxed text-stone">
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
            does not promise appreciation or returns on any plot. Airport and textile park images are
            illustrative.
          </p>
        </Rise>
      </div>
    </section>
  );
}
