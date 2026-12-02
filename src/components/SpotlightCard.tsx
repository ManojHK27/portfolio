"use client";

import React, { useRef, useState } from "react";

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  highlighted?: boolean;
  dimmed?: boolean;
  enableTilt?: boolean;
  tiltMaxDeg?: number;
}

/**
 * Elevated surface card with mouse-tracking radial spotlight glow,
 * illuminated 1px cursor gradient border, moving specular glare sheen,
 * and 3D perspective tilt (up to ±7deg).
 */
export function SpotlightCard({
  children,
  className = "",
  spotlightColor,
  highlighted = false,
  dimmed = false,
  enableTilt = true,
  tiltMaxDeg = 7,
  onMouseMove,
  onMouseLeave,
  style,
  ...props
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0, pctX: 50, pctY: 50 });
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const pctX = rect.width > 0 ? (x / rect.width) * 100 : 50;
      const pctY = rect.height > 0 ? (y / rect.height) * 100 : 50;
      setCoords({ x, y, pctX, pctY });

      if (enableTilt && rect.width > 0 && rect.height > 0) {
        const normX = (x / rect.width - 0.5) * 2;
        const normY = (y / rect.height - 0.5) * 2;
        setTilt({
          rotateX: Number((-normY * tiltMaxDeg).toFixed(2)),
          rotateY: Number((normX * tiltMaxDeg).toFixed(2)),
        });
      }
    }
    setIsHovered(true);
    onMouseMove?.(e);
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    setIsHovered(false);
    setTilt({ rotateX: 0, rotateY: 0 });
    onMouseLeave?.(e);
  };

  const glowGradient =
    spotlightColor ??
    `radial-gradient(440px circle at ${coords.x}px ${coords.y}px, rgba(var(--accent-primary-rgb), 0.16), rgba(var(--accent-secondary-rgb), 0.07) 42%, transparent 72%)`;

  const glareAngle = 115 + (coords.pctX - 50) * 0.45;

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform:
          enableTilt && isHovered
            ? `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) scale3d(1.01, 1.01, 1.01)`
            : "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
        transition: isHovered
          ? "transform 110ms ease-out, border-color 300ms, box-shadow 300ms, opacity 300ms"
          : "transform 440ms cubic-bezier(0.22, 1, 0.36, 1), border-color 300ms, box-shadow 300ms, opacity 300ms",
        willChange: enableTilt ? "transform" : undefined,
        ...style,
      }}
      className={[
        "relative overflow-hidden rounded-2xl bg-[var(--bg-surface)]",
        highlighted
          ? "border border-[rgba(var(--accent-primary-rgb),0.72)] shadow-[0_0_36px_-6px_rgba(var(--accent-primary-rgb),0.45)] ring-1 ring-[rgba(var(--accent-secondary-rgb),0.35)]"
          : "border border-[var(--border-glass)] hover:border-[var(--border-glass-hover)]",
        dimmed ? "opacity-45" : "opacity-100",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {/* Illuminated 1px border gradient following cursor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl p-[1px] transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(300px circle at ${coords.x}px ${coords.y}px, rgba(var(--accent-primary-rgb), 0.85), rgba(var(--accent-secondary-rgb), 0.55) 45%, transparent 72%)`,
          WebkitMask:
            "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
        }}
      />

      {/* Mouse-tracking radial interior spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-2xl transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: spotlightColor
            ? `radial-gradient(440px circle at ${coords.x}px ${coords.y}px, ${spotlightColor}, transparent 72%)`
            : glowGradient,
        }}
      />

      {/* Specular moving light sheen / glare */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `linear-gradient(${glareAngle}deg, transparent 20%, rgba(255, 250, 240, 0.07) ${Math.max(25, Math.min(75, coords.pctX))}%, transparent 82%)`,
        }}
      />

      {/* Top subtle specular rim highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[rgba(255,248,235,0.14)] to-transparent"
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
