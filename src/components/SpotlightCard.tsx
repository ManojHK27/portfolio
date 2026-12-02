"use client";

import React, { useRef, useState } from "react";

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  highlighted?: boolean;
  dimmed?: boolean;
}

/**
 * Elevated surface card with mouse-tracking radial spotlight glow.
 */
export function SpotlightCard({
  children,
  className = "",
  spotlightColor = "rgba(34, 211, 238, 0.14)",
  highlighted = false,
  dimmed = false,
  onMouseMove,
  onMouseLeave,
  ...props
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect();
      setCoords({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    }
    setIsHovered(true);
    onMouseMove?.(e);
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    setIsHovered(false);
    onMouseLeave?.(e);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={[
        "relative overflow-hidden rounded-2xl bg-[#121215] transition-all duration-300",
        highlighted
          ? "border border-cyan-400/55 shadow-[0_0_30px_-8px_rgba(34,211,238,0.35)] ring-1 ring-cyan-400/30"
          : "border border-white/[0.08] hover:border-white/[0.16]",
        dimmed ? "opacity-45" : "opacity-100",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {/* Mouse-tracking radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-2xl transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(420px circle at ${coords.x}px ${coords.y}px, ${spotlightColor}, transparent 70%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
