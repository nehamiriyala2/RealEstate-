"use client";

import { MotionConfig } from "motion/react";

// Honours the visitor's "reduce motion" system setting for every transform animation.
export default function Providers({ children }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
