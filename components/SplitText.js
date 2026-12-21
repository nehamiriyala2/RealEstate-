"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";

const EASE = [0.16, 1, 0.3, 1];

/**
 * Splits text into words. Each word slides up from a masked (overflow-hidden) box, staggered by 0.06s.
 * Wrap words in *asterisks* to set them in italic. `immediate` animates on mount (hero), otherwise on viewport entry.
 * `children` renders after the words inside the same heading (e.g. a rotating word).
 */
export default function SplitText({
  as: Tag = "h2",
  text,
  className = "",
  delay = 0,
  stagger = 0.06,
  immediate = false,
  dropcap = false,
  children,
  label,
}) {
  const plain = label || text.replace(/\*/g, "");
  const words = text
    .split(/(\*[^*]+\*)/)
    .filter(Boolean)
    .flatMap((part) => {
      const italic = part.startsWith("*");
      return part
        .replace(/\*/g, "")
        .split(" ")
        .filter(Boolean)
        .map((w) => ({ w, italic }));
    });
  // Oversized decorative first letter: floats left, the rest of the word follows it.
  let cap = null;
  if (dropcap && words.length) {
    cap = words[0].w[0];
    words[0] = { ...words[0], w: words[0].w.slice(1) };
  }
  // Watch the whole heading (not each clipped word) so the reveal always fires, whatever the word boxes look like.
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -8% 0px" });
  const trigger = { animate: { y: immediate || seen ? 0 : "140%" } };

  return (
    <Tag ref={ref} className={`display ${className}`} aria-label={plain}>
      {cap && (
        <motion.span
          aria-hidden="true"
          className="float-left mr-[0.06em] mt-[0.02em] block text-[2.5em] font-medium italic leading-[0.74] text-orange"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay, ease: EASE }}
        >
          {cap}
        </motion.span>
      )}
      {words.map(({ w, italic }, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="mr-[0.22em] inline-block overflow-hidden pb-[0.32em] pr-[0.04em] pt-[0.08em] -mb-[0.32em] -mt-[0.08em] align-bottom"
        >
          <motion.span
            className={`inline-block ${italic ? "italic" : ""}`}
            initial={{ y: "140%" }}
            {...trigger}
            transition={{ duration: 1.15, delay: delay + i * stagger, ease: EASE }}
          >
            {w}
          </motion.span>
        </span>
      ))}
      {children}
    </Tag>
  );
}
