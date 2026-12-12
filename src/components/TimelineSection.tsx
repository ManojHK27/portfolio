"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  Briefcase,
  Calendar,
  Check,
  ExternalLink,
  Layers,
  Search,
  ShieldCheck,
  Sparkles,
  Wrench,
  X,
} from "lucide-react";
import { portfolioData, type TimelineEntry } from "@/data/portfolio";
import { MotionReveal } from "./MotionReveal";

type TimelineFilter = "All" | TimelineEntry["kind"];

const KIND_STYLES: Record<
  TimelineEntry["kind"],
  { badge: string; icon: React.ReactNode; dotColor: string }
> = {
  "Internship Task": {
    badge:
      "border-[rgba(var(--accent-primary-rgb),0.4)] bg-[rgba(var(--accent-primary-rgb),0.12)] text-[var(--accent-primary)]",
    icon: <Briefcase className="h-3.5 w-3.5" />,
    dotColor: "#00D9FF",
  },
  Workshop: {
    badge:
      "border-[rgba(var(--accent-secondary-rgb),0.4)] bg-[rgba(var(--accent-secondary-rgb),0.12)] text-[var(--accent-secondary)]",
    icon: <Wrench className="h-3.5 w-3.5" />,
    dotColor: "#7865FF",
  },
  Certification: {
    badge:
      "border-[rgba(var(--accent-tertiary-rgb),0.4)] bg-[rgba(var(--accent-tertiary-rgb),0.12)] text-[var(--accent-tertiary)]",
    icon: <Award className="h-3.5 w-3.5" />,
    dotColor: "#00D9FF",
  },
  Participation: {
    badge:
      "border-[rgba(var(--accent-secondary-rgb),0.35)] bg-white/[0.05] text-[var(--accent-secondary)]",
    icon: <Sparkles className="h-3.5 w-3.5" />,
    dotColor: "#7865FF",
  },
};

// Chronological sort weight (earliest -> latest) so serpentine flow follows exact dates
const CHRONO_ORDER: Record<string, number> = {
  "tl-physics": 1, // 2024
  "tl-nism": 2, // 2026
  "tl-ibm-ai": 3, // Mar 26, 2026
  "tl-devops": 4, // Sep 26, 2026
  "tl-ibm-genai": 5, // Sep 27, 2026
  "tl-ms-genai": 6, // Sep 28, 2026
  "tl-cert-cloud-ws": 7, // Sep 28–30, 2026
  "tl-cloud-ws": 8, // Sep 28–30, 2026
  "tl-simplilearn-aws": 9, // Dec 9, 2026
  "tl-aicte": 10, // Completed
  "tl-eatm": 11, // Open-Source
};

function shortNodeTitle(entry: TimelineEntry): string {
  switch (entry.id) {
    case "tl-physics":
      return "Physics Exhibition";
    case "tl-nism":
      return "NISM SEBI Quiz";
    case "tl-ibm-ai":
      return "IBM Artificial AI";
    case "tl-devops":
      return "Intro to DevOps";
    case "tl-ibm-genai":
      return "IBM Generative AI";
    case "tl-ms-genai":
      return "MS & LinkedIn AI";
    case "tl-cert-cloud-ws":
      return "Cloud Security Cert";
    case "tl-cloud-ws":
      return "BIT Cloud Workshop";
    case "tl-simplilearn-aws":
      return "Simplilearn AWS";
    case "tl-aicte":
      return "AICTE Training";
    case "tl-eatm":
      return "eATM Open-Source";
    default:
      return entry.title.slice(0, 18);
  }
}

/**
 * Section 05: Chronological Serpentine Glowing Milestone Board.
 * Nodes align mathematically center-to-center on every filter state;
 * clicking any circular node opens its structured breakdown + certificate viewer.
 */
export function TimelineSection() {
  const [filter, setFilter] = useState<TimelineFilter>("All");
  const [query, setQuery] = useState("");
  const [selectedEntry, setSelectedEntry] = useState<TimelineEntry | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const filterOptions: TimelineFilter[] = [
    "All",
    "Certification",
    "Workshop",
    "Internship Task",
    "Participation",
  ];

  const chronologicalAll = useMemo(
    () =>
      [...portfolioData.timeline].sort(
        (a, b) => (CHRONO_ORDER[a.id] ?? 99) - (CHRONO_ORDER[b.id] ?? 99)
      ),
    []
  );

  const entries = useMemo(() => {
    const q = query.trim().toLowerCase();
    return chronologicalAll.filter((item) => {
      const kindMatch = filter === "All" || item.kind === filter;
      if (!kindMatch) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.organization.toLowerCase().includes(q) ||
        item.date.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [chronologicalAll, filter, query]);

  const counts = useMemo(() => {
    return {
      All: portfolioData.timeline.length,
      Certification: portfolioData.timeline.filter(
        (t) => t.kind === "Certification"
      ).length,
      Workshop: portfolioData.timeline.filter((t) => t.kind === "Workshop")
        .length,
      "Internship Task": portfolioData.timeline.filter(
        (t) => t.kind === "Internship Task"
      ).length,
      Participation: portfolioData.timeline.filter(
        (t) => t.kind === "Participation"
      ).length,
    };
  }, []);

  const cycleMilestone = useCallback(
    (direction: -1 | 1) => {
      if (!selectedEntry || entries.length === 0) return;
      const idx = entries.findIndex((item) => item.id === selectedEntry.id);
      if (idx === -1) return;
      const next = (idx + direction + entries.length) % entries.length;
      setSelectedEntry(entries[next]);
    },
    [entries, selectedEntry]
  );

  useEffect(() => {
    if (!selectedEntry) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedEntry(null);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        cycleMilestone(-1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        cycleMilestone(1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedEntry, cycleMilestone]);

  // Exact grid column count matching the current filtered entries
  const maxCols = useMemo(() => {
    const n = entries.length;
    if (n <= 1) return 1;
    if (n === 2) return 2;
    if (n === 3 || n === 5 || n === 6) return 3;
    return 4;
  }, [entries.length]);

  const serpentineRows = useMemo(() => {
    const rows: { items: TimelineEntry[]; reverse: boolean }[] = [];
    if (entries.length === 0) return rows;
    for (let i = 0; i < entries.length; i += maxCols) {
      const slice = entries.slice(i, i + maxCols);
      rows.push({
        items: slice,
        reverse: rows.length % 2 === 1,
      });
    }
    return rows;
  }, [entries, maxCols]);

  const activePreviewEntry = useMemo(() => {
    if (hoveredId) {
      return entries.find((e) => e.id === hoveredId) ?? entries[0] ?? null;
    }
    return selectedEntry ?? entries[entries.length - 1] ?? null;
  }, [hoveredId, entries, selectedEntry]);

  return (
    <section id="experience" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="nexus-divider mb-14" />

        <MotionReveal>
          <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-xs tracking-[0.22em] uppercase text-[var(--accent-primary)]">
                05 // Chronological Milestone Board
              </p>
              <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
                Credentials &amp; Milestones
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-[var(--text-muted)]">
                Ordered chronologically by date. Click any glowing circular node
                to inspect its milestone structure and open the certificate.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {filterOptions.map((option) => {
                const active = filter === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setFilter(option)}
                    className={[
                      "inline-flex items-center gap-2 rounded-full border px-4 py-1.5 font-mono text-xs font-medium transition-colors",
                      active
                        ? "btn-nexus-primary border-transparent text-[#080B12]"
                        : "border-[var(--border-glass)] bg-[#0D1421]/80 text-[var(--text-muted)] hover:border-[rgba(var(--accent-primary-rgb),0.45)] hover:text-[var(--text-primary)]",
                    ].join(" ")}
                  >
                    <span>{option}</span>
                    <span
                      className={[
                        "rounded-full px-1.5 py-0.5 text-[10px]",
                        active
                          ? "bg-black/15 text-[#080B12]"
                          : "bg-white/[0.06] text-[var(--accent-primary)]",
                      ].join(" ")}
                    >
                      {counts[option]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </MotionReveal>

        {/* ===================================================================
            FRONT PHASE: MATHEMATICALLY ALIGNED SERPENTINE ROADMAP BOARD
            =================================================================== */}
        <MotionReveal delay={0.08}>
          <div className="nexus-glass-card overflow-hidden rounded-3xl border border-[rgba(var(--accent-primary-rgb),0.28)] shadow-[0_28px_80px_-20px_rgba(0,0,0,0.9),0_0_45px_-15px_rgba(var(--accent-primary-rgb),0.25)]">
            {/* Top Search & Timeline Window Chrome */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-glass)] bg-[#0D1421]/90 px-4 py-3.5 sm:px-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-lg border border-[rgba(var(--accent-primary-rgb),0.4)] bg-[rgba(var(--accent-primary-rgb),0.12)] px-3 py-1 font-mono text-[11px] font-semibold text-[var(--accent-tertiary)]">
                  Certification &amp; Workshop Roadmap
                </span>
                <span className="font-mono text-[11px] text-[var(--text-subtle)]">
                  2024 → Sept 2026 → Present
                </span>
              </div>

              <div className="relative w-full sm:w-64">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-subtle)]" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Filter by date, issuer, topic..."
                  aria-label="Search credentials by date or issuer"
                  className="w-full rounded-full border border-[var(--border-glass)] bg-[#080B12]/80 py-1.5 pr-8 pl-8 font-mono text-[11px] text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] focus:border-[var(--accent-primary)] focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => setQuery("")}
                    className="absolute top-1/2 right-2.5 -translate-y-1/2 text-[var(--text-muted)] hover:text-white"
                  >
                    <X className="h-3 w-3" />
                  </button>
                )}
              </div>
            </div>

            {/* Full-Width Glowing Serpentine Circular Node Board */}
            <div className="relative overflow-hidden bg-[#060911]/95 px-4 py-8 sm:px-8 sm:py-10">
              <div
                aria-hidden="true"
                className="bg-engineering-grid pointer-events-none absolute inset-0 opacity-65"
              />

              {entries.length === 0 ? (
                <div className="relative z-10 py-14 text-center">
                  <p className="font-mono text-sm text-[var(--text-muted)]">
                    No milestones match &ldquo;{query}&rdquo;.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setQuery("");
                      setFilter("All");
                    }}
                    className="mt-3 rounded-full border border-[rgba(var(--accent-primary-rgb),0.45)] bg-[rgba(var(--accent-primary-rgb),0.14)] px-4 py-1.5 font-mono text-xs text-[var(--accent-primary)]"
                  >
                    Reset filters
                  </button>
                </div>
              ) : (
                <div
                  className={[
                    "relative z-10 mx-auto",
                    maxCols === 1
                      ? "max-w-xs"
                      : maxCols === 2
                        ? "max-w-lg"
                        : maxCols === 3
                          ? "max-w-3xl"
                          : "max-w-5xl",
                  ].join(" ")}
                >
                  {serpentineRows.map((row, rowIdx) => {
                    const hasNextRow = rowIdx < serpentineRows.length - 1;
                    // Build fixed maxCols slots so reversed partial rows anchor to their exact U-turn side
                    const slots: (TimelineEntry | null)[] = Array(maxCols).fill(null);
                    if (row.reverse) {
                      row.items.forEach((item, idx) => {
                        const slotIdx = maxCols - 1 - idx;
                        slots[slotIdx] = item;
                      });
                    } else {
                      row.items.forEach((item, idx) => {
                        slots[idx] = item;
                      });
                    }

                    // Occupied slot indices determine exact start% -> end% for the center horizontal bar
                    const occupiedIndices = slots
                      .map((v, i) => (v ? i : -1))
                      .filter((i) => i !== -1);
                    const firstSlot = occupiedIndices[0] ?? 0;
                    const lastSlot =
                      occupiedIndices[occupiedIndices.length - 1] ?? 0;
                    const barLeftPct = ((firstSlot + 0.5) / maxCols) * 100;
                    const barRightPct =
                      100 - ((lastSlot + 0.5) / maxCols) * 100;

                    // Turn column is where the chronological end of this row meets the next row directly below
                    const turnSlot = row.reverse ? firstSlot : lastSlot;
                    const turnCenterPct = ((turnSlot + 0.5) / maxCols) * 100;

                    return (
                      <div key={`row-${rowIdx}`} className="relative">
                        {/* Desktop Exact Center-Aligned Serpentine Row */}
                        <div className="relative hidden sm:block">
                          {/* Circle Row + Exact Vertical-Center Horizontal Connector */}
                          <div className="relative pt-8 pb-2">
                            <div
                              className="relative grid items-center"
                              style={{
                                gridTemplateColumns: `repeat(${maxCols}, minmax(0, 1fr))`,
                              }}
                            >
                              {/* Horizontal Glowing Track positioned cleanly at 50% vertical center of circles */}
                              {occupiedIndices.length > 1 && (
                                <div
                                  aria-hidden="true"
                                  className="pointer-events-none absolute top-1/2 h-0.5 -translate-y-1/2"
                                  style={{
                                    left: `${barLeftPct}%`,
                                    right: `${barRightPct}%`,
                                    background: row.reverse
                                      ? "linear-gradient(270deg, #00D9FF, #7865FF, #00D9FF)"
                                      : "linear-gradient(90deg, #00D9FF, #7865FF, #00D9FF)",
                                    boxShadow: "0 0 14px rgba(0, 217, 255, 0.65)",
                                  }}
                                />
                              )}

                              {slots.map((entry, slotIdx) => {
                                if (!entry) {
                                  return <div key={`empty-${rowIdx}-${slotIdx}`} />;
                                }

                                const hasCert = Boolean(entry.certificateImage);
                                const isHighlighted =
                                  hoveredId === entry.id ||
                                  selectedEntry?.id === entry.id;
                                const isViolet =
                                  entry.kind === "Workshop" ||
                                  entry.kind === "Participation";

                                return (
                                  <div
                                    key={entry.id}
                                    className="relative z-10 flex justify-center"
                                  >
                                    <button
                                      type="button"
                                      data-cursor="pointer"
                                      onMouseEnter={() => setHoveredId(entry.id)}
                                      onMouseLeave={() => setHoveredId(null)}
                                      onClick={() => setSelectedEntry(entry)}
                                      className="group relative flex flex-col items-center focus:outline-none"
                                    >
                                      {/* Date badge anchored cleanly above the circle */}
                                      <span className="absolute -top-7 whitespace-nowrap rounded-full border border-[var(--border-glass)] bg-[#0D1421]/95 px-2.5 py-0.5 font-mono text-[10px] text-[var(--text-muted)] transition-colors group-hover:border-[rgba(var(--accent-primary-rgb),0.55)] group-hover:text-[var(--accent-tertiary)]">
                                        {entry.date}
                                      </span>

                                      {/* Double-Ring Circular Glowing Node */}
                                      <div
                                        className={[
                                          "relative flex h-[72px] w-[72px] items-center justify-center rounded-full border transition-all duration-300",
                                          isHighlighted
                                            ? "scale-110 border-[#00D9FF] bg-[radial-gradient(circle,rgba(0,217,255,0.36),rgba(120,101,255,0.22)_65%,#080B12)] shadow-[0_0_36px_rgba(0,217,255,0.8)] ring-4 ring-[rgba(0,217,255,0.22)]"
                                            : isViolet
                                              ? "border-violet-400/60 bg-[#0D1421] shadow-[0_0_22px_-4px_rgba(120,101,255,0.5)] group-hover:scale-105 group-hover:border-violet-300"
                                              : "border-cyan-400/60 bg-[#0D1421] shadow-[0_0_22px_-4px_rgba(0,217,255,0.5)] group-hover:scale-105 group-hover:border-cyan-300",
                                        ].join(" ")}
                                      >
                                        <span
                                          className={[
                                            "flex h-11 w-11 items-center justify-center rounded-full border transition-all",
                                            isHighlighted
                                              ? "border-white/50 bg-[var(--accent-primary)] text-[#080B12]"
                                              : isViolet
                                                ? "border-violet-400/45 bg-violet-500/15 text-violet-200"
                                                : "border-cyan-400/45 bg-cyan-500/15 text-cyan-200",
                                          ].join(" ")}
                                        >
                                          {hasCert ? (
                                            <Check className="h-5 w-5 stroke-[2.75]" />
                                          ) : (
                                            KIND_STYLES[entry.kind].icon
                                          )}
                                        </span>

                                        {isHighlighted && (
                                          <span
                                            aria-hidden="true"
                                            className="pointer-events-none absolute -inset-2 animate-pulse rounded-full border border-[rgba(0,217,255,0.45)]"
                                          />
                                        )}
                                      </div>
                                    </button>
                                  </div>
                                );
                              })}
                            </div>
                          </div>

                          {/* Labels Row directly under circles */}
                          <div
                            className="mt-1.5 grid gap-2 text-center"
                            style={{
                              gridTemplateColumns: `repeat(${maxCols}, minmax(0, 1fr))`,
                            }}
                          >
                            {slots.map((entry, slotIdx) => {
                              if (!entry) {
                                return (
                                  <div key={`empty-lbl-${rowIdx}-${slotIdx}`} />
                                );
                              }
                              const hasCert = Boolean(entry.certificateImage);
                              return (
                                <button
                                  key={`lbl-${entry.id}`}
                                  type="button"
                                  onMouseEnter={() => setHoveredId(entry.id)}
                                  onMouseLeave={() => setHoveredId(null)}
                                  onClick={() => setSelectedEntry(entry)}
                                  className="group flex flex-col items-center px-1 focus:outline-none"
                                >
                                  <span className="font-display text-xs font-semibold text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-primary)]">
                                    {shortNodeTitle(entry)}
                                  </span>
                                  <span className="mt-0.5 font-mono text-[9px] uppercase tracking-wider text-[var(--accent-secondary)]">
                                    {hasCert ? "Verified · View" : entry.kind}
                                  </span>
                                </button>
                              );
                            })}
                          </div>

                          {/* Vertical Glowing Drop Connector aligned directly below the Turn Column */}
                          {hasNextRow && (
                            <div
                              aria-hidden="true"
                              className="relative h-12 w-full"
                            >
                              <div
                                className="absolute top-1 bottom-1 flex -translate-x-1/2 flex-col items-center"
                                style={{ left: `${turnCenterPct}%` }}
                              >
                                <span className="h-2 w-2 rounded-full bg-[#00D9FF] shadow-[0_0_10px_#00D9FF]" />
                                <div className="w-0.5 flex-1 bg-gradient-to-b from-[#00D9FF] via-[#7865FF] to-[#00D9FF] shadow-[0_0_12px_rgba(120,101,255,0.75)]" />
                                <span className="h-2 w-2 rounded-full bg-[#7865FF] shadow-[0_0_10px_#7865FF]" />
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Mobile Clean Chronological Step List (sm:hidden) */}
                        <div className="mb-3 space-y-3 sm:hidden">
                          {row.items.map((entry) => {
                            const hasCert = Boolean(entry.certificateImage);
                            const isViolet =
                              entry.kind === "Workshop" ||
                              entry.kind === "Participation";
                            return (
                              <button
                                key={`mob-${entry.id}`}
                                type="button"
                                onClick={() => setSelectedEntry(entry)}
                                className="flex w-full items-center gap-3.5 rounded-2xl border border-[var(--border-glass)] bg-[#0D1421]/90 p-3.5 text-left transition-colors active:border-[var(--accent-primary)]"
                              >
                                <div
                                  className={[
                                    "flex h-11 w-11 shrink-0 items-center justify-center rounded-full border",
                                    isViolet
                                      ? "border-violet-400/60 bg-violet-500/15 text-violet-200"
                                      : "border-cyan-400/60 bg-cyan-500/15 text-cyan-200",
                                  ].join(" ")}
                                >
                                  {hasCert ? (
                                    <Check className="h-4 w-4 stroke-[2.75]" />
                                  ) : (
                                    KIND_STYLES[entry.kind].icon
                                  )}
                                </div>
                                <div className="min-w-0 flex-1">
                                  <div className="flex items-center justify-between gap-2">
                                    <span className="font-mono text-[10px] text-[var(--accent-primary)]">
                                      {entry.date}
                                    </span>
                                    <span className="font-mono text-[9px] uppercase text-[var(--accent-secondary)]">
                                      {hasCert ? "Verified · View" : entry.kind}
                                    </span>
                                  </div>
                                  <p className="font-display truncate text-sm font-semibold text-white">
                                    {shortNodeTitle(entry)}
                                  </p>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Bottom Two-Column Telemetry & Selected Milestone Action Bar (Zero Clipping) */}
            <div className="grid grid-cols-1 gap-4 border-t border-[var(--border-glass)] bg-[#0A0F1A]/95 p-5 lg:grid-cols-12">
              {/* Left: Verified Summary Bars */}
              <div className="rounded-2xl border border-[var(--border-glass)] bg-[#0D1421] p-4 lg:col-span-5">
                <div className="flex items-center justify-between">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-primary)]">
                    Verified Summary
                  </p>
                  <span className="font-mono text-[10px] text-emerald-400">
                    {portfolioData.certifications.length} Scanned Certs
                  </span>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2.5">
                  {(
                    [
                      { label: "Certifications", count: counts.Certification, color: "bg-[#00D9FF]" },
                      { label: "Workshops", count: counts.Workshop, color: "bg-[#7865FF]" },
                      { label: "Participation", count: counts.Participation, color: "bg-[#B9F5FF]" },
                      { label: "Internship", count: counts["Internship Task"], color: "bg-emerald-400" },
                    ] as const
                  ).map((bar) => (
                    <div key={bar.label} className="space-y-1">
                      <div className="flex items-center justify-between font-mono text-[10px] text-[var(--text-secondary)]">
                        <span>{bar.label}</span>
                        <span>{bar.count}</span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                        <div
                          className={`h-full rounded-full ${bar.color}`}
                          style={{
                            width: `${Math.min(100, (bar.count / counts.All) * 100 * 1.4)}%`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Active / Hovered Milestone Preview + Action CTA */}
              {activePreviewEntry && (
                <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[rgba(var(--accent-primary-rgb),0.3)] bg-[#0D1421] p-4 sm:flex-row sm:items-center lg:col-span-7">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-secondary)]">
                        {hoveredId ? "Previewing Node" : "Latest / Selected"}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[var(--accent-tertiary)]">
                        <Calendar className="h-3 w-3" />
                        {activePreviewEntry.date}
                      </span>
                    </div>

                    <h3 className="font-display mt-1.5 truncate text-base font-semibold text-white">
                      {activePreviewEntry.title}
                    </h3>
                    <p className="mt-0.5 truncate font-mono text-[11px] text-[var(--text-muted)]">
                      {activePreviewEntry.organization}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedEntry(activePreviewEntry)}
                    className="btn-nexus-primary inline-flex shrink-0 items-center justify-center gap-2 rounded-xl px-4 py-2.5 font-mono text-xs font-semibold"
                  >
                    <Layers className="h-3.5 w-3.5" />
                    <span>
                      {activePreviewEntry.certificateImage
                        ? "Open Structure & Certificate"
                        : "Open Milestone Structure"}
                    </span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </MotionReveal>
      </div>

      {/* ===================================================================
          CLICK MODAL: STRUCTURE DETAILS + RESPECTIVE CERTIFICATE PREVIEW
          =================================================================== */}
      <AnimatePresence>
        {selectedEntry && (
          <div
            className="no-print fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-5"
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedEntry(null)}
              className="fixed inset-0 bg-[#04060C]/85 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-[rgba(var(--accent-primary-rgb),0.4)] bg-[#080B12]/95 shadow-[0_32px_90px_-16px_rgba(0,0,0,0.95),0_0_50px_-12px_rgba(var(--accent-primary-rgb),0.4)]"
            >
              {/* Modal Top Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-glass)] bg-[#0D1421]/85 px-5 py-4">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={[
                        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px]",
                        KIND_STYLES[selectedEntry.kind].badge,
                      ].join(" ")}
                    >
                      {KIND_STYLES[selectedEntry.kind].icon}
                      <span>{selectedEntry.kind}</span>
                    </span>
                    <span className="font-mono text-xs text-[var(--accent-tertiary)]">
                      {selectedEntry.date}
                    </span>
                  </div>
                  <h3
                    id="certificate-modal-title"
                    className="font-display mt-1.5 text-base font-bold text-white sm:text-xl"
                  >
                    {selectedEntry.title}
                  </h3>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => cycleMilestone(-1)}
                    aria-label="Previous milestone"
                    className="inline-flex h-8 items-center gap-1 rounded-lg border border-[var(--border-glass)] bg-white/[0.03] px-2.5 font-mono text-[11px] text-[var(--text-secondary)] hover:border-[rgba(var(--accent-primary-rgb),0.45)] hover:text-[var(--text-primary)]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Prev</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => cycleMilestone(1)}
                    aria-label="Next milestone"
                    className="inline-flex h-8 items-center gap-1 rounded-lg border border-[var(--border-glass)] bg-white/[0.03] px-2.5 font-mono text-[11px] text-[var(--text-secondary)] hover:border-[rgba(var(--accent-primary-rgb),0.45)] hover:text-[var(--text-primary)]"
                  >
                    <span className="hidden sm:inline">Next</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Close certificate and structure viewer"
                    onClick={() => setSelectedEntry(null)}
                    className="ml-1 flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-glass)] bg-white/[0.04] text-[var(--text-secondary)] hover:bg-white/[0.1] hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Split Content: Structured Breakdown Left + Respective Certificate Right */}
              <div className="grid flex-1 grid-cols-1 overflow-y-auto lg:grid-cols-12 lg:overflow-hidden">
                <div className="space-y-4 overflow-y-auto border-b border-[var(--border-glass)] bg-[#0A0F1A] p-5 lg:col-span-5 lg:border-r lg:border-b-0">
                  <div className="rounded-xl border border-[var(--border-glass)] bg-[#0D1421] p-4">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-primary)]">
                      01 · Issuing Organization
                    </p>
                    <p className="font-display mt-1 text-sm font-semibold text-white">
                      {selectedEntry.organization}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[var(--border-glass)] bg-[#0D1421] p-4">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-secondary)]">
                      02 · Scope &amp; Takeaways
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {selectedEntry.description}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[var(--border-glass)] bg-[#0D1421] p-4">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-tertiary)]">
                      03 · Domains &amp; Competencies
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {selectedEntry.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-[var(--border-glass)] bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {selectedEntry.credentialId && (
                    <div className="rounded-xl border border-[rgba(var(--accent-primary-rgb),0.3)] bg-[rgba(var(--accent-primary-rgb),0.08)] p-4">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-primary)]">
                        Credential ID
                      </p>
                      <p className="mt-1 break-all font-mono text-xs text-[var(--text-primary)]">
                        {selectedEntry.credentialId}
                      </p>
                    </div>
                  )}
                </div>

                <div className="flex flex-col justify-between overflow-y-auto bg-black/50 p-5 lg:col-span-7">
                  <div className="flex flex-1 items-center justify-center rounded-2xl border border-[var(--border-glass)] bg-[#060911] p-3 sm:p-5">
                    {selectedEntry.certificateImage ? (
                      <Image
                        src={selectedEntry.certificateImage}
                        alt={selectedEntry.title}
                        width={1400}
                        height={1000}
                        unoptimized
                        className="h-auto max-h-[54vh] w-auto rounded-lg border border-white/10 object-contain shadow-2xl"
                      />
                    ) : (
                      <div className="max-w-md space-y-3 py-8 text-center">
                        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[rgba(var(--accent-primary-rgb),0.45)] bg-[rgba(var(--accent-primary-rgb),0.14)] text-[var(--accent-primary)]">
                          {KIND_STYLES[selectedEntry.kind].icon}
                        </span>
                        <h4 className="font-display text-base font-semibold text-white">
                          Verified Milestone Entry
                        </h4>
                        <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                          {selectedEntry.description}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-glass)] pt-4">
                    <div className="flex flex-wrap items-center gap-2.5">
                      {selectedEntry.verifyUrl && (
                        <a
                          href={selectedEntry.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-nexus-primary inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold"
                        >
                          <ShieldCheck className="h-4 w-4" />
                          <span>Verify Credential</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                      {selectedEntry.certificateImage && (
                        <a
                          href={selectedEntry.certificateImage}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-glass)] bg-white/[0.04] px-3.5 py-2 font-mono text-xs text-[var(--text-secondary)] hover:border-[rgba(var(--accent-primary-rgb),0.45)] hover:text-[var(--text-primary)]"
                        >
                          <ExternalLink className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                          <span>Open Full Image</span>
                        </a>
                      )}
                    </div>

                    <span className="font-mono text-[10px] text-[var(--text-subtle)]">
                      Use ← / → keys · Esc to close
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
