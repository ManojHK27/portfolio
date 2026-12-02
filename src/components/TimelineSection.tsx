"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Award,
  Briefcase,
  Calendar,
  CheckCircle2,
  Sparkles,
  Wrench,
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
 * Clean vertical timeline + full resume summary cards for Certifications,
 * Workshops & Participation, and Open-Source Internship Task.
 */
export function TimelineSection() {
  const [filter, setFilter] = useState<TimelineFilter>("All");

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

  return (
    <section id="experience" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <MotionReveal>
          <div className="mb-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-primary)]">
                03 / Experience, Certifications &amp; Workshops
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                Credentials &amp; Milestones
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[var(--text-muted)]">
                Open-source internship contribution, technical certifications,
                workshops, and academic participation from your resume.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 rounded-2xl border border-[var(--border-glass)] bg-[var(--bg-surface)] p-1.5">
              {filterOptions.map((option) => {
                const active = filter === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setFilter(option)}
                    className={[
                      "inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 font-mono text-xs transition-colors",
                      active
                        ? "border border-[rgba(var(--accent-primary-rgb),0.45)] bg-[rgba(var(--accent-primary-rgb),0.15)] text-[var(--text-primary)]"
                        : "text-[var(--text-muted)] hover:text-[var(--text-primary)]",
                    ].join(" ")}
                  >
                    <span>{option}</span>
                    <span className="rounded bg-black/35 px-1.5 py-0.5 text-[10px] text-[var(--accent-secondary)]">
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

                  <SpotlightCard className="p-5 sm:p-6" tiltMaxDeg={2.5}>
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

                        <h3 className="mt-2.5 text-base font-semibold text-[var(--text-primary)] sm:text-lg">
                          {entry.title}
                        </h3>
                      </div>

                      <span className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-lg border border-[var(--border-glass)] bg-black/35 px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)]">
                        <Calendar className="h-3.5 w-3.5 text-[var(--accent-secondary)]" />
                        {entry.date}
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                      {entry.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {entry.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-[var(--border-glass)] bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </SpotlightCard>
                </div>
              );
            })}
          </motion.div>
        </div>

        {/* Dedicated Resume Credentials Summary Grid (Always Visible) */}
        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-12">
          <MotionReveal className="lg:col-span-7" delay={0.05}>
            <SpotlightCard className="h-full p-6" tiltMaxDeg={3}>
              <div className="flex items-center justify-between border-b border-[var(--border-glass)] pb-3.5">
                <div className="flex items-center gap-2.5">
                  <Award className="h-4 w-4 text-[var(--accent-tertiary)]" />
                  <h3 className="text-base font-semibold text-[var(--text-primary)]">
                    Certifications
                  </h3>
                </div>
                <span className="rounded-full border border-[rgba(var(--accent-tertiary-rgb),0.35)] bg-[rgba(var(--accent-tertiary-rgb),0.1)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--accent-tertiary)]">
                  {portfolioData.certifications.length} Verified
                </span>
              </div>

              <ul className="mt-4 space-y-3">
                {portfolioData.certifications.map((cert) => (
                  <li
                    key={cert.id}
                    className="flex items-start gap-2.5 rounded-xl border border-[var(--border-glass)] bg-black/25 p-3.5"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-tertiary)]" />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-[var(--text-primary)]">
                        {cert.title}
                      </p>
                      <p className="mt-0.5 font-mono text-xs text-[var(--text-muted)]">
                        {cert.issuer}
                        {cert.date ? ` · ${cert.date}` : ""}
                        {cert.details ? ` · ${cert.details}` : ""}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </MotionReveal>

          <MotionReveal className="lg:col-span-5" delay={0.1}>
            <SpotlightCard className="h-full p-6" tiltMaxDeg={3}>
              <div className="flex items-center justify-between border-b border-[var(--border-glass)] pb-3.5">
                <div className="flex items-center gap-2.5">
                  <Sparkles className="h-4 w-4 text-[var(--accent-secondary)]" />
                  <h3 className="text-base font-semibold text-[var(--text-primary)]">
                    Workshops &amp; Participation
                  </h3>
                </div>
                <span className="rounded-full border border-[rgba(var(--accent-secondary-rgb),0.35)] bg-[rgba(var(--accent-secondary-rgb),0.1)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--accent-secondary)]">
                  {portfolioData.workshops.length} Entries
                </span>
              </div>

              <ul className="mt-4 space-y-3">
                {portfolioData.workshops.map((ws) => (
                  <li
                    key={ws.id}
                    className="rounded-xl border border-[var(--border-glass)] bg-black/25 p-3.5"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <p className="text-sm font-medium text-[var(--text-primary)]">
                        {ws.title}
                      </p>
                      <span className="rounded border border-[var(--border-glass)] bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-[var(--accent-secondary)]">
                        {ws.date}
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-xs text-[var(--accent-primary)]">
                      {ws.organizer}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                      {ws.description}
                    </p>
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
