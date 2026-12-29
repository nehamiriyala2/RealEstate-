"use client";

/**
 * Scroll-in animations that fail open: the server HTML is fully visible, and a start state is only
 * applied once JavaScript is running and motion is allowed. Only transform and opacity are animated.
 */
import { useEffect, useRef } from "react";
import { animate, motion, useReducedMotion, useScroll, useTransform } from "motion/react";

const EASE = [0.16, 1, 0.3, 1];

/**
 * @param items (container) => elements that are watched individually
 * @param parts (item) => [[element, { opacity?, transform? }, { delay?, duration? }]]
 */
function useEnter(ref, { items = (el) => [el], parts, stagger = 0.12 }) {
  const config = useRef({ items, parts, stagger });

  useEffect(() => {
    const { items, parts, stagger } = config.current;
    if (!ref.current || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const running = [];
    const touched = new Map();
    const clear = (el) => touched.get(el)?.forEach((p) => el.style.removeProperty(p));

    const roots = items(ref.current);
    roots.forEach((root) =>
      parts(root).forEach(([el, frames]) => {
        touched.set(el, Object.keys(frames));
        Object.entries(frames).forEach(([p, v]) => el.style.setProperty(p, v[0]));
      }),
    );

    const io = new IntersectionObserver(
      (entries) => {
        entries
          .filter((e) => e.isIntersecting)
          .forEach((entry, i) => {
            io.unobserve(entry.target);
            // Measured now, not on mount, so line breaks reflect the loaded font and current width.
            parts(entry.target).forEach(([el, frames, opts = {}]) => {
              const a = animate(el, frames, {
                duration: opts.duration ?? 0.9,
                delay: i * stagger + (opts.delay ?? 0),
                ease: EASE,
              });
              a.then(() => clear(el));
              running.push(a);
            });
          });
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    roots.forEach((r) => io.observe(r));

    return () => {
      io.disconnect();
      running.forEach((a) => a.stop());
      touched.forEach((_, el) => clear(el));
    };
  }, [ref]);
}

const riseFrames = (y) => ({ opacity: [0, 1], transform: [`translateY(${y}px)`, "translateY(0px)"] });

/** Fade and slide up. */
export function Rise({ children, className = "", delay = 0, y = 24 }) {
  const ref = useRef(null);
  useEnter(ref, { parts: (el) => [[el, riseFrames(y), { delay }]] });
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/** Heading revealed one rendered line at a time. Wrap words in *asterisks* for italic. */
export function LineHeading({ as: Tag = "h2", text, className = "" }) {
  const ref = useRef(null);
  useEnter(ref, {
    parts: (root) => {
      const tops = [];
      return [...root.querySelectorAll("[data-word]")].map((word) => {
        const top = word.parentElement.offsetTop;
        let line = tops.findIndex((t) => Math.abs(t - top) < 8);
        if (line < 0) line = tops.push(top) - 1;
        return [
          word,
          { opacity: [0, 1], transform: ["translateY(105%)", "translateY(0%)"] },
          { delay: line * 0.18, duration: 1 },
        ];
      });
    },
  });

  const words = text
    .split(/(\*[^*]+\*)/)
    .filter(Boolean)
    .flatMap((part) =>
      part
        .replace(/\*/g, "")
        .split(" ")
        .filter(Boolean)
        .map((w) => ({ w, italic: part.startsWith("*") })),
    );

  return (
    <Tag ref={ref} className={`display ${className}`} aria-label={text.replace(/\*/g, "")}>
      {words.map(({ w, italic }, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="-mb-[0.32em] -mt-[0.08em] mr-[0.22em] inline-block overflow-hidden pb-[0.32em] pr-[0.04em] pt-[0.08em] align-bottom"
        >
          <span data-word className={`inline-block ${italic ? "italic" : ""}`}>
            {w}
          </span>
        </span>
      ))}
    </Tag>
  );
}

/** List whose items rise in as each enters the screen; any [data-bar] inside fills from empty. */
export function ProgressList({ children, className = "" }) {
  const ref = useRef(null);
  useEnter(ref, {
    items: (el) => [...el.children],
    parts: (li) => [
      [li, riseFrames(28)],
      ...[...li.querySelectorAll("[data-bar]")].map((bar) => [
        bar,
        { transform: ["scaleX(0)", "scaleX(1)"] },
        { delay: 0.3, duration: 1.4 },
      ]),
    ],
  });
  return (
    <ul ref={ref} className={className}>
      {children}
    </ul>
  );
}

/** Drifts its content vertically by up to `distance` pixels while it crosses the screen. */
function useDrift(distance) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, (p) => (reduce ? 0 : (0.5 - p) * 2 * distance));
  return [ref, y];
}

/**
 * Collage photo: mask wipe from one side, light parallax, gentle hover zoom.
 * The whole card moves and scales, so the photograph itself is never cropped.
 */
export function WipePhoto({ from = "left", drift = 0, className = "", children }) {
  const wipe = useRef(null);
  const [driftRef, y] = useDrift(drift);
  const [x0, y0] = { left: [-101, 0], right: [101, 0], top: [0, -101], bottom: [0, 101] }[from];

  useEnter(wipe, {
    parts: (el) => {
      const [shadow, mask] = el.children;
      const move = (a, b) => [`translate(${a}%, ${b}%)`, "translate(0%, 0%)"];
      const opts = { duration: 1.3 };
      return [
        [shadow, { opacity: [0, 1] }, { delay: 0.7 }],
        [mask.firstElementChild, { transform: move(x0, y0) }, opts],
        // Counter-move keeps the photograph still while the mask edge sweeps across it.
        [mask.firstElementChild.firstElementChild, { transform: move(-x0, -y0) }, opts],
      ];
    },
  });

  return (
    <div ref={driftRef} className={className}>
      <motion.div style={{ y }}>
        <div ref={wipe} className="relative transition-[scale] duration-700 ease-out-expo motion-safe:hover:scale-[1.025]">
          <div aria-hidden="true" className="absolute inset-0 rounded-2xl shadow-[0_28px_50px_-30px_rgba(11,61,46,0.55)]" />
          <div className="relative overflow-hidden rounded-2xl">
            <div className="overflow-hidden rounded-2xl">
              <div className="relative aspect-video bg-sand">{children}</div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
