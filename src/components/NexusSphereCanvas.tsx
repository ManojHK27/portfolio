"use client";

import React, { useEffect, useRef } from "react";

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

interface Shockwave {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

interface OrbitSatellite {
  label: string;
  angle: number;
  speed: number;
  tiltX: number;
  tiltY: number;
  radiusScale: number;
  tone: "primary" | "secondary" | "tertiary";
}

const PHI = (1 + Math.sqrt(5)) / 2;

// Normalized 12 vertices of a regular 3D icosahedron
const RAW_ICOS_VERTICES: Vec3[] = [
  { x: -1, y: PHI, z: 0 },
  { x: 1, y: PHI, z: 0 },
  { x: -1, y: -PHI, z: 0 },
  { x: 1, y: -PHI, z: 0 },
  { x: 0, y: -1, z: PHI },
  { x: 0, y: 1, z: PHI },
  { x: 0, y: -1, z: -PHI },
  { x: 0, y: 1, z: -PHI },
  { x: PHI, y: 0, z: -1 },
  { x: PHI, y: 0, z: 1 },
  { x: -PHI, y: 0, z: -1 },
  { x: -PHI, y: 0, z: 1 },
].map((v) => {
  const len = Math.hypot(v.x, v.y, v.z);
  return { x: v.x / len, y: v.y / len, z: v.z / len };
});

// 30 edges of the icosahedron
const ICOS_EDGES: [number, number][] = [
  [0, 11], [0, 5], [0, 1], [0, 7], [0, 10],
  [1, 5], [5, 11], [11, 10], [10, 7], [7, 1],
  [3, 9], [3, 4], [3, 2], [3, 6], [3, 8],
  [4, 9], [9, 8], [8, 6], [6, 2], [2, 4],
  [1, 9], [5, 4], [11, 2], [10, 6], [7, 8],
  [9, 5], [4, 11], [2, 10], [6, 7], [8, 1],
];

// Inner octahedron core vertices & edges
const OCTA_VERTICES: Vec3[] = [
  { x: 1, y: 0, z: 0 },
  { x: -1, y: 0, z: 0 },
  { x: 0, y: 1, z: 0 },
  { x: 0, y: -1, z: 0 },
  { x: 0, y: 0, z: 1 },
  { x: 0, y: 0, z: -1 },
];

const OCTA_EDGES: [number, number][] = [
  [0, 2], [0, 3], [0, 4], [0, 5],
  [1, 2], [1, 3], [1, 4], [1, 5],
  [2, 4], [4, 3], [3, 5], [5, 2],
];

/**
 * Interactive 3D Gyroscopic Wireframe Crystal & Kinetic Telemetry Core.
 * Responds in real time to cursor tilt, draws magnetic vector tethers to nearest
 * orbiting stack satellites, and fires expanding sonic shockwave pulses on click.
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

    let rotX = 0.28;
    let rotY = 0;
    let targetTiltX = 0.28;
    let targetTiltY = 0;
    let spinBoost = 0;
    let pulsePhase = 0;

    const pointer = {
      x: width / 2,
      y: height / 2,
      active: false,
    };

    const shockwaves: Shockwave[] = [];

    const satellites: OrbitSatellite[] = [
      { label: "PYTHON", angle: 0.2, speed: 0.011, tiltX: 0.45, tiltY: 0.2, radiusScale: 1.24, tone: "primary" },
      { label: "JAVA", angle: 1.4, speed: -0.009, tiltX: -0.52, tiltY: 0.35, radiusScale: 1.32, tone: "secondary" },
      { label: "AI / ML", angle: 2.5, speed: 0.013, tiltX: 0.85, tiltY: -0.3, radiusScale: 1.18, tone: "tertiary" },
      { label: "SPRING", angle: 3.8, speed: 0.008, tiltX: -0.25, tiltY: -0.65, radiusScale: 1.28, tone: "primary" },
      { label: "DEVOPS", angle: 4.9, speed: -0.012, tiltX: 0.62, tiltY: 0.55, radiusScale: 1.36, tone: "secondary" },
      { label: "SQL", angle: 5.7, speed: 0.01, tiltX: -0.78, tiltY: 0.15, radiusScale: 1.15, tone: "tertiary" },
    ];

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

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width || 420;
      height = rect.height || 420;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      pointer.x = x;
      pointer.y = y;
      pointer.active =
        x >= -40 && x <= rect.width + 40 && y >= -40 && y <= rect.height + 40;

      const nx = (x / Math.max(rect.width, 1) - 0.5) * 2;
      const ny = (y / Math.max(rect.height, 1) - 0.5) * 2;
      targetTiltY = Math.max(-0.9, Math.min(0.9, nx * 0.55));
      targetTiltX = Math.max(-0.7, Math.min(0.7, ny * 0.45 + 0.25));
    };

    const onPointerLeave = () => {
      pointer.active = false;
      targetTiltX = 0.28;
      targetTiltY = 0;
    };

    const onPointerDown = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      shockwaves.push({
        x,
        y,
        radius: 10,
        maxRadius: Math.min(width, height) * 0.48,
        alpha: 0.95,
      });
      spinBoost = Math.min(0.085, spinBoost + 0.048);
    };

    const project = (
      px: number,
      py: number,
      pz: number,
      radius: number,
      rx: number,
      ry: number
    ) => {
      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);
      const x1 = px * cosY - pz * sinY;
      const z1 = pz * cosY + px * sinY;

      const cosX = Math.cos(rx);
      const sinX = Math.sin(rx);
      const y2 = py * cosX - z1 * sinX;
      const z2 = z1 * cosX + py * sinX;

      const fov = 3.4;
      const scale = fov / (fov - z2);
      return {
        sx: width / 2 + x1 * radius * scale,
        sy: height / 2 + y2 * radius * scale,
        z: z2,
        scale,
      };
    };

    const getRgb = (tone: OrbitSatellite["tone"]) => {
      if (tone === "primary") return colors.primary;
      if (tone === "secondary") return colors.secondary;
      return colors.tertiary;
    };

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      const baseRadius = Math.min(width, height) * 0.27;
      const isCompact = width < 380;

      if (!reducedMotion.matches) {
        rotY += 0.0045 + spinBoost;
        spinBoost *= 0.955;
        pulsePhase += 0.032;
      }

      rotX += (targetTiltX - rotX) * 0.065;
      const effectiveRotY = rotY + targetTiltY * 0.65;

      // 1. Volumetric Reactive Core Halo (tracks slightly toward cursor)
      const haloShiftX = pointer.active ? (pointer.x - cx) * 0.09 : 0;
      const haloShiftY = pointer.active ? (pointer.y - cy) * 0.09 : 0;
      const breath = 1 + Math.sin(pulsePhase) * 0.06 + spinBoost * 2.5;
      const coreGlow = ctx.createRadialGradient(
        cx + haloShiftX,
        cy + haloShiftY,
        baseRadius * 0.08,
        cx,
        cy,
        baseRadius * 1.75 * breath
      );
      coreGlow.addColorStop(0, `rgba(${colors.tertiary}, 0.26)`);
      coreGlow.addColorStop(0.28, `rgba(${colors.primary}, 0.2)`);
      coreGlow.addColorStop(0.58, `rgba(${colors.secondary}, 0.12)`);
      coreGlow.addColorStop(1, "rgba(8, 11, 18, 0)");
      ctx.fillStyle = coreGlow;
      ctx.beginPath();
      ctx.arc(cx, cy, baseRadius * 1.75 * breath, 0, Math.PI * 2);
      ctx.fill();

      // 2. Segmented Kinetic Gyro-HUD Arcs (counter-rotating telemetry instruments)
      const gyroRings = [
        {
          r: baseRadius * 1.48,
          start: pulsePhase * 0.35,
          span: Math.PI * 0.58,
          rgb: colors.primary,
          lw: 1.6,
          alpha: 0.42,
        },
        {
          r: baseRadius * 1.48,
          start: pulsePhase * 0.35 + Math.PI,
          span: Math.PI * 0.45,
          rgb: colors.secondary,
          lw: 1.4,
          alpha: 0.36,
        },
        {
          r: baseRadius * 1.64,
          start: -pulsePhase * 0.25 + 0.8,
          span: Math.PI * 0.38,
          rgb: colors.tertiary,
          lw: 1.1,
          alpha: 0.3,
        },
        {
          r: baseRadius * 1.64,
          start: -pulsePhase * 0.25 + 0.8 + Math.PI,
          span: Math.PI * 0.52,
          rgb: colors.primary,
          lw: 1.1,
          alpha: 0.25,
        },
      ];

      gyroRings.forEach((ring) => {
        ctx.beginPath();
        ctx.arc(cx, cy, ring.r, ring.start, ring.start + ring.span);
        ctx.strokeStyle = `rgba(${ring.rgb}, ${ring.alpha})`;
        ctx.lineWidth = ring.lw;
        ctx.stroke();

        // Crisp glowing endcap dot
        const ex = cx + Math.cos(ring.start + ring.span) * ring.r;
        const ey = cy + Math.sin(ring.start + ring.span) * ring.r;
        ctx.beginPath();
        ctx.arc(ex, ey, 2.3, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${ring.rgb}, ${Math.min(1, ring.alpha * 2)})`;
        ctx.fill();
      });

      // Faint subtle degree tick dial around outer perimeter
      const tickCount = isCompact ? 24 : 40;
      const tickR = baseRadius * 1.38;
      for (let i = 0; i < tickCount; i++) {
        const a = (i / tickCount) * Math.PI * 2 + pulsePhase * 0.08;
        const inner = i % 4 === 0 ? tickR - 6 : tickR - 3;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * inner, cy + Math.sin(a) * inner);
        ctx.lineTo(cx + Math.cos(a) * tickR, cy + Math.sin(a) * tickR);
        ctx.strokeStyle =
          i % 4 === 0
            ? `rgba(${colors.primary}, 0.35)`
            : `rgba(${colors.secondary}, 0.16)`;
        ctx.lineWidth = i % 4 === 0 ? 1.2 : 0.8;
        ctx.stroke();
      }

      // 3. Inner Counter-Rotating Violet Octahedron Core
      const projOcta = OCTA_VERTICES.map((v) =>
        project(v.x, v.y, v.z, baseRadius * 0.52, -rotX * 1.2, -effectiveRotY * 1.5)
      );
      OCTA_EDGES.forEach(([i, j]) => {
        const a = projOcta[i];
        const b = projOcta[j];
        const depth = (a.z + b.z) * 0.5;
        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.lineTo(b.sx, b.sy);
        ctx.strokeStyle = `rgba(${colors.secondary}, ${0.3 + (depth + 1) * 0.25})`;
        ctx.lineWidth = 1.4;
        ctx.stroke();
      });

      // 4. Outer Luminous Cyan 3D Icosahedron Wireframe Crystal
      const projIcos = RAW_ICOS_VERTICES.map((v) =>
        project(v.x, v.y, v.z, baseRadius, rotX, effectiveRotY)
      );

      ICOS_EDGES.forEach(([i, j]) => {
        const a = projIcos[i];
        const b = projIcos[j];
        const avgZ = (a.z + b.z) * 0.5;
        const midX = (a.sx + b.sx) * 0.5;
        const midY = (a.sy + b.sy) * 0.5;

        // Edges near cursor brighten dynamically into ice-blue
        let cursorBoost = 0;
        if (pointer.active) {
          const dist = Math.hypot(pointer.x - midX, pointer.y - midY);
          if (dist < 110) {
            cursorBoost = (1 - dist / 110) * 0.55;
          }
        }

        const alpha = Math.max(0.14, Math.min(0.95, 0.24 + (avgZ + 1) * 0.26 + cursorBoost));
        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.lineTo(b.sx, b.sy);
        ctx.strokeStyle =
          cursorBoost > 0.2
            ? `rgba(${colors.tertiary}, ${alpha})`
            : `rgba(${colors.primary}, ${alpha})`;
        ctx.lineWidth = avgZ > 0.1 ? 1.55 + cursorBoost : 0.9;
        ctx.stroke();
      });

      // Glowing wireframe vertices
      projIcos.forEach((v) => {
        const alpha = Math.max(0.2, Math.min(0.95, (v.z + 1.1) * 0.45));
        ctx.beginPath();
        ctx.arc(v.sx, v.sy, v.z > 0.2 ? 2.8 : 1.7, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${v.z > 0.2 ? colors.tertiary : colors.primary}, ${alpha})`;
        ctx.fill();
      });

      // 5. Orbiting Interactive Tech Satellites + Magnetic Cursor Tethers
      let closestSat: { sx: number; sy: number; label: string; rgb: string; dist: number } | null =
        null;

      satellites.forEach((sat) => {
        if (!reducedMotion.matches) {
          sat.angle += sat.speed * (1 + spinBoost * 18);
        }
        const px = Math.cos(sat.angle);
        const pz = Math.sin(sat.angle);
        const p = project(
          px,
          0,
          pz,
          baseRadius * sat.radiusScale,
          sat.tiltX + rotX * 0.45,
          sat.tiltY + targetTiltY * 0.35
        );
        const rgb = getRgb(sat.tone);
        const distToCursor = pointer.active
          ? Math.hypot(pointer.x - p.sx, pointer.y - p.sy)
          : 9999;

        if (!closestSat || distToCursor < closestSat.dist) {
          closestSat = { sx: p.sx, sy: p.sy, label: sat.label, rgb, dist: distToCursor };
        }

        // Glow aura
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, distToCursor < 95 ? 11 : 7, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${distToCursor < 95 ? 0.28 : 0.14})`;
        ctx.fill();

        // Satellite node
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, distToCursor < 95 ? 4.2 : 3, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${colors.tertiary}, ${p.z > -0.2 ? 0.95 : 0.45})`;
        ctx.fill();

        // Crisp HUD label near front satellites or hovered satellite
        if (!isCompact && (p.z > 0.15 || distToCursor < 110)) {
          ctx.font = "600 9px ui-monospace, SFMono-Regular, monospace";
          ctx.fillStyle =
            distToCursor < 110
              ? `rgba(${colors.tertiary}, 0.98)`
              : `rgba(${rgb}, 0.72)`;
          ctx.fillText(sat.label, p.sx + 9, p.sy + 3);
        }
      });

      // Draw live magnetic beam tether between cursor, closest satellite, and crystal core
      if (pointer.active && closestSat) {
        const target = closestSat as {
          sx: number;
          sy: number;
          label: string;
          rgb: string;
          dist: number;
        };
        if (target.dist < 170) {
          const strength = 1 - target.dist / 170;
          ctx.beginPath();
          ctx.moveTo(pointer.x, pointer.y);
          ctx.lineTo(target.sx, target.sy);
          ctx.strokeStyle = `rgba(${colors.tertiary}, ${strength * 0.65})`;
          ctx.lineWidth = 1.25;
          ctx.stroke();

          ctx.beginPath();
          ctx.moveTo(target.sx, target.sy);
          ctx.lineTo(cx, cy);
          ctx.strokeStyle = `rgba(${target.rgb}, ${strength * 0.35})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      // 6. Click Shockwave Ripples
      for (let i = shockwaves.length - 1; i >= 0; i--) {
        const sw = shockwaves[i];
        sw.radius += 5.5;
        sw.alpha *= 0.93;
        ctx.beginPath();
        ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${colors.primary}, ${sw.alpha})`;
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(sw.x, sw.y, sw.radius * 0.65, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${colors.secondary}, ${sw.alpha * 0.7})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();

        if (sw.alpha < 0.03 || sw.radius > sw.maxRadius) {
          shockwaves.splice(i, 1);
        }
      }

      if (!reducedMotion.matches) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    window.addEventListener("resize", resize);
    canvas.addEventListener("pointermove", onPointerMove, { passive: true });
    canvas.addEventListener("pointerleave", onPointerLeave);
    canvas.addEventListener("pointerdown", onPointerDown);
    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      themeObserver.disconnect();
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      canvas.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      data-cursor="pointer"
      aria-label="Interactive 3D kinetic crystal core — move cursor to steer and click to pulse"
      className="h-[340px] w-full max-w-[490px] touch-manipulation select-none sm:h-[430px] lg:h-[480px]"
    />
  );
}
