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
  "tl-aicte": 9, // Completed
  "tl-eatm": 10, // Open-Source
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
    case "tl-aicte":
      return "AICTE Training";
    case "tl-eatm":
      return "eATM Open-Source";
    default:
      return entry.title.slice(0, 18);
  }
}

/**
 * Section 05: Credentials & Milestones Front Serpentine Roadmap sorted chronologically by date.
 * Clicking any circular node opens its structured breakdown + respective certificate image modal.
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

  // Chunk sorted entries into serpentine rows of 3-4 (up to 4 per row for crisp S-turn flow)
  const serpentineRows = useMemo(() => {
    const perRow = entries.length <= 6 ? 3 : 4;
    const rows: { items: TimelineEntry[]; reverse: boolean }[] = [];
    for (let i = 0; i < entries.length; i += perRow) {
      const slice = entries.slice(i, i + perRow);
      rows.push({
        items: slice,
        reverse: rows.length % 2 === 1,
      });
    }
    return rows;
  }, [entries]);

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
            FRONT PHASE: PIC-2 SERPENTINE GLOWING CIRCULAR ROADMAP DASHBOARD
            =================================================================== */}
        <MotionReveal delay={0.08}>
          <div className="nexus-glass-card relative overflow-hidden rounded-3xl border border-[rgba(var(--accent-primary-rgb),0.28)] shadow-[0_28px_80px_-20px_rgba(0,0,0,0.9),0_0_45px_-15px_rgba(var(--accent-primary-rgb),0.25)]">
            {/* Dashboard Top Chrome Bar (Search + Status Pill) */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-glass)] bg-[#0D1421]/85 px-4 py-3.5 sm:px-6">
              <div className="flex items-center gap-2.5">
                <span className="rounded-lg border border-[rgba(var(--accent-primary-rgb),0.4)] bg-[rgba(var(--accent-primary-rgb),0.12)] px-3 py-1 font-mono text-[11px] font-semibold text-[var(--accent-tertiary)]">
                  Certification &amp; Workshop Roadmap
                </span>
                <span className="hidden font-mono text-[11px] text-[var(--text-subtle)] sm:inline">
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

            {/* Main Dashboard Split: Serpentine Node Track (8 cols) + Telemetry Panel (4 cols) */}
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* LEFT / MAIN STAGE: Serpentine S-Curve Circular Nodes */}
              <div className="relative overflow-hidden bg-[#060911]/90 p-5 sm:p-8 lg:col-span-8">
                <div
                  aria-hidden="true"
                  className="bg-engineering-grid pointer-events-none absolute inset-0 opacity-65"
                />

                {entries.length === 0 ? (
                  <div className="relative z-10 py-16 text-center">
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
                  <div className="relative z-10 space-y-6">
                    {serpentineRows.map((row, rowIdx) => {
                      const orderedRowItems = row.reverse
                        ? [...row.items].reverse()
                        : row.items;
                      const hasNextRow = rowIdx < serpentineRows.length - 1;

                      return (
                        <div key={`row-${rowIdx}`} className="relative">
                          {/* Row Horizontal Glowing Line */}
                          <div className="relative grid grid-cols-2 gap-y-6 gap-x-2 sm:grid-cols-4 sm:gap-x-3">
                            {row.items.length > 1 && (
                              <div
                                aria-hidden="true"
                                className="pointer-events-none absolute top-9 right-[14%] left-[14%] hidden h-0.5 sm:block"
                                style={{
                                  background: row.reverse
                                    ? "linear-gradient(270deg, #00D9FF, #7865FF, #00D9FF)"
                                    : "linear-gradient(90deg, #00D9FF, #7865FF, #00D9FF)",
                                  boxShadow: "0 0 14px rgba(0, 217, 255, 0.55)",
                                }}
                              />
                            )}

                            {orderedRowItems.map((entry) => {
                              const hasCert = Boolean(entry.certificateImage);
                              const isHighlighted =
                                hoveredId === entry.id ||
                                selectedEntry?.id === entry.id;
                              const isViolet =
                                entry.kind === "Workshop" ||
                                entry.kind === "Participation";

                              return (
                                <button
                                  key={entry.id}
                                  type="button"
                                  data-cursor="pointer"
                                  onMouseEnter={() => setHoveredId(entry.id)}
                                  onMouseLeave={() => setHoveredId(null)}
                                  onClick={() => setSelectedEntry(entry)}
                                  className="group relative z-10 flex flex-col items-center text-center focus:outline-none"
                                >
                                  {/* Date Pill Above Node */}
                                  <span className="mb-2 rounded-full border border-[var(--border-glass)] bg-[#0D1421]/90 px-2 py-0.5 font-mono text-[9px] text-[var(--text-muted)] transition-colors group-hover:border-[rgba(var(--accent-primary-rgb),0.45)] group-hover:text-[var(--accent-tertiary)]">
                                    {entry.date}
                                  </span>

                                  {/* Glowing Double-Ring Circular Node (Pic-2 Signature) */}
                                  <div
                                    className={[
                                      "relative flex h-16 w-16 items-center justify-center rounded-full border transition-all duration-300 sm:h-[72px] sm:w-[72px]",
                                      isHighlighted
                                        ? "scale-110 border-[#00D9FF] bg-[radial-gradient(circle,rgba(0,217,255,0.34),rgba(120,101,255,0.2)_65%,transparent)] shadow-[0_0_36px_rgba(0,217,255,0.8)] ring-4 ring-[rgba(0,217,255,0.22)]"
                                        : isViolet
                                          ? "border-violet-400/55 bg-[#0D1421]/95 shadow-[0_0_20px_-4px_rgba(120,101,255,0.5)] group-hover:scale-105 group-hover:border-violet-300"
                                          : "border-cyan-400/55 bg-[#0D1421]/95 shadow-[0_0_20px_-4px_rgba(0,217,255,0.5)] group-hover:scale-105 group-hover:border-cyan-300",
                                    ].join(" ")}
                                  >
                                    <span
                                      className={[
                                        "flex h-10 w-10 items-center justify-center rounded-full border transition-all sm:h-11 sm:w-11",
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

                                  {/* Node Label & Kind */}
                                  <span className="font-display mt-2.5 max-w-[132px] text-xs font-semibold text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-primary)]">
                                    {shortNodeTitle(entry)}
                                  </span>
                                  <span className="mt-0.5 font-mono text-[9px] uppercase tracking-wider text-[var(--accent-secondary)]">
                                    {hasCert ? "Verified · View" : entry.kind}
                                  </span>
                                </button>
                              );
                            })}
                          </div>

                          {/* U-Turn Serpentine Vertical Curve Connector between rows */}
                          {hasNextRow && (
                            <div
                              aria-hidden="true"
                              className={[
                                "mt-2 hidden sm:flex",
                                row.reverse ? "justify-start pl-[11%]" : "justify-end pr-[11%]",
                              ].join(" ")}
                            >
                              <div className="flex flex-col items-center">
                                <span className="h-2 w-2 rounded-full bg-[#00D9FF] shadow-[0_0_10px_#00D9FF]" />
                                <div className="h-7 w-0.5 bg-gradient-to-b from-[#00D9FF] to-[#7865FF] shadow-[0_0_12px_rgba(120,101,255,0.75)]" />
                                <span className="h-2 w-2 rounded-full bg-[#7865FF] shadow-[0_0_10px_#7865FF]" />
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* RIGHT SIDEBAR: Live Node Inspector + Milestone Telemetry Panels (Pic-2 Right Sidebar) */}
              <div className="flex flex-col justify-between border-t border-[var(--border-glass)] bg-[#0A0F1A]/95 p-5 lg:col-span-4 lg:border-t-0 lg:border-l">
                <div className="space-y-4">
                  {/* Telemetry Bars Card (Real Factual Category Counts) */}
                  <div className="rounded-2xl border border-[var(--border-glass)] bg-[#0D1421] p-4">
                    <div className="flex items-center justify-between">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-primary)]">
                        Verified Summary
                      </p>
                      <span className="font-mono text-[10px] text-emerald-400">
                        {portfolioData.certifications.length} Scanned Certs
                      </span>
                    </div>

                    <div className="mt-3 space-y-2.5">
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

                  {/* Active / Hovered Milestone Structure Preview */}
                  {activePreviewEntry && (
                    <div className="rounded-2xl border border-[rgba(var(--accent-primary-rgb),0.3)] bg-[#0D1421] p-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-secondary)]">
                          {hoveredId ? "Previewing Node" : "Selected Node"}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[var(--accent-tertiary)]">
                          <Calendar className="h-3 w-3" />
                          {activePreviewEntry.date}
                        </span>
                      </div>

                      <h3 className="font-display mt-2 text-sm font-semibold text-white">
                        {activePreviewEntry.title}
                      </h3>
                      <p className="mt-1 font-mono text-[11px] text-[var(--text-muted)]">
                        {activePreviewEntry.organization}
                      </p>
                      <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[var(--text-muted)]">
                        {activePreviewEntry.description}
                      </p>

                      <button
                        type="button"
                        onClick={() => setSelectedEntry(activePreviewEntry)}
                        className="btn-nexus-primary mt-4 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2 font-mono text-xs font-semibold"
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

                <p className="mt-4 font-mono text-[10px] text-[var(--text-subtle)]">
                  Click any circular node on the roadmap to inspect full details
                  and high-resolution certificate proof.
                </p>
              </div>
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
                {/* Left Column: Structured Credential Breakdown */}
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

                {/* Right Column: Respective Certificate Image Preview */}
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

                  {/* Modal Footer Controls */}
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
