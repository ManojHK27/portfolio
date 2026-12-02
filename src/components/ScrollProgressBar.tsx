"use client";

import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";

/**
 * Fixed 2px glowing theme-reactive scroll progress bar at the top of the viewport.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none fixed top-0 right-0 left-0 z-50 h-[2px] bg-[var(--border-glass)]"
    >
      <motion.div
        style={{
          scaleX,
          transformOrigin: "0% 50%",
          background:
            "linear-gradient(90deg, var(--accent-primary), var(--accent-secondary), var(--accent-tertiary))",
          boxShadow: "0 0 14px rgba(var(--accent-primary-rgb), 0.85)",
        }}
        className="h-full w-full"
      />
    </div>
  );
}
