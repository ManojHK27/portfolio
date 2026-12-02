"use client";

import React, { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

interface MagneticWrapProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
  proximityPx?: number;
}

/**
 * Spring-physics magnetic wrapper: pulls the wrapped element gently toward the
 * cursor when within `proximityPx` (default 40px) and snaps back smoothly on leave.
 */
export function MagneticWrap({
  children,
  className = "",
  strength = 0.28,
  proximityPx = 40,
}: MagneticWrapProps) {
  const ref = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const springX = useSpring(rawX, { stiffness: 260, damping: 18, mass: 0.45 });
  const springY = useSpring(rawY, { stiffness: 260, damping: 18, mass: 0.45 });

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reducedMotion.matches) return;

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const withinX =
        e.clientX >= rect.left - proximityPx &&
        e.clientX <= rect.right + proximityPx;
      const withinY =
        e.clientY >= rect.top - proximityPx &&
        e.clientY <= rect.bottom + proximityPx;

      if (withinX && withinY) {
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const maxPull = 14;
        const dx = Math.max(-maxPull, Math.min(maxPull, (e.clientX - centerX) * strength));
        const dy = Math.max(-maxPull, Math.min(maxPull, (e.clientY - centerY) * strength));
        rawX.set(dx);
        rawY.set(dy);
      } else if (rawX.get() !== 0 || rawY.get() !== 0) {
        rawX.set(0);
        rawY.set(0);
      }
    };

    const handleMouseLeaveWindow = () => {
      rawX.set(0);
      rawY.set(0);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeaveWindow);
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handleMouseLeaveWindow);
    };
  }, [proximityPx, rawX, rawY, strength]);

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}
