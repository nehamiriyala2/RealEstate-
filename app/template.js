"use client";

import { motion } from "motion/react";

// Opacity-only fade on route change: a transform here would break ScrollTrigger pinning (fixed-position children).
export default function Template({ children }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}>
      {children}
    </motion.div>
  );
}
