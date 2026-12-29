"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { LineHeading, Rise } from "@/components/enter";

/* width / height are the true pixel sizes of the files in /public/news. Add `date` once it is confirmed. */
const clippings = [
  {
    src: "/news/andhra-jyothy-rrr-rail.png",
    width: 864,
    height: 1400,
    title: "Rail line proposed alongside the Regional Ring Road",
    paper: "Andhra Jyothy",
    date: "21 Jul 2025",
  },
  {
    src: "/news/sakshi-warangal.png",
    width: 720,
    height: 454,
    title: "Plans to develop Warangal as another Hyderabad",
    paper: "Sakshi",
  },
  {
    src: "/news/andhra-jyothy-hmda.png",
    width: 1080,
    height: 1089,
    title: "HMDA area expansion proposed",
    paper: "Andhra Jyothy",
    date: "19 Jan 2025",
  },
];

const ZOOMS = [1, 1.5, 2, 3];
const source = (c) => [c.paper, c.date].filter(Boolean).join(", ");
const control =
  "grid h-11 min-w-11 place-items-center rounded-full border border-ivory/30 px-3 text-xl leading-none transition-colors hover:bg-gold hover:text-ink disabled:pointer-events-none disabled:opacity-35";

/** Full-screen viewer. A modal <dialog> gives Esc, focus trapping and focus return for free. */
function Viewer({ item, onClose }) {
  const ref = useRef(null);
  const [step, setStep] = useState(0);
  const zoom = ZOOMS[step];
  const ratio = item.width / item.height;

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog.open) dialog.showModal();
    document.documentElement.classList.add("lenis-stopped"); // stops Lenis and locks page scroll
    return () => document.documentElement.classList.remove("lenis-stopped");
  }, []);

  const close = () => ref.current.close();

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      aria-label={`${item.title}, ${source(item)}`}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-ink/95 text-ivory backdrop:bg-ink/60"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between gap-3 px-4 py-3">
          <p className="min-w-0 truncate text-sm text-ivory/80">{source(item)}</p>
          <div className="flex items-center gap-2">
            <button type="button" className={control} onClick={() => setStep(step - 1)} disabled={step === 0} aria-label="Zoom out">
              −
            </button>
            <span className="w-12 text-center text-sm tabular-nums" aria-live="polite">
              {zoom * 100}%
            </span>
            <button type="button" className={control} onClick={() => setStep(step + 1)} disabled={step === ZOOMS.length - 1} aria-label="Zoom in">
              +
            </button>
            <button type="button" autoFocus className={control} onClick={close} aria-label="Close">
              ×
            </button>
          </div>
        </div>

        {/* data-lenis-prevent keeps wheel and touch scrolling inside the zoomed image */}
        <div data-lenis-prevent className="min-h-0 flex-1 overflow-auto overscroll-contain px-4 pb-4" onClick={(e) => e.target === e.currentTarget && close()}>
          <Image
            src={item.src}
            alt={`Newspaper clipping: ${item.title} (${source(item)})`}
            width={item.width}
            height={item.height}
            quality={95}
            sizes={`${item.width}px`}
            onClick={() => setStep((s) => (s + 1) % ZOOMS.length)}
            className={`mx-auto block h-auto max-w-none ${step === ZOOMS.length - 1 ? "cursor-zoom-out" : "cursor-zoom-in"}`}
            // At 100% the whole clipping fits the screen; each step scales from that size.
            style={{ width: `calc(min(100%, ${item.width}px, (100dvh - 6rem) * ${ratio}) * ${zoom})` }}
          />
        </div>
      </div>
    </dialog>
  );
}

export default function NewsClippings() {
  const [active, setActive] = useState(null);

  return (
    <section id="news" className="bg-paper py-14 md:py-24">
      <div className="container-x">
        <LineHeading text="Corridor *in the News*" className="text-[clamp(2.2rem,4.4vw,3.8rem)]" />

        <ul className="mt-10 grid gap-6 md:grid-cols-3 lg:gap-8">
          {clippings.map((c, i) => (
            <li key={c.src} className="flex">
              <Rise delay={i * 0.12} className="flex w-full">
                <button
                  type="button"
                  onClick={() => setActive(c)}
                  aria-haspopup="dialog"
                  className="group flex w-full cursor-zoom-in flex-col overflow-hidden rounded-2xl border border-line bg-ivory text-left shadow-[0_28px_50px_-36px_rgba(11,61,46,0.55)]"
                >
                  {/* object-contain: the whole clipping is shown, nothing cut off */}
                  <span className="relative block aspect-[4/3] w-full overflow-hidden bg-sand">
                    <span className="absolute inset-3 transition-transform duration-700 ease-out-expo motion-safe:group-hover:scale-105">
                      <Image src={c.src} alt="" fill quality={90} sizes="(min-width:768px) 33vw, 100vw" className="object-contain" />
                    </span>
                  </span>
                  <span className="flex flex-1 flex-col p-5">
                    <span className="display text-2xl leading-tight text-ink">{c.title}</span>
                    <span className="mt-auto pt-3 text-sm text-stone">{source(c)}</span>
                  </span>
                </button>
              </Rise>
            </li>
          ))}
        </ul>

        <Rise className="mt-8 max-w-3xl">
          <p className="text-xs leading-relaxed text-stone">
            News reports reflect plans at the time of publication and may have changed. They do not indicate any SH Infra
            project&rsquo;s distance from these developments or promise returns.
          </p>
        </Rise>
      </div>
      {active && <Viewer item={active} onClose={() => setActive(null)} />}
    </section>
  );
}
