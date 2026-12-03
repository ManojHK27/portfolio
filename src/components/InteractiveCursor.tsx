"use client";

import React, { useEffect, useRef } from "react";

type CursorMode = "default" | "pointer" | "project";

/**
 * 60fps dual-layer spring-physics cursor (dot + trailing glassmorphic ring),
 * context-aware morphing ("VIEW CASE ↗" on project cards, expanded ring on links/buttons),
 * click ripple pulse, and 450px GPU-accelerated cursor aurora trail.
 * Automatically disabled on touch/coarse-pointer devices and reduced-motion preferences.
 */
export function InteractiveCursor() {
  const layerRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const auroraRef = useRef<HTMLDivElement>(null);
  const rippleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reducedMotion.matches) return;

    const layer = layerRef.current;
    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    const aurora = auroraRef.current;
    const ripple = rippleRef.current;
    if (!layer || !dot || !ring || !label || !aurora || !ripple) return;

    let isVisible = false;
    let mode: CursorMode = "default";
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let auroraX = mouseX;
    let auroraY = mouseY;
    let rafId = 0;
    let rippleTimeout = 0;

    const applyMode = (nextMode: CursorMode) => {
      if (mode === nextMode) return;
      mode = nextMode;
      ring.dataset.mode = nextMode;
      dot.dataset.mode = nextMode;

      if (nextMode === "project") {
        label.textContent = "VIEW ↗";
        label.style.opacity = "1";
      } else {
        label.style.opacity = "0";
      }
    };

    const detectTargetMode = (target: EventTarget | null): CursorMode => {
      if (!(target instanceof Element)) return "default";
      if (target.closest('[data-cursor="project"]')) return "project";
      if (
        target.closest(
          'a, button, [role="button"], input, textarea, select, [data-cursor="pointer"]'
        )
      ) {
        return "pointer";
      }
      return "default";
    };

    const showCursor = () => {
      if (isVisible) return;
      isVisible = true;
      layer.style.opacity = "1";
      document.documentElement.classList.add("has-custom-cursor");
    };

    const hideCursor = () => {
      if (!isVisible) return;
      isVisible = false;
      layer.style.opacity = "0";
      document.documentElement.classList.remove("has-custom-cursor");
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mouseX = e.clientX;
      mouseY = e.clientY;
      showCursor();
      applyMode(detectTargetMode(e.target));
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      ripple.style.left = `${e.clientX}px`;
      ripple.style.top = `${e.clientY}px`;
      ripple.classList.remove("cursor-ripple-active");
      // Force reflow to restart CSS keyframe cleanly
      void ripple.offsetWidth;
      ripple.classList.add("cursor-ripple-active");
      window.clearTimeout(rippleTimeout);
      rippleTimeout = window.setTimeout(() => {
        ripple.classList.remove("cursor-ripple-active");
      }, 480);
    };

    const onMouseLeaveWindow = (e: MouseEvent) => {
      if (!e.relatedTarget) {
        hideCursor();
      }
    };

    const animate = () => {
      // Dot follows instantaneously
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;

      // Outer ring trails with smooth spring-like lerp interpolation
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;

      // 450px ambient aurora glides lazily behind
      auroraX += (mouseX - auroraX) * 0.08;
      auroraY += (mouseY - auroraY) * 0.08;
      aurora.style.transform = `translate3d(${auroraX}px, ${auroraY}px, 0) translate(-50%, -50%)`;

      rafId = window.requestAnimationFrame(animate);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    document.addEventListener("mouseout", onMouseLeaveWindow);
    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(rippleTimeout);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("mouseout", onMouseLeaveWindow);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, []);

  return (
    <div
      ref={layerRef}
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 z-[60] opacity-0 transition-opacity duration-200"
    >
      {/* 450px GPU-accelerated cursor aurora trail */}
      <div
        ref={auroraRef}
        className="fixed top-0 left-0 h-[450px] w-[450px] rounded-full will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(var(--accent-primary-rgb), 0.11) 0%, rgba(var(--accent-secondary-rgb), 0.05) 38%, transparent 72%)",
        }}
      />

      {/* Click ripple pulse */}
      <div
        ref={rippleRef}
        className="cursor-ripple fixed top-0 left-0 h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--accent-secondary)] opacity-0"
      />

      {/* Trailing 36px glassmorphic outer ring / morphing pill */}
      <div
        ref={ringRef}
        data-mode="default"
        className="custom-cursor-ring fixed top-0 left-0 flex items-center justify-center rounded-full border backdrop-blur-sm will-change-transform"
      >
        <span
          ref={labelRef}
          style={{ color: "var(--cursor-project-ink, #080B12)" }}
          className="px-3 font-mono text-[10px] font-bold tracking-wider whitespace-nowrap opacity-0 transition-opacity duration-150"
        />
      </div>

      {/* Instant 8px glowing center dot */}
      <div
        ref={dotRef}
        data-mode="default"
        className="custom-cursor-dot fixed top-0 left-0 h-2 w-2 rounded-full will-change-transform"
      />
    </div>
  );
}
