"use client";

import { useState, useCallback } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import SafeImage from "@/components/SafeImage";
import Lightbox from "@/components/Lightbox";
import { Heading, Button } from "@/components/ui";

/* ------------------------------------------------------------------ icons */
const PATHS = {
  area: "M3 3h6M3 3v6M21 3h-6M21 3v6M3 21h6M3 21v-6M21 21h-6M21 21v-6",
  scope: "M12 3 3 8l9 5 9-5zM3 13l9 5 9-5",
  client: "M3 8h18v12H3zM8 8V5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v3M3 13h18",
  approval: "M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6zM9 12l2 2 4-4",
  location: "M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0zM12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
  plots: "M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z",
  check: "M5 12.5l4.5 4.5L19 7.5",
  download: "M12 3v12M7 10l5 5 5-5M4 21h16",
  fort: "M3 22h18M6 18v-7M10 18v-7M14 18v-7M18 18v-7M12 2 3 7h18z",
  train: "M6 3h12a2 2 0 0 1 2 2v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V5a2 2 0 0 1 2-2zM4 11h16M8 18l-2 3M16 18l2 3M8 14.5h.01M16 14.5h.01",
  hospital: "M12 6v4M10 8h4M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16M3 21h18M10 21v-4h4v4",
  bus: "M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10H4zM4 12h16M7 20v-4M17 20v-4M8 15.5h.01M16 15.5h.01",
  factory: "M2 20V9l6 4V9l6 4V5h4v15zM2 20h20",
  building: "M6 3h12v18H6zM9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2M10 21v-3h4v3",
  temple: "M12 2v3M4 22h16M6 22V12M18 22V12M3 12h18M5 12c0-4 3-7 7-7s7 3 7 7M10 22v-5h4v5",
  road: "M8 3 5 21M16 3l3 18M12 5v3M12 11v3M12 17v3",
  plane: "M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z",
};

function Icon({ name, size = 18, stroke = 1.8, className = "" }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d={PATHS[name] || PATHS.location} />
    </svg>
  );
}

const iconFor = (text) => {
  const t = text.toLowerCase();
  if (t.includes("fort")) return "fort";
  if (t.includes("railway")) return "train";
  if (t.includes("medical") || t.includes("court") || t.includes("hospital")) return "hospital";
  if (t.includes("bus")) return "bus";
  if (t.includes("industrial")) return "factory";
  if (t.includes("textile")) return "building";
  if (t.includes("temple")) return "temple";
  if (t.includes("ring road") || t.includes("nh-") || t.includes("highway")) return "road";
  if (t.includes("airport")) return "plane";
  return "location";
};

/** "8 km to Jangaon railway station" -> { place: "Jangaon railway station", badge: "8 km" } */
function parseHighlight(text) {
  const m = text.match(/^(\d+(?:\.\d+)?)\s*(km|minutes?|mins?)\s+to\s+(.+)$/i);
  if (!m) return { place: text, badge: null };
  const unit = m[2].toLowerCase().startsWith("k") ? "km" : "min";
  const place = m[3].charAt(0).toUpperCase() + m[3].slice(1);
  return { place, badge: `${m[1]} ${unit}` };
}

/* ---------------------------------------------------------------- shared */
export function SectionHead({ label, title, text, className = "" }) {
  return (
    <div className={className}>
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">{label}</p>
      <Heading text={title} className="mt-3 text-[clamp(2.25rem,5vw,4rem)]" />
      <span aria-hidden="true" className="mt-4 block h-[3px] w-16 rounded-full" style={{ background: "var(--gold-gradient)" }} />
      {text && <p className="mt-4 max-w-xl text-stone">{text}</p>}
    </div>
  );
}

const CARD =
  "rounded-[14px] border border-gold/25 bg-paper shadow-[0_10px_30px_rgba(11,61,46,0.08)]";

/* ---------------------------------------------------------------- status */
export function StatusBadge({ status }) {
  const live = status === "Ongoing";
  return (
    <span
      className="inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-sm font-semibold text-ink shadow-[0_8px_22px_-10px_rgba(212,160,23,0.9)]"
      style={{ background: "var(--gold-gradient)" }}
    >
      {live ? (
        <span className="relative grid h-2.5 w-2.5 place-items-center" aria-hidden="true">
          <span className="absolute inset-0 animate-ping rounded-full bg-[#1fa45a] opacity-70 motion-reduce:animate-none" />
          <span className="relative h-2.5 w-2.5 rounded-full bg-[#14833f] ring-2 ring-white/70" />
        </span>
      ) : (
        <Icon name="check" size={15} stroke={2.4} />
      )}
      {status}
    </span>
  );
}

/* ----------------------------------------------------------------- facts */
export function FactsGrid({ facts }) {
  const icons = { Area: "area", Scope: "scope", Client: "client", Approval: "approval", Location: "location", "Number of plots": "plots" };
  return (
    <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {facts.map(([k, v]) => (
        <div key={k} className={`${CARD} border-t-[3px] border-t-gold p-5 md:p-6`}>
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gold/15 text-gold-deep">
              <Icon name={icons[k]} size={18} />
            </span>
            <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">{k}</dt>
          </div>
          <dd className={`mt-3 font-bold text-ink ${k === "Area" ? "display text-4xl" : "text-lg leading-snug"}`}>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

/* -------------------------------------------------------------- amenities */
export function AmenitiesGrid({ items }) {
  const reduce = useReducedMotion();
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((a, i) => (
        <motion.li
          key={a}
          initial={reduce ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -6% 0px" }}
          transition={{ duration: 0.5, delay: (i % 3) * 0.06, ease: "easeOut" }}
          className={`${CARD} flex items-center gap-4 px-5 py-4 transition duration-300 hover:-translate-y-0.5 hover:border-gold/60 hover:shadow-[0_14px_30px_-14px_rgba(11,61,46,0.25)]`}
        >
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-ink" style={{ background: "var(--gold-gradient)" }}>
            <Icon name="check" size={17} stroke={2.4} />
          </span>
          <span className="text-base font-medium text-charcoal">{a}</span>
        </motion.li>
      ))}
    </ul>
  );
}

/* ----------------------------------------------------- location highlights */
export function HighlightsGrid({ items }) {
  const reduce = useReducedMotion();
  return (
    <ul className="grid gap-3 md:grid-cols-2">
      {items.map((h, i) => {
        const { place, badge } = parseHighlight(h);
        return (
          <motion.li
            key={h}
            initial={reduce ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -4% 0px" }}
            transition={{ duration: 0.5, delay: (i % 6) * 0.06, ease: "easeOut" }}
            className={`${CARD} flex min-h-14 items-center gap-3.5 px-4 py-2.5 transition duration-300 hover:-translate-y-0.5 hover:border-gold/60 hover:shadow-[0_14px_30px_-14px_rgba(11,61,46,0.25)]`}
          >
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gold/15 text-gold-deep">
              <Icon name={iconFor(h)} size={18} />
            </span>
            <span className="min-w-0 flex-1 text-[15px] font-medium leading-snug text-charcoal md:text-base">{place}</span>
            {badge && (
              <span className="shrink-0 rounded-full border border-gold/40 bg-[#fff1c9] px-3 py-1 text-xs font-semibold text-[#6b4a00]">
                {badge}
              </span>
            )}
          </motion.li>
        );
      })}
    </ul>
  );
}

/* --------------------------------------------------------------- brochure */
export function BrochureCards({ pages, previews = [], slug, name }) {
  const copy = [
    { title: "Project brochure", button: "Download brochure", variant: "primary" },
    { title: "Amenities & map", button: "Download amenities & map", variant: "outline" },
  ];
  return (
    <div className="grid gap-5 md:grid-cols-2 md:gap-8">
      {pages.map((src, k) => {
        const c = copy[k] || copy[1];
        return (
          <div key={src} className={`${CARD} flex items-center gap-5 p-4 md:gap-7 md:p-6`}>
            <div className="relative aspect-[3/2] w-32 shrink-0 overflow-hidden rounded-lg border border-gold/40 bg-sand shadow-md sm:w-44">
              <SafeImage src={previews[k] || src} alt={`${name} ${c.title.toLowerCase()} preview`} fill sizes="176px" className="object-cover object-top" />
            </div>
            <div className="min-w-0">
              <h3 className="display text-2xl text-ink md:text-3xl">{c.title}</h3>
              <div className="mt-4">
                <Button href={src} variant={c.variant} download={`${slug}-brochure-${k + 1}.webp`}>
                  {c.button}
                </Button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ photos */
export function PhotoGrid({ photos, name }) {
  const [open, setOpen] = useState(null);
  const close = useCallback(() => setOpen(null), []);
  const items = photos.map((src, k) => ({ src, alt: `${name} site photograph ${k + 1}` }));
  return (
    <>
      <ul className="grid gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
        {items.map((g, i) => (
          <li key={g.src}>
            <button
              onClick={() => setOpen(i)}
              aria-label={`Open photo ${i + 1} of ${items.length}`}
              className="group relative block aspect-[4/3] w-full cursor-zoom-in overflow-hidden rounded-2xl border border-gold/30 bg-sand shadow-[0_10px_30px_rgba(11,61,46,0.1)] transition-shadow duration-500 hover:shadow-[0_22px_44px_-20px_rgba(11,61,46,0.5)] focus-visible:ring-2 focus-visible:ring-gold"
            >
              <SafeImage
                src={g.src}
                alt={g.alt}
                fill
                sizes="(min-width:1024px) 32vw, (min-width:640px) 48vw, 100vw"
                className="object-cover transition-transform duration-[700ms] ease-out group-hover:scale-105"
              />
            </button>
          </li>
        ))}
      </ul>
      <AnimatePresence>
        {open !== null && items[open] && <Lightbox images={items} index={open} onIndex={setOpen} onClose={close} />}
      </AnimatePresence>
    </>
  );
}
