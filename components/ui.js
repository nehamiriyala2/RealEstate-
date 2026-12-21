"use client";

import Link from "next/link";
import SafeImage from "@/components/SafeImage";
import SplitText from "@/components/SplitText";
import { useEffect, useRef, useState } from "react";
import {
  motion,
  animate,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

const EASE = [0.16, 1, 0.3, 1];

export const Arrow = ({ className = "" }) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export function Button({ href, variant = "primary", children, className = "", ...rest }) {
  const wrap = useRef(null);
  const reduce = useReducedMotion();
  // Subtle magnetic pull toward the cursor (transform only, fine pointers only).
  const move = (e) => {
    if (reduce || e.pointerType === "touch" || !wrap.current) return;
    const r = wrap.current.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) * 0.18;
    const y = (e.clientY - (r.top + r.height / 2)) * 0.28;
    wrap.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };
  const leave = () => {
    if (wrap.current) wrap.current.style.transform = "";
  };
  const cls = `btn btn-${variant} ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      <span className="btn-icon" aria-hidden="true">
        <Arrow />
        <Arrow />
      </span>
    </>
  );
  return (
    <span ref={wrap} className="btn-magnet" onPointerMove={move} onPointerLeave={leave}>
      {href ? (
        <Link href={href} className={cls} {...rest}>
          {inner}
        </Link>
      ) : (
        <button className={cls} {...rest}>
          {inner}
        </button>
      )}
    </span>
  );
}

/** Slides its child in from the left or right edge when it scrolls into view. */
export function SlideIn({ from = "left", children, className = "" }) {
  return (
    <motion.div
      className={className}
      initial={{ x: from === "left" ? -120 : 120, opacity: 0 }}
      whileInView={{ x: 0, opacity: 1 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 1.4, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** Section/page heading: masked word-by-word reveal (see SplitText). */
export function Heading(props) {
  return <SplitText {...props} />;
}

export function Reveal({ children, delay = 0, className = "", y = 28 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 1, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Image with a clip-path unveil and gentle scroll parallax.
 * `fit` keeps the photograph uncropped beyond the frame's own ratio; images are never edited.
 */
export function ParallaxImage({
  src,
  alt,
  className = "",
  sizes = "(min-width:1024px) 50vw, 100vw",
  priority = false,
  strength = 6,
  quality = 90,
  position = "center",
}) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${strength}%`, `${strength}%`]);
  return (
    <motion.div
      ref={ref}
      className={`relative overflow-hidden bg-sand ${className}`}
      initial={{ clipPath: "inset(14% 0 0 0)" }}
      whileInView={{ clipPath: "inset(0% 0 0 0)" }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 1.3, ease: EASE }}
    >
      <motion.div className="absolute inset-0 will-change-transform" style={{ y: reduce ? 0 : y, scale: reduce ? 1 : 1 + strength / 40 }}>
        <SafeImage
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          quality={quality}
          className="object-cover"
          style={{ objectPosition: position }}
        />
      </motion.div>
    </motion.div>
  );
}

export function CountUp({ to, suffix = "", duration = 2.4 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const [counted, setVal] = useState(0);
  const val = reduce ? to : counted;
  useEffect(() => {
    if (!inView || reduce) return;
    const c = animate(0, to, {
      duration,
      ease: EASE,
      onUpdate: (v) => setVal(Math.round(v)),
    });
    return () => c.stop();
  }, [inView, to, duration, reduce]);
  return (
    <span ref={ref} className="tabular-nums">
      {val.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

export const Counter = CountUp;

/** Words light up as you scroll through the paragraph. */
export function ScrollWords({ text, className = "" }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 75%"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
          {w}
        </Word>
      ))}
    </p>
  );
}
function Word({ children, progress, range }) {
  const reduce = useReducedMotion();
  const t = useTransform(progress, range, [0.45, 1]);
  return (
    <motion.span style={{ opacity: reduce ? 1 : t }} className="mr-[0.25em] inline-block">
      {children}
    </motion.span>
  );
}

/** Project status marker: pulsing dot for live projects, check for finished ones. */
export function StatusMark({ status, tone = "dark", className = "" }) {
  const live = status === "Ongoing";
  const text = tone === "light" ? "text-ivory" : "text-charcoal";
  return (
    <span className={`inline-flex items-center gap-2.5 text-sm font-medium ${text} ${className}`}>
      {live ? (
        <span className="relative grid h-2.5 w-2.5 place-items-center" aria-hidden="true">
          <span className="pulse-ring absolute inset-0 rounded-full bg-orange" />
          <span className="relative h-2.5 w-2.5 rounded-full bg-orange" />
        </span>
      ) : (
        <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gold">
          <circle cx="12" cy="12" r="10" />
          <path d="M7.5 12.5l3 3 6-6.5" />
        </svg>
      )}
      {status}
    </span>
  );
}

/** Opening block for inner pages: big headline, supporting copy, hairline. Image is supplied by each page. */
export function PageIntro({ title, intro, className = "" }) {
  return (
    <section className={`container-x pb-10 pt-10 md:pb-14 md:pt-14 ${className}`}>
      <div className="grid gap-10 md:grid-cols-12 md:items-end">
        <Heading
          as="h1"
          text={title}
          className="text-[clamp(2.5rem,6vw,5rem)] md:col-span-8"
          delay={0.1}
        />
        <Reveal className="md:col-span-4 md:pb-3" delay={0.5}>
          <p className="max-w-sm text-lg leading-relaxed text-stone">{intro}</p>
        </Reveal>
      </div>
    </section>
  );
}

