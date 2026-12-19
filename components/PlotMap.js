"use client";

import { useEffect, useMemo, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Builds a survey-style layout: four blocks of plots split by internal roads.
function buildPlots() {
  const plots = [];
  const blocks = [
    { x: 30, y: 30, cols: 8, rows: 5 },
    { x: 410, y: 30, cols: 8, rows: 5 },
    { x: 30, y: 296, cols: 8, rows: 5 },
    { x: 410, y: 296, cols: 8, rows: 5 },
  ];
  const w = 42, h = 34, gap = 4;
  blocks.forEach((b, bi) => {
    for (let r = 0; r < b.rows; r++) {
      for (let c = 0; c < b.cols; c++) {
        // sweep order: diagonal with a little deterministic jitter
        const jitter = ((c * 7 + r * 13 + bi * 5) % 6) / 10;
        plots.push({
          x: b.x + c * (w + gap),
          y: b.y + r * (h + gap),
          w,
          h,
          order: (c + r + bi * 3 + jitter) ,
        });
      }
    }
  });
  const sorted = [...plots].sort((a, b) => a.order - b.order);
  sorted.forEach((p, i) => (p.rank = i));
  return plots;
}

export default function PlotMap() {
  const root = useRef(null);
  const counter = useRef(null);
  const plusRef = useRef(null);
  const plots = useMemo(() => buildPlots(), []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const cells = root.current.querySelectorAll("[data-fill]");
    const set = (p) => {
      const filled = Math.floor(p * plots.length);
      cells.forEach((el, i) => {
        el.style.opacity = plots[i].rank < filled ? "1" : "0";
      });
      counter.current.textContent = String(Math.round(p * 500));
      plusRef.current.style.opacity = p >= 0.995 ? "1" : "0";
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      set(1);
      return;
    }
    set(0);
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: root.current,
        start: "top top",
        end: "+=260%",
        pin: true,
        scrub: true,
        onUpdate: (self) => set(Math.min(1, Math.max(0, (self.progress - 0.06) / 0.8))),
      });
    }, root);
    return () => ctx.revert();
  }, [plots]);

  return (
    <section ref={root} className="relative h-screen bg-cream text-charcoal" aria-label="Our plots, from survey to sold">
      <div className="flex h-full items-center overflow-hidden">
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage:
              "linear-gradient(#302c28 1px, transparent 1px), linear-gradient(90deg, #302c28 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
        <div className="container-x relative grid items-center gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <h2 className="display text-[clamp(2.2rem,5vw,4.6rem)]">
              Raw acres become numbered plots with a name on each one.
            </h2>
            <p className="mt-5 max-w-md leading-relaxed text-charcoal/70">
              Scroll to watch a layout fill. Across our projects, more than 500 plots have found owners, and families
              keep joining.
            </p>
            <div className="mt-6 flex items-end gap-4 md:mt-10">
              <span className="display text-[clamp(3rem,7vw,6.5rem)] tabular-nums leading-none text-orange-deep">
                <span ref={counter}>0</span>
                <span ref={plusRef} style={{ opacity: 0 }}>+</span>
              </span>
              <span className="pb-3 text-charcoal/70">plots sold</span>
            </div>
          </div>

          <svg viewBox="0 0 800 560" className="max-h-[48svh] w-full lg:max-h-[78svh]" role="img" aria-label="Illustration of a plot layout filling with sold plots">
            <rect x="8" y="8" width="784" height="544" rx="6" fill="none" stroke="rgba(48,44,40,0.35)" strokeDasharray="6 6" />
            <rect x="372" y="8" width="26" height="544" fill="rgba(48,44,40,0.07)" />
            <rect x="8" y="258" width="784" height="26" fill="rgba(48,44,40,0.07)" />
            <line x1="385" y1="8" x2="385" y2="552" stroke="rgba(48,44,40,0.25)" strokeDasharray="10 8" />
            <line x1="8" y1="271" x2="792" y2="271" stroke="rgba(48,44,40,0.25)" strokeDasharray="10 8" />
            {plots.map((pl, i) => (
              <g key={i}>
                <rect x={pl.x} y={pl.y} width={pl.w} height={pl.h} rx="2" fill="rgba(255,255,255,0.6)" stroke="rgba(48,44,40,0.3)" strokeWidth="1" />
                <rect
                  data-fill
                  x={pl.x}
                  y={pl.y}
                  width={pl.w}
                  height={pl.h}
                  rx="2"
                  fill="#c45a25"
                  style={{ opacity: 0, transition: "opacity 0.45s ease" }}
                />
              </g>
            ))}
          </svg>
        </div>
      </div>
    </section>
  );
}
