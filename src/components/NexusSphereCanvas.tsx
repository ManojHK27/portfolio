"use client";

import React, { useEffect, useRef } from "react";

interface SpherePoint {
  x: number;
  y: number;
  z: number;
  isViolet: boolean;
  isNode: boolean;
  size: number;
}

/**
 * Interactive 3D digital Fibonacci sphere canvas with glowing cyan & violet particles,
 * thin orbital wireframe rings, mouse-responsive tilt, and mobile density scaling.
 */
export function NexusSphereCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = canvas.clientWidth || 440;
    let height = canvas.clientHeight || 440;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = 0;

    let targetRotX = 0.18;
    let targetRotY = 0;
    let currentRotX = 0.18;
    let currentRotY = 0;
    let baseAngle = 0;

    const readThemeRgb = () => {
      const styles = getComputedStyle(document.documentElement);
      return {
        primary:
          styles.getPropertyValue("--accent-primary-rgb").trim() || "0, 217, 255",
        secondary:
          styles.getPropertyValue("--accent-secondary-rgb").trim() ||
          "120, 101, 255",
        tertiary:
          styles.getPropertyValue("--accent-tertiary-rgb").trim() ||
          "185, 245, 255",
      };
    };

    let colors = readThemeRgb();
    const themeObserver = new MutationObserver(() => {
      colors = readThemeRgb();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    const buildPoints = (compact: boolean): SpherePoint[] => {
      const count = compact ? 150 : 260;
      const goldenRatio = (1 + Math.sqrt(5)) / 2;
      const pts: SpherePoint[] = [];

      for (let i = 0; i < count; i++) {
        const theta = (2 * Math.PI * i) / goldenRatio;
        const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
        pts.push({
          x: Math.cos(theta) * Math.sin(phi),
          y: Math.sin(theta) * Math.sin(phi),
          z: Math.cos(phi),
          isViolet: i % 3 === 0,
          isNode: i % 17 === 0,
          size: i % 17 === 0 ? 2.6 : i % 5 === 0 ? 1.7 : 1.15,
        });
      }
      return pts;
    };

    let points = buildPoints(window.innerWidth < 768);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width || 420;
      height = rect.height || 420;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      points = buildPoints(window.innerWidth < 768);
    };

    resize();

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const rect = canvas.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;
      targetRotY = Math.max(-0.85, Math.min(0.85, nx * 0.45));
      targetRotX = Math.max(-0.65, Math.min(0.65, ny * 0.35 + 0.16));
    };

    const project = (
      px: number,
      py: number,
      pz: number,
      radius: number,
      rotX: number,
      rotY: number
    ) => {
      // Rotate Y
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const x1 = px * cosY - pz * sinY;
      const z1 = pz * cosY + px * sinY;

      // Rotate X
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const y2 = py * cosX - z1 * sinX;
      const z2 = z1 * cosX + py * sinX;

      const fov = 3.2;
      const scale = fov / (fov - z2);
      return {
        sx: width / 2 + x1 * radius * scale,
        sy: height / 2 + y2 * radius * scale,
        z: z2,
        scale,
      };
    };

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);

      if (!reducedMotion.matches) {
        baseAngle += 0.0042;
      }

      currentRotX += (targetRotX - currentRotX) * 0.06;
      currentRotY += (targetRotY - currentRotY) * 0.06;

      const radius = Math.min(width, height) * 0.34;
      const cx = width / 2;
      const cy = height / 2;

      // Subtle cinematic core lighting behind sphere
      const coreGlow = ctx.createRadialGradient(
        cx - radius * 0.2,
        cy - radius * 0.25,
        radius * 0.1,
        cx,
        cy,
        radius * 1.45
      );
      coreGlow.addColorStop(0, `rgba(${colors.primary}, 0.22)`);
      coreGlow.addColorStop(0.45, `rgba(${colors.secondary}, 0.12)`);
      coreGlow.addColorStop(1, "rgba(8, 11, 18, 0)");
      ctx.fillStyle = coreGlow;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.45, 0, Math.PI * 2);
      ctx.fill();

      // Wireframe latitude/equatorial & tilted orbital rings
      const ringAngles = [
        { rx: currentRotX + 0.35, ry: currentRotY + baseAngle * 0.6, rgb: colors.primary, rScale: 1.24, alpha: 0.24 },
        { rx: currentRotX - 0.78, ry: currentRotY - baseAngle * 0.45, rgb: colors.secondary, rScale: 1.36, alpha: 0.22 },
        { rx: currentRotX + 1.18, ry: currentRotY + baseAngle * 0.3, rgb: colors.tertiary, rScale: 1.02, alpha: 0.14 },
      ];

      ringAngles.forEach((ring) => {
        ctx.beginPath();
        const steps = 64;
        for (let i = 0; i <= steps; i++) {
          const t = (i / steps) * Math.PI * 2;
          const p = project(
            Math.cos(t),
            0,
            Math.sin(t),
            radius * ring.rScale,
            ring.rx,
            ring.ry
          );
          if (i === 0) ctx.moveTo(p.sx, p.sy);
          else ctx.lineTo(p.sx, p.sy);
        }
        ctx.strokeStyle = `rgba(${ring.rgb}, ${ring.alpha})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      });

      // Project & depth-sort Fibonacci sphere points
      const projected = points
        .map((pt, idx) => {
          const p = project(
            pt.x,
            pt.y,
            pt.z,
            radius,
            currentRotX,
            baseAngle + currentRotY
          );
          return { ...pt, ...p, idx };
        })
        .sort((a, b) => a.z - b.z);

      // Subtle wireframe links between front-hemisphere feature nodes
      const frontNodes = projected.filter((p) => p.isNode && p.z > -0.15);
      for (let i = 0; i < frontNodes.length; i++) {
        for (let j = i + 1; j < frontNodes.length; j++) {
          const a = frontNodes[i];
          const b = frontNodes[j];
          const dx = a.sx - b.sx;
          const dy = a.sy - b.sy;
          if (dx * dx + dy * dy < radius * radius * 0.95) {
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.strokeStyle = `rgba(${colors.primary}, 0.18)`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      // Render sorted particles
      projected.forEach((p) => {
        const depthAlpha = Math.max(0.14, Math.min(0.98, (p.z + 1.15) * 0.48));
        const rgb = p.isViolet ? colors.secondary : colors.primary;

        if (p.isNode && p.z > 0) {
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, p.size * 2.5 * p.scale, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${rgb}, ${depthAlpha * 0.22})`;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(p.sx, p.sy, p.size * p.scale, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.isNode && p.z > 0.35 ? colors.tertiary : rgb}, ${depthAlpha})`;
        ctx.fill();
      });

      if (!reducedMotion.matches) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      themeObserver.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="h-[320px] w-full max-w-[460px] sm:h-[420px] lg:h-[470px]"
    />
  );
}
