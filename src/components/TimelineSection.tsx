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
  Eye,
  ShieldCheck,
  Sparkles,
  Wrench,
  X,
} from "lucide-react";
import { portfolioData, type TimelineEntry } from "@/data/portfolio";
import { MotionReveal } from "./MotionReveal";
import { SpotlightCard } from "./SpotlightCard";

type TimelineFilter = "All" | TimelineEntry["kind"];

const KIND_STYLES: Record<
  TimelineEntry["kind"],
  { badge: string; icon: React.ReactNode; dotColor: string }
> = {
  "Internship Task": {
    badge:
      "border-[rgba(var(--accent-primary-rgb),0.4)] bg-[rgba(var(--accent-primary-rgb),0.12)] text-[var(--accent-primary)]",
    icon: <Briefcase className="h-3.5 w-3.5" />,
    dotColor: "var(--accent-primary)",
  },
  Workshop: {
    badge:
      "border-[rgba(var(--accent-secondary-rgb),0.4)] bg-[rgba(var(--accent-secondary-rgb),0.12)] text-[var(--accent-secondary)]",
    icon: <Wrench className="h-3.5 w-3.5" />,
    dotColor: "var(--accent-secondary)",
  },
  Certification: {
    badge:
      "border-[rgba(var(--accent-tertiary-rgb),0.4)] bg-[rgba(var(--accent-tertiary-rgb),0.12)] text-[var(--accent-tertiary)]",
    icon: <Award className="h-3.5 w-3.5" />,
    dotColor: "var(--accent-tertiary)",
  },
  Participation: {
    badge:
      "border-[rgba(var(--accent-secondary-rgb),0.35)] bg-white/[0.05] text-[var(--accent-secondary)]",
    icon: <Sparkles className="h-3.5 w-3.5" />,
    dotColor: "var(--accent-secondary)",
  },
};

function shortNodeLabel(title: string): string {
  if (title.includes("eATM")) return "eATM Tool";
  if (title.includes("Workshop on \"Cloud") || title.includes("Three Days"))
    return "BIT Cloud Cert";
  if (title.includes("Workshop on Cloud")) return "Cloud Workshop";
  if (title.includes("Career Essentials")) return "MS & LinkedIn AI";
  if (title.includes("Generative AI")) return "IBM GenAI";
  if (title.includes("DevOps")) return "DevOps";
  if (title.includes("Artificial Intelligence")) return "IBM AI";
  if (title.includes("Financial Literacy")) return "NISM Quiz";
  if (title.includes("AICTE")) return "AICTE Cert";
  if (title.includes("Physics")) return "Physics Expo";
  return title.slice(0, 16);
}

/**
 * Filterable Credentials & Milestones vertical timeline with a Pic-2 inspired
 * Glowing Serpentine Circular Node Roadmap + Certificate Preview Explorer Modal.
 */
export function TimelineSection() {
  const [filter, setFilter] = useState<TimelineFilter>("All");
  const [selectedEntry, setSelectedEntry] = useState<TimelineEntry | null>(null);

  const filterOptions: TimelineFilter[] = [
    "All",
    "Internship Task",
    "Certification",
    "Workshop",
    "Participation",
  ];

  const entries = useMemo(() => {
    if (filter === "All") return portfolioData.timeline;
    return portfolioData.timeline.filter((item) => item.kind === filter);
  }, [filter]);

  const roadmapList = useMemo(() => portfolioData.timeline, []);

  const counts = useMemo(() => {
    return {
      All: portfolioData.timeline.length,
      "Internship Task": portfolioData.timeline.filter(
        (t) => t.kind === "Internship Task"
      ).length,
      Certification: portfolioData.timeline.filter(
        (t) => t.kind === "Certification"
      ).length,
      Workshop: portfolioData.timeline.filter((t) => t.kind === "Workshop")
        .length,
      Participation: portfolioData.timeline.filter(
        (t) => t.kind === "Participation"
      ).length,
    };
  }, []);

  const cycleMilestone = useCallback(
    (direction: -1 | 1) => {
      if (!selectedEntry || roadmapList.length === 0) return;
      const idx = roadmapList.findIndex((item) => item.id === selectedEntry.id);
      if (idx === -1) return;
      const next =
        (idx + direction + roadmapList.length) % roadmapList.length;
      setSelectedEntry(roadmapList[next]);
    },
    [roadmapList, selectedEntry]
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

  // Split roadmap nodes into serpentine rows for desktop S-curve visual (max 4 per row)
  const firstRow = roadmapList.slice(0, 4);
  const secondRow = roadmapList.slice(4, 8);
  const thirdRow = roadmapList.slice(8);

  const renderCircularNode = (item: TimelineEntry, globalIndex: number) => {
    const isActive = selectedEntry?.id === item.id;
    const isViolet = item.kind === "Workshop" || item.kind === "Participation";

    return (
      <button
        key={item.id}
        type="button"
        onClick={() => setSelectedEntry(item)}
        className="group relative flex flex-col items-center text-center focus:outline-none"
      >
        {/* Outer Glowing Ring Halo (Pic-2 signature circular node) */}
        <div
          className={[
            "relative flex h-14 w-14 items-center justify-center rounded-full border transition-all duration-300 sm:h-16 sm:w-16",
            isActive
              ? "scale-110 border-[var(--accent-primary)] bg-[radial-gradient(circle,rgba(0,217,255,0.34),rgba(120,101,255,0.2)_65%,transparent)] shadow-[0_0_32px_rgba(0,217,255,0.75)] ring-4 ring-[rgba(0,217,255,0.22)]"
              : isViolet
                ? "border-violet-400/55 bg-[#0D1421]/90 shadow-[0_0_18px_-4px_rgba(120,101,255,0.45)] group-hover:scale-105 group-hover:border-violet-300"
                : "border-cyan-400/55 bg-[#0D1421]/90 shadow-[0_0_18px_-4px_rgba(0,217,255,0.45)] group-hover:scale-105 group-hover:border-cyan-300",
          ].join(" ")}
        >
          {/* Inner Glossy Ring */}
          <span
            className={[
              "flex h-9 w-9 items-center justify-center rounded-full border font-mono text-xs font-bold transition-colors sm:h-10 sm:w-10",
              isActive
                ? "border-white/50 bg-[var(--accent-primary)] text-[#080B12]"
                : isViolet
                  ? "border-violet-400/40 bg-violet-500/15 text-violet-200"
                  : "border-cyan-400/40 bg-cyan-500/15 text-cyan-200",
            ].join(" ")}
          >
            {item.certificateImage || isActive ? (
              <Check className="h-4 w-4 stroke-[2.75]" />
            ) : (
              <span>0{globalIndex + 1}</span>
            )}
          </span>

          {/* Pulsing Ring when Active */}
          {isActive && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -inset-2 animate-pulse rounded-full border border-[rgba(var(--accent-primary-rgb),0.45)]"
            />
          )}
        </div>

        {/* Node Title & Status */}
        <span
          className={[
            "mt-2 max-w-[96px] truncate font-mono text-[10px] font-semibold transition-colors",
            isActive
              ? "text-[var(--accent-tertiary)]"
              : "text-[var(--text-secondary)] group-hover:text-white",
          ].join(" ")}
        >
          {shortNodeLabel(item.title)}
        </span>
        <span className="font-mono text-[9px] uppercase tracking-wider text-[var(--text-subtle)]">
          {isActive ? "Active" : item.certificateImage ? "Verified" : "Milestone"}
        </span>
      </button>
    );
  };

  return (
    <section id="experience" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="nexus-divider mb-14" />

        <MotionReveal>
          <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-xs tracking-[0.22em] uppercase text-[var(--accent-primary)]">
                05 // Experience &amp; Certifications
              </p>
              <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
                Credentials &amp; Milestones
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-[var(--text-muted)]">
                Click any credential, workshop, or milestone card to open the
                interactive Milestone Roadmap &amp; Certificate Viewer.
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

        {/* Vertical Timeline */}
        <div className="relative pl-6 sm:pl-10">
          {/* Vertical Spine */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2 w-px sm:left-4"
            style={{
              background:
                "linear-gradient(to bottom, var(--accent-primary), var(--accent-secondary), var(--accent-tertiary), transparent)",
            }}
          />

          <motion.div
            key={filter}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-5"
          >
            {entries.map((entry) => {
              const style = KIND_STYLES[entry.kind];
              const hasCert = Boolean(entry.certificateImage);

              return (
                <div key={entry.id} className="relative">
                  {/* Timeline Node Dot */}
                  <span
                    aria-hidden="true"
                    className="absolute top-7 -left-[21px] h-3 w-3 rounded-full ring-4 ring-[var(--bg-canvas)] sm:-left-[29px]"
                    style={{
                      backgroundColor: style.dotColor,
                      boxShadow: `0 0 14px ${style.dotColor}`,
                    }}
                  />

                  <SpotlightCard
                    className="nexus-glass-card group cursor-pointer p-5 focus:outline-none focus:ring-2 focus:ring-[rgba(var(--accent-primary-rgb),0.55)] sm:p-6"
                    tiltMaxDeg={2.5}
                    onClick={() => setSelectedEntry(entry)}
                    role="button"
                    tabIndex={0}
                    data-cursor="pointer"
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedEntry(entry);
                      }
                    }}
                  >
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={[
                              "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px]",
                              style.badge,
                            ].join(" ")}
                          >
                            {style.icon}
                            <span>{entry.kind}</span>
                          </span>
                          <span className="font-mono text-xs text-[var(--text-muted)]">
                            {entry.organization}
                          </span>
                        </div>

                        <h3 className="font-display mt-2.5 text-base font-semibold text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-primary)] sm:text-lg">
                          {entry.title}
                        </h3>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 self-start">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedEntry(entry);
                          }}
                          className={[
                            "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-[11px] font-medium transition-colors",
                            hasCert
                              ? "border-[rgba(var(--accent-primary-rgb),0.45)] bg-[rgba(var(--accent-primary-rgb),0.14)] text-[var(--accent-tertiary)] hover:bg-[rgba(var(--accent-primary-rgb),0.24)]"
                              : "border-[var(--border-glass)] bg-white/[0.04] text-[var(--text-secondary)] hover:border-[rgba(var(--accent-secondary-rgb),0.5)] hover:text-white",
                          ].join(" ")}
                        >
                          <Eye className="h-3.5 w-3.5" />
                          <span>
                            {hasCert ? "View Certificate" : "View Milestone"}
                          </span>
                        </button>
                        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[var(--border-glass)] bg-black/35 px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)]">
                          <Calendar className="h-3.5 w-3.5 text-[var(--accent-secondary)]" />
                          {entry.date}
                        </span>
                      </div>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                      {entry.description}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-1.5">
                        {entry.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-[var(--border-glass)] bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {entry.verifyUrl && (
                        <a
                          href={entry.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--accent-primary)] underline decoration-[rgba(var(--accent-primary-rgb),0.45)] underline-offset-4 hover:text-[var(--accent-tertiary)]"
                        >
                          <ShieldCheck className="h-3.5 w-3.5" />
                          <span>Verify</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </SpotlightCard>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>

      {/* ===================================================================
          PIC-2 REFERENCE: GLOWING SERPENTINE MILESTONE & CERTIFICATE MODAL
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
              className="relative z-10 flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-3xl border border-[rgba(var(--accent-primary-rgb),0.36)] bg-[#080B12]/95 shadow-[0_32px_90px_-16px_rgba(0,0,0,0.95),0_0_50px_-12px_rgba(var(--accent-primary-rgb),0.35)]"
            >
              {/* Modal Top Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-glass)] bg-[#0D1421]/85 px-4 py-3.5 sm:px-6">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--accent-primary)]">
                    CREDENTIALS &amp; MILESTONES ROADMAP
                  </p>
                  <h3
                    id="certificate-modal-title"
                    className="font-display mt-0.5 text-sm font-bold text-[var(--text-primary)] sm:text-base"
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
                    aria-label="Close milestone roadmap"
                    onClick={() => setSelectedEntry(null)}
                    className="ml-1 flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-glass)] bg-white/[0.04] text-[var(--text-secondary)] hover:bg-white/[0.1] hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Split Content: Left Pic-2 Serpentine Node Path + Right Certificate/Telemetry Stage */}
              <div className="grid flex-1 grid-cols-1 overflow-y-auto lg:grid-cols-12 lg:overflow-hidden">
                {/* LEFT: Glowing Serpentine Circular Node Path (Pic-2 Pattern) */}
                <div className="relative overflow-y-auto border-b border-[var(--border-glass)] bg-[#060911] p-5 sm:p-6 lg:col-span-6 lg:border-r lg:border-b-0">
                  <div
                    aria-hidden="true"
                    className="bg-engineering-grid pointer-events-none absolute inset-0 opacity-60"
                  />

                  <div className="relative z-10">
                    <div className="mb-5 flex items-center justify-between">
                      <span className="rounded-full border border-[var(--border-glass)] bg-[#0D1421] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--accent-tertiary)]">
                        Interactive Milestone Path
                      </span>
                      <span className="font-mono text-[10px] text-[var(--text-muted)]">
                        {roadmapList.length} Milestones · Click any node
                      </span>
                    </div>

                    {/* Serpentine S-Curve Connected Nodes */}
                    <div className="space-y-6">
                      {/* Row 1 (Left -> Right) */}
                      <div className="relative flex items-start justify-between gap-2 px-1">
                        <div
                          aria-hidden="true"
                          className="absolute top-7 right-10 left-10 h-0.5 bg-gradient-to-r from-[#00D9FF] via-[#7865FF] to-[#00D9FF]/80 shadow-[0_0_12px_rgba(0,217,255,0.6)] sm:top-8"
                        />
                        {firstRow.map((item, i) => (
                          <div key={item.id} className="relative z-10 flex-1 flex justify-center">
                            {renderCircularNode(item, i)}
                          </div>
                        ))}
                      </div>

                      {/* Serpentine Turn Connector Down-Right -> Row 2 */}
                      <div className="relative -my-2 flex justify-end pr-8 sm:pr-12">
                        <div className="h-6 w-0.5 bg-gradient-to-b from-[#00D9FF] to-[#7865FF] shadow-[0_0_10px_rgba(120,101,255,0.75)]" />
                      </div>

                      {/* Row 2 */}
                      <div className="relative flex items-start justify-between gap-2 px-1">
                        <div
                          aria-hidden="true"
                          className="absolute top-7 right-10 left-10 h-0.5 bg-gradient-to-r from-[#7865FF] via-[#00D9FF] to-[#7865FF] shadow-[0_0_12px_rgba(120,101,255,0.6)] sm:top-8"
                        />
                        {secondRow.map((item, i) => (
                          <div key={item.id} className="relative z-10 flex-1 flex justify-center">
                            {renderCircularNode(item, i + 4)}
                          </div>
                        ))}
                      </div>

                      {/* Serpentine Turn Connector Down-Left -> Row 3 */}
                      {thirdRow.length > 0 && (
                        <>
                          <div className="relative -my-2 flex justify-start pl-8 sm:pl-12">
                            <div className="h-6 w-0.5 bg-gradient-to-b from-[#7865FF] to-[#00D9FF] shadow-[0_0_10px_rgba(0,217,255,0.75)]" />
                          </div>

                          <div className="relative flex items-start justify-around gap-2 px-6">
                            <div
                              aria-hidden="true"
                              className="absolute top-7 right-1/4 left-1/4 h-0.5 bg-gradient-to-r from-[#00D9FF] to-[#7865FF] shadow-[0_0_12px_rgba(0,217,255,0.5)] sm:top-8"
                            />
                            {thirdRow.map((item, i) => (
                              <div key={item.id} className="relative z-10 flex justify-center">
                                {renderCircularNode(item, i + 8)}
                              </div>
                            ))}
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* RIGHT: Mini Telemetry Strip + Certificate Image / Milestone Viewer */}
                <div className="flex flex-col justify-between overflow-y-auto p-5 sm:p-6 lg:col-span-6">
                  <div>
                    {/* Mini Telemetry Cards Row (Pic-2 top-right cards) */}
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                      <div className="rounded-xl border border-[var(--border-glass)] bg-[#0D1421] p-3">
                        <p className="font-mono text-[9px] uppercase tracking-wider text-[var(--text-subtle)]">
                          Category
                        </p>
                        <p className="mt-1 truncate font-mono text-xs font-semibold text-[var(--accent-primary)]">
                          {selectedEntry.kind}
                        </p>
                      </div>
                      <div className="rounded-xl border border-[var(--border-glass)] bg-[#0D1421] p-3">
                        <p className="font-mono text-[9px] uppercase tracking-wider text-[var(--text-subtle)]">
                          Timeline Date
                        </p>
                        <p className="mt-1 truncate font-mono text-xs font-semibold text-[var(--text-primary)]">
                          {selectedEntry.date}
                        </p>
                      </div>
                      <div className="rounded-xl border border-[var(--border-glass)] bg-[#0D1421] p-3">
                        <p className="font-mono text-[9px] uppercase tracking-wider text-[var(--text-subtle)]">
                          Status
                        </p>
                        <p className="mt-1 truncate font-mono text-xs font-semibold text-emerald-400">
                          {selectedEntry.certificateImage
                            ? "Certificate Verified"
                            : "Completed Milestone"}
                        </p>
                      </div>
                    </div>

                    {/* Main Certificate Scan OR Milestone Dossier */}
                    <div className="mt-4 overflow-hidden rounded-2xl border border-[var(--border-glass)] bg-[#0D1421]/85 p-4">
                      {selectedEntry.certificateImage ? (
                        <div className="flex flex-col items-center">
                          <Image
                            src={selectedEntry.certificateImage}
                            alt={selectedEntry.title}
                            width={1400}
                            height={1000}
                            unoptimized
                            className="h-auto max-h-[42vh] w-auto rounded-lg border border-white/10 object-contain shadow-2xl"
                          />
                        </div>
                      ) : (
                        <div className="space-y-3 py-4">
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(var(--accent-primary-rgb),0.4)] bg-[rgba(var(--accent-primary-rgb),0.12)] px-3 py-1 font-mono text-[11px] text-[var(--accent-primary)]">
                            <Sparkles className="h-3.5 w-3.5" />
                            Verified Engineering Milestone
                          </span>
                          <h4 className="font-display text-lg font-semibold text-white">
                            {selectedEntry.organization}
                          </h4>
                          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                            {selectedEntry.description}
                          </p>
                        </div>
                      )}

                      <div className="mt-4 border-t border-[var(--border-glass)] pt-3">
                        <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                          <strong className="text-[var(--text-primary)]">
                            {selectedEntry.organization}:
                          </strong>{" "}
                          {selectedEntry.description}
                        </p>
                        {selectedEntry.credentialId && (
                          <p className="mt-1.5 truncate font-mono text-[11px] text-[var(--accent-secondary)]">
                            Credential ID: {selectedEntry.credentialId}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Modal Action Footer */}
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-glass)] pt-4">
                    <div className="flex flex-wrap items-center gap-2.5">
                      {selectedEntry.verifyUrl && (
                        <a
                          href={selectedEntry.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-nexus-primary inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold"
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
                      ← / → nodes · Esc to close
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
