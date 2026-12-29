"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import SafeImage from "@/components/SafeImage";

const STORAGE_KEY = "shinfra:highway-news:last-shown";
const DELAY_MS = 1600; // let the page's own entrance finish first

// The visitor's local calendar day, e.g. "2026-12-29".
const today = () => new Date().toLocaleDateString("en-CA");

/**
 * Small floating "newspaper clipping" pinned to the lower right, shown once per visitor per day.
 * Not a modal: no backdrop, no focus trap, no scroll lock. It sits below the header / mobile menu
 * (z-50) and the photo viewer (z-70), so neither is ever obstructed.
 */
export default function NewsCard() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const pathname = usePathname();
  const [overCorridor, setOverCorridor] = useState(false);

  // Step aside while the corridor section is on screen, so the card never covers the text it links to.
  useEffect(() => {
    const section = document.getElementById("corridor");
    if (!section) return;
    const io = new IntersectionObserver(([e]) => setOverCorridor(e.isIntersecting), { rootMargin: "0px 0px -35% 0px" });
    io.observe(section);
    return () => {
      io.disconnect();
      setOverCorridor(false);
    };
  }, [pathname]);

  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        if (localStorage.getItem(STORAGE_KEY) === today()) return;
        localStorage.setItem(STORAGE_KEY, today());
      } catch {
        // Storage blocked (some private modes): still show the card, it just cannot be remembered.
      }
      setOpen(true);
    }, DELAY_MS);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {open && !overCorridor && (
        <motion.aside
          aria-labelledby="news-card-title"
          initial={{ opacity: 0, x: 48 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 48 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          onKeyDown={(e) => e.key === "Escape" && close()}
          className="fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] right-3 z-40 w-[min(21rem,calc(100vw-1.5rem))] rounded-xl border border-gold bg-ivory p-1.5 text-charcoal shadow-[0_24px_50px_-20px_rgba(20,33,61,0.55)] md:bottom-5 md:right-5 md:w-72"
        >
          <div className="rounded-lg border border-navy/20">
            <div className="hidden items-center border-b-[3px] border-double border-navy py-2 pl-3 pr-11 md:flex">
              <p className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-navy">SH Infra · News</p>
            </div>

            <div className="flex gap-3 p-2 md:block md:p-3">
              {/* The photo is dropped on short desktop screens so the card never outgrows the viewport. */}
              <div className="relative w-20 shrink-0 self-stretch overflow-hidden rounded-md bg-sand md:aspect-[16/9] md:w-full md:[@media(max-height:560px)]:hidden">
                <SafeImage
                  src="/images/highway-corridor.jpg"
                  alt="Illustrative aerial photograph of a divided highway with an underpass"
                  fill
                  sizes="(min-width:768px) 260px, 80px"
                  className="object-cover"
                />
              </div>

              <div className="min-w-0 md:mt-3">
                <h2 id="news-card-title" className="display pr-8 text-[1.05rem] font-semibold leading-tight text-navy md:pr-0 md:text-[1.45rem]">
                  Hyderabad – Warangal Highway Update
                </h2>
                <p className="mt-1.5 hidden text-[0.82rem] leading-relaxed text-stone md:block">
                  NH-163 links Hyderabad with Warangal. See the widening and road-safety works on this route, as reported by
                  the road transport ministry in March 2026.
                </p>
                <Link
                  href="/#corridor"
                  onClick={close}
                  className="inline-flex items-center gap-1.5 py-1 text-sm font-semibold text-orange-deep underline decoration-gold decoration-2 underline-offset-4 hover:text-navy md:mt-2"
                >
                  Read More <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={close}
            aria-label="Close highway update"
            className="absolute right-2.5 top-2.5 grid h-8 w-8 place-items-center rounded-full border border-navy/30 bg-ivory text-xl leading-none text-navy transition-colors hover:border-orange-deep hover:bg-orange-deep hover:text-white"
          >
            <span aria-hidden="true">×</span>
          </button>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
