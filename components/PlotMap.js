"use client";

import { useEffect, useMemo, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const TOTAL_SOLD = 500; // matches the "500+ plots sold" figure used across the site
const SOLD_COLORS = [
  { fill: "#c8501f", text: "#ffffff" }, // terracotta
  { fill: "#d4a017", text: "#0b3d2e" }, // gold
];

// Site-plan geometry (SVG units). Four quadrants split by a 30-wide main road cross; each quadrant has
// three plot rows separated by 16-wide internal roads. Plot widths vary and the corner plots are larger.
const PLAN = { x0: 34, y0: 34, x1: 766, y1: 526, road: 30, lane: 16, gap: 2 };
const ROW_WEIGHTS = [
  [1.45, 1, 1.15, 1, 1.45],
  [1.2, 1, 1.3, 1, 1.1, 1.25],
  [1.5, 1.1, 1, 1.2, 1.5],
];

function buildPlots() {
  const { x0, y0, x1, y1, road, lane, gap } = PLAN;
  const midX = (x0 + x1) / 2;
  const midY = (y0 + y1) / 2;
  const quads = [
    { qx: x0, qy: y0, qw: midX - road / 2 - x0, qh: midY - road / 2 - y0 },
    { qx: midX + road / 2, qy: y0, qw: x1 - (midX + road / 2), qh: midY - road / 2 - y0 },
    { qx: x0, qy: midY + road / 2, qw: midX - road / 2 - x0, qh: y1 - (midY + road / 2) },
    { qx: midX + road / 2, qy: midY + road / 2, qw: x1 - (midX + road / 2), qh: y1 - (midY + road / 2) },
  ];
  const plots = [];
  let n = 1;
  quads.forEach((q, qi) => {
    const rowH = (q.qh - lane * 2) / 3;
    ROW_WEIGHTS.forEach((weights, ri) => {
      const ws = qi % 2 ? [...weights].reverse() : weights;
      const total = ws.reduce((a, b) => a + b, 0);
      let x = q.qx;
      ws.forEach((w, ci) => {
        const pw = (w / total) * q.qw;
        const corner = (ri === 0 || ri === 2) && (ci === 0 || ci === ws.length - 1);
        const seed = (n * 7 + qi * 3 + ri) % 10;
        plots.push({
          id: n++,
          x: x + gap / 2,
          y: q.qy + ri * (rowH + lane) + gap / 2,
          w: pw - gap,
          h: rowH - gap,
          corner,
          order: (x - x0) / 14 + (q.qy + ri * rowH) / 12 + qi * 1.2 + seed / 7,
          color: SOLD_COLORS[seed < 6 ? 0 : 1],
        });
        x += pw;
      });
    });
  });
  [...plots].sort((a, b) => a.order - b.order).forEach((p, i) => (p.rank = i));
  return plots;
}

export default function PlotMap() {
  const root = useRef(null);
  const counter = useRef(null);
  const plusRef = useRef(null);
  const plots = useMemo(() => buildPlots(), []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const fills = root.current.querySelectorAll("[data-fill]");
    const nums = root.current.querySelectorAll("[data-num]");
    const state = { shown: 0 };
    const paint = (progress) => {
      const filled = Math.floor(progress * plots.length);
      plots.forEach((p, i) => {
        const sold = p.rank < filled;
        fills[i].style.opacity = sold ? "1" : "0";
        nums[i].style.fill = sold ? p.color.text : "#4a3f36";
      });
    };
    const writeCount = (v) => {
      counter.current.textContent = String(Math.round(v));
      plusRef.current.style.opacity = v >= TOTAL_SOLD - 0.5 ? "1" : "0";
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      paint(1);
      writeCount(TOTAL_SOLD);
      return;
    }
    paint(0);
    writeCount(0);
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: root.current,
        start: "top 68px", // pin just below the sticky header (68px when scrolled)
        end: "+=75%",
        pin: true,
        scrub: true,
        onUpdate: (self) => {
          const p = Math.min(1, Math.max(0, (self.progress - 0.04) / 0.86));
          paint(p);
          // The number glides to its target instead of jumping, so it stays in step with the fill.
          gsap.to(state, {
            shown: p * TOTAL_SOLD,
            duration: 0.5,
            ease: "power2.out",
            overwrite: true,
            onUpdate: () => writeCount(state.shown),
          });
        },
      });
    }, root);
    return () => ctx.revert();
  }, [plots]);

  const { x0, y0, x1, y1, road } = PLAN;
  const midX = (x0 + x1) / 2;
  const midY = (y0 + y1) / 2;

  return (
    <section ref={root} className="relative h-[calc(100svh-68px)] bg-sand text-charcoal" aria-label="Our plots, from survey to sold">
      <div className="flex h-full items-center overflow-hidden">
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(#1a1a1a 1px, transparent 1px), linear-gradient(90deg, #1a1a1a 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
        <div className="container-x relative grid items-center gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <h2 className="display text-[clamp(1.9rem,min(5vw,7.5svh),4.6rem)]">
              Raw acres become numbered plots with a name on each one.
            </h2>
            <p className="mt-4 max-w-md leading-relaxed text-stone md:mt-5">
              Scroll to watch a layout fill. Across our projects, more than 500 plots have found owners, and families
              keep joining.
            </p>
            <div className="mt-4 flex items-end gap-4 md:mt-10">
              <span className="display text-[clamp(2.6rem,min(7vw,11svh),6.5rem)] tabular-nums leading-none text-orange-deep">
                <span ref={counter}>0</span>
                <span ref={plusRef} style={{ opacity: 0 }}>+</span>
              </span>
              <span className="pb-3 text-stone">plots sold</span>
            </div>
          </div>

          <svg
            viewBox="0 0 800 616"
            className="max-h-[46svh] w-full rounded-xl border border-gold/40 bg-paper shadow-[0_30px_60px_-34px_rgba(11,61,46,0.5)] lg:max-h-[calc(100svh-68px-3rem)]"
            role="img"
            aria-label="Site plan of a plotted layout with internal roads, numbered plots, a north arrow and a legend. Plots turn from available to sold as you scroll."
          >
            {/* Boundary and roads */}
            <rect x="10" y="10" width="780" height="528" rx="4" fill="#f6e9c8" stroke="#8a6508" strokeWidth="1.5" />
            <rect x={x0 - 4} y={y0 - 4} width={x1 - x0 + 8} height={y1 - y0 + 8} fill="#fff6e3" />
            <rect x={midX - road / 2} y={y0 - 4} width={road} height={y1 - y0 + 8} fill="#e6d7ae" />
            <rect x={x0 - 4} y={midY - road / 2} width={x1 - x0 + 8} height={road} fill="#e6d7ae" />
            <line x1={midX} y1={y0} x2={midX} y2={y1} stroke="#fbf7f0" strokeWidth="1.2" strokeDasharray="9 7" />
            <line x1={x0} y1={midY} x2={x1} y2={midY} stroke="#fbf7f0" strokeWidth="1.2" strokeDasharray="9 7" />
            <text x={midX} y={y0 + 108} fontSize="9" letterSpacing="1.5" fill="#4a4a4a" textAnchor="middle" transform={`rotate(-90 ${midX} ${y0 + 108})`}>40 FT WIDE ROAD</text>
            <text x={x0 + 108} y={midY + 3} fontSize="9" letterSpacing="1.5" fill="#4a4a4a" textAnchor="middle">40 FT WIDE ROAD</text>

            {/* Plots */}
            {plots.map((pl) => (
              <g key={pl.id}>
                <rect
                  x={pl.x}
                  y={pl.y}
                  width={pl.w}
                  height={pl.h}
                  rx="1.5"
                  fill="#fffdf8"
                  stroke={pl.corner ? "#8a6508" : "#9a8e7c"}
                  strokeWidth={pl.corner ? 1.4 : 0.8}
                />
                <rect
                  data-fill
                  x={pl.x}
                  y={pl.y}
                  width={pl.w}
                  height={pl.h}
                  rx="1.5"
                  fill={pl.color.fill}
                  style={{ opacity: 0, transition: "opacity 0.5s ease" }}
                />
                <text
                  data-num
                  x={pl.x + pl.w / 2}
                  y={pl.y + pl.h / 2}
                  fontSize={pl.corner ? 13 : 11}
                  fontWeight="600"
                  textAnchor="middle"
                  dominantBaseline="central"
                  style={{ fill: "#4a3f36", transition: "fill 0.5s ease" }}
                >
                  {pl.id}
                </text>
              </g>
            ))}

            {/* Legend */}
            <g transform="translate(36 578)" fontSize="13" fill="#1a1a1a">
              <rect x="0" y="-11" width="22" height="16" rx="2" fill="#fffdf8" stroke="#9a8e7c" />
              <text x="30" y="2">Available</text>
              <rect x="124" y="-11" width="11" height="16" rx="2" fill="#c8501f" />
              <rect x="135" y="-11" width="11" height="16" rx="2" fill="#d4a017" />
              <text x="156" y="2">Sold</text>
              <rect x="226" y="-11" width="22" height="16" rx="2" fill="#fffdf8" stroke="#8a6508" strokeWidth="1.6" />
              <text x="256" y="2">Corner plot</text>
            </g>

            {/* North arrow / compass */}
            <g transform="translate(736 578)" aria-hidden="true">
              <circle r="24" fill="#fffdf8" stroke="#8a6508" strokeWidth="1.2" />
              <path d="M0 -19 L6 4 L0 0 L-6 4 Z" fill="#c8501f" />
              <path d="M0 19 L6 -4 L0 0 L-6 -4 Z" fill="#d4a017" opacity="0.55" />
              <text y="-27" fontSize="12" fontWeight="700" textAnchor="middle" fill="#1a1a1a">N</text>
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
}
