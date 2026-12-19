"use client";

import { useMemo, useRef, useState } from "react";
import { useScroll, useMotionValueEvent } from "motion/react";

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
  const ref = useRef(null);
  const plots = useMemo(() => buildPlots(), []);
  const [p, setP] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => setP(Math.min(1, Math.max(0, (v - 0.08) / 0.78))));

  const filled = Math.floor(p * plots.length);
  const sold = Math.round(p * 500);

  return (
    <section ref={ref} className="relative h-[320vh] bg-forest-deep text-ivory" aria-label="Our plots, from survey to sold">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        {/* faint survey grid */}
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
        <div className="container-x relative grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <h2 className="display text-[clamp(2.4rem,4.6vw,4.4rem)]">
              Raw acres become numbered plots with a name on each one.
            </h2>
            <p className="mt-6 max-w-md leading-relaxed text-ivory/70">
              Scroll to watch a layout fill. Across our projects, more than 500 plots have found owners, and families
              keep joining.
            </p>
            <div className="mt-10 flex items-end gap-4">
              <span className="display text-[clamp(4rem,10vw,7.5rem)] tabular-nums leading-none text-gold">
                {sold}
                {p >= 0.995 ? "+" : ""}
              </span>
              <span className="pb-3 text-ivory/70">plots sold</span>
            </div>
          </div>

          <svg viewBox="0 0 800 560" className="w-full" role="img" aria-label="Illustration of a plot layout filling with sold plots">
            <rect x="8" y="8" width="784" height="544" rx="6" fill="none" stroke="rgba(255,255,255,0.25)" strokeDasharray="6 6" />
            {/* roads */}
            <rect x="372" y="8" width="26" height="544" fill="rgba(255,255,255,0.05)" />
            <rect x="8" y="258" width="784" height="26" fill="rgba(255,255,255,0.05)" />
            <line x1="385" y1="8" x2="385" y2="552" stroke="rgba(255,255,255,0.18)" strokeDasharray="10 8" />
            <line x1="8" y1="271" x2="792" y2="271" stroke="rgba(255,255,255,0.18)" strokeDasharray="10 8" />
            {plots.map((pl, i) => {
              const on = pl.rank < filled;
              return (
                <rect
                  key={i}
                  x={pl.x}
                  y={pl.y}
                  width={pl.w}
                  height={pl.h}
                  rx="2"
                  fill={on ? "#b8975f" : "rgba(255,255,255,0.02)"}
                  stroke={on ? "#b8975f" : "rgba(255,255,255,0.22)"}
                  strokeWidth="1"
                  style={{ transition: "fill 0.45s ease, stroke 0.45s ease" }}
                />
              );
            })}
          </svg>
        </div>
      </div>
    </section>
  );
}
