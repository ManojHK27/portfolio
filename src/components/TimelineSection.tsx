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

/**
 * Filterable Credentials & Milestones vertical timeline with interactive
 * Certificate Preview Modal linking directly to uploaded certificate images & verification URLs.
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

  const entriesWithCertificates = useMemo(
    () => portfolioData.timeline.filter((item) => Boolean(item.certificateImage)),
    []
  );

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

  const cycleCertificate = useCallback(
    (direction: -1 | 1) => {
      if (!selectedEntry || entriesWithCertificates.length === 0) return;
      const idx = entriesWithCertificates.findIndex(
        (item) => item.id === selectedEntry.id
      );
      if (idx === -1) return;
      const next =
        (idx + direction + entriesWithCertificates.length) %
        entriesWithCertificates.length;
      setSelectedEntry(entriesWithCertificates[next]);
    },
    [entriesWithCertificates, selectedEntry]
  );

  useEffect(() => {
    if (!selectedEntry) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedEntry(null);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        cycleCertificate(-1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        cycleCertificate(1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedEntry, cycleCertificate]);

  return (
    <section id="experience" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="nexus-divider mb-14" />

        <MotionReveal>
          <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-xs tracking-[0.22em] uppercase text-[var(--accent-primary)]">
                06 // Experience &amp; Certifications
              </p>
              <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
                Credentials &amp; Milestones
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-[var(--text-muted)]">
                Click any verified credential card to open the high-resolution
                certificate preview and verification details.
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

        {/* Vertical Timeline (keyed by filter so tab changes animate cleanly and never get stuck hidden) */}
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
                    className={[
                      "p-5 sm:p-6",
                      hasCert
                        ? "group cursor-pointer focus:outline-none focus:ring-2 focus:ring-[rgba(var(--accent-tertiary-rgb),0.55)]"
                        : "",
                    ].join(" ")}
                    tiltMaxDeg={2.5}
                    onClick={hasCert ? () => setSelectedEntry(entry) : undefined}
                    role={hasCert ? "button" : undefined}
                    tabIndex={hasCert ? 0 : undefined}
                    data-cursor={hasCert ? "pointer" : undefined}
                    onKeyDown={
                      hasCert
                        ? (e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              setSelectedEntry(entry);
                            }
                          }
                        : undefined
                    }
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

                        <h3 className="mt-2.5 text-base font-semibold text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-secondary)] sm:text-lg">
                          {entry.title}
                        </h3>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 self-start">
                        {hasCert && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedEntry(entry);
                            }}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-[rgba(var(--accent-tertiary-rgb),0.4)] bg-[rgba(var(--accent-tertiary-rgb),0.12)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--accent-tertiary)] transition-colors hover:bg-[rgba(var(--accent-tertiary-rgb),0.25)]"
                          >
                            <Eye className="h-3.5 w-3.5" />
                            <span>View Certificate</span>
                          </button>
                        )}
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
                          className="inline-flex items-center gap-1 font-mono text-[11px] text-blue-400 underline decoration-blue-400/50 underline-offset-4 hover:text-blue-300"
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

      {/* Certificate Lightbox Preview Modal */}
      <AnimatePresence>
        {selectedEntry && selectedEntry.certificateImage && (
          <div
            className="no-print fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedEntry(null)}
              className="fixed inset-0 bg-black/85 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              className="relative z-10 flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[var(--border-glass-hover)] bg-[var(--bg-surface)] shadow-2xl"
            >
              {/* Modal Header */}
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border-glass)] px-5 py-4">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-[rgba(var(--accent-tertiary-rgb),0.35)] bg-[rgba(var(--accent-tertiary-rgb),0.12)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--accent-tertiary)]">
                      {selectedEntry.kind}
                    </span>
                    <span className="font-mono text-xs text-[var(--text-muted)]">
                      {selectedEntry.organization} · {selectedEntry.date}
                    </span>
                  </div>
                  <h3
                    id="certificate-modal-title"
                    className="mt-1.5 text-base font-semibold text-[var(--text-primary)] sm:text-lg"
                  >
                    {selectedEntry.title}
                  </h3>
                  {selectedEntry.credentialId && (
                    <p className="mt-1 truncate font-mono text-[11px] text-[var(--text-muted)]">
                      Credential ID: {selectedEntry.credentialId}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => cycleCertificate(-1)}
                    aria-label="Previous certificate"
                    className="inline-flex h-8 items-center gap-1 rounded-lg border border-[var(--border-glass)] bg-white/[0.03] px-2.5 font-mono text-[11px] text-[var(--text-secondary)] hover:border-[rgba(var(--accent-primary-rgb),0.45)] hover:text-[var(--text-primary)]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Prev</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => cycleCertificate(1)}
                    aria-label="Next certificate"
                    className="inline-flex h-8 items-center gap-1 rounded-lg border border-[var(--border-glass)] bg-white/[0.03] px-2.5 font-mono text-[11px] text-[var(--text-secondary)] hover:border-[rgba(var(--accent-primary-rgb),0.45)] hover:text-[var(--text-primary)]"
                  >
                    <span className="hidden sm:inline">Next</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Close certificate preview"
                    onClick={() => setSelectedEntry(null)}
                    className="ml-1 flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-glass)] bg-white/[0.04] text-[var(--text-secondary)] hover:bg-white/[0.1] hover:text-[var(--text-primary)]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Certificate Image Stage */}
              <div className="flex flex-1 items-center justify-center overflow-auto bg-black/60 p-4 sm:p-6">
                <Image
                  src={selectedEntry.certificateImage}
                  alt={selectedEntry.title}
                  width={1400}
                  height={1000}
                  unoptimized
                  className="h-auto max-h-[64vh] w-auto rounded-lg border border-white/10 object-contain shadow-2xl"
                />
              </div>

              {/* Modal Footer */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-glass)] px-5 py-3.5">
                <div className="flex flex-wrap items-center gap-3">
                  {selectedEntry.verifyUrl && (
                    <a
                      href={selectedEntry.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-blue-500/40 bg-blue-500/15 px-3.5 py-2 text-xs font-medium text-blue-300 underline decoration-blue-400/50 underline-offset-4 hover:bg-blue-500/25"
                    >
                      <ShieldCheck className="h-4 w-4" />
                      <span>Verify Official Credential</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  <a
                    href={selectedEntry.certificateImage}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-glass)] bg-white/[0.04] px-3.5 py-2 font-mono text-xs text-[var(--text-secondary)] hover:border-[rgba(var(--accent-primary-rgb),0.45)] hover:text-[var(--text-primary)]"
                  >
                    <ExternalLink className="h-3.5 w-3.5 text-[var(--accent-secondary)]" />
                    <span>Open Full Image</span>
                  </a>
                </div>

                <span className="font-mono text-[10px] text-[var(--text-subtle)]">
                  Use ← / → keys · Esc to close
                </span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
