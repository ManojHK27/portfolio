"use client";

import React, { useEffect, useRef } from "react";

interface NodeParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  depth: number;
  tone: "primary" | "secondary" | "tertiary";
}

/**
 * Lightweight HTML5 <canvas> constellation positioned behind Hero and Bento sections.
 * Nearby nodes gently gravitate toward the pointer and draw glowing connecting lines.
 */
export function ParticleGridCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = 0;

    const pointer = {
      x: -9999,
      y: -9999,
      active: false,
    };

    const pulses: { x: number; y: number; r: number; alpha: number }[] = [];

    const readThemeColors = () => {
      const styles = getComputedStyle(document.documentElement);
      return {
        primary: styles.getPropertyValue("--accent-primary-rgb").trim() || "255, 107, 74",
        secondary:
          styles.getPropertyValue("--accent-secondary-rgb").trim() || "255, 184, 77",
        tertiary:
          styles.getPropertyValue("--accent-tertiary-rgb").trim() || "52, 211, 153",
      };
    };

    let colors = readThemeColors();

    const themeObserver = new MutationObserver(() => {
      colors = readThemeColors();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    const createParticles = (): NodeParticle[] => {
      const isCompact = width < 768;
      const count = isCompact
        ? Math.min(Math.max(Math.floor((width * height) / 42000), 18), 28)
        : Math.min(Math.max(Math.floor((width * height) / 24000), 34), 68);
      const tones: NodeParticle["tone"][] = ["primary", "secondary", "tertiary"];
      return Array.from({ length: count }, (_, i) => {
        const depth = 0.45 + Math.random() * 0.85;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.24 * depth,
          vy: (Math.random() - 0.5) * 0.24 * depth,
          radius: (Math.random() * 1.2 + 0.85) * depth,
          depth,
          tone: tones[i % tones.length],
        };
      });
    };

    let particles = createParticles();

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles = createParticles();
    };

    resize();

    const onPointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onPointerDown = (e: PointerEvent) => {
      if (reducedMotion.matches) return;
      pulses.push({ x: e.clientX, y: e.clientY, r: 6, alpha: 0.45 });
    };

    const getRgb = (tone: NodeParticle["tone"]) => {
      if (tone === "primary") return colors.primary;
      if (tone === "secondary") return colors.secondary;
      return colors.tertiary;
    };

    const drawFrame = () => {
      if (document.hidden) {
        rafId = window.requestAnimationFrame(drawFrame);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      // Fade constellation gracefully below the Bento sections
      const scrollFade = Math.max(0.2, 1 - window.scrollY / (height * 2.2));
      const cursorRadius = 175;
      const neighborRadius = 125;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!reducedMotion.matches) {
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;

          // Gentle gravitational pull toward cursor
          if (pointer.active) {
            const dx = pointer.x - p.x;
            const dy = pointer.y - p.y;
            const distSq = dx * dx + dy * dy;
            if (distSq > 25 && distSq < cursorRadius * cursorRadius) {
              const dist = Math.sqrt(distSq);
              const pull = (1 - dist / cursorRadius) * 0.018;
              p.x += dx * pull;
              p.y += dy * pull;
            }
          }
        }

        const rgb = getRgb(p.tone);

        // Draw subtle depth-scaled node dot
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${(0.22 + p.depth * 0.24) * scrollFade})`;
        ctx.fill();

        // Connect adjacent nodes subtly
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < neighborRadius * neighborRadius) {
            const dist = Math.sqrt(distSq);
            const alpha = (1 - dist / neighborRadius) * 0.12 * scrollFade;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${colors.secondary}, ${alpha})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }

        // Draw glowing connecting lines between cursor and nearby nodes
        if (pointer.active) {
          const dx = pointer.x - p.x;
          const dy = pointer.y - p.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < cursorRadius * cursorRadius) {
            const dist = Math.sqrt(distSq);
            const alpha = (1 - dist / cursorRadius) * 0.36 * scrollFade;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = `rgba(${colors.primary}, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      if (!reducedMotion.matches) {
        // Render subtle expanding energy ripples on global clicks
        for (let k = pulses.length - 1; k >= 0; k--) {
          const pulse = pulses[k];
          pulse.r += 4.2;
          pulse.alpha *= 0.94;
          ctx.beginPath();
          ctx.arc(pulse.x, pulse.y, pulse.r, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(${colors.primary}, ${pulse.alpha * scrollFade})`;
          ctx.lineWidth = 1.25;
          ctx.stroke();
          if (pulse.alpha < 0.02 || pulse.r > 240) {
            pulses.splice(k, 1);
          }
        }
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    rafId = window.requestAnimationFrame(drawFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      themeObserver.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 z-0 opacity-85"
    />
  );
}
