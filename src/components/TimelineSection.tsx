"use client";

import React, { useMemo, useState } from "react";
import { Award, Briefcase, Calendar, Sparkles, Wrench } from "lucide-react";
import { portfolioData, type TimelineEntry } from "@/data/portfolio";
import { MotionReveal } from "./MotionReveal";
import { SpotlightCard } from "./SpotlightCard";

type TimelineFilter = "All" | TimelineEntry["kind"];

const KIND_STYLES: Record<
  TimelineEntry["kind"],
  { badge: string; icon: React.ReactNode; dot: string }
> = {
  "Internship Task": {
    badge: "border-cyan-400/35 bg-cyan-400/10 text-cyan-300",
    icon: <Briefcase className="h-3.5 w-3.5" />,
    dot: "bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.8)]",
  },
  Workshop: {
    badge: "border-indigo-400/35 bg-indigo-400/10 text-indigo-300",
    icon: <Wrench className="h-3.5 w-3.5" />,
    dot: "bg-indigo-400 shadow-[0_0_12px_rgba(99,102,241,0.8)]",
  },
  Certification: {
    badge: "border-emerald-400/35 bg-emerald-400/10 text-emerald-300",
    icon: <Award className="h-3.5 w-3.5" />,
    dot: "bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.75)]",
  },
  Participation: {
    badge: "border-amber-400/35 bg-amber-400/10 text-amber-300",
    icon: <Sparkles className="h-3.5 w-3.5" />,
    dot: "bg-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.75)]",
  },
};

/**
 * Clean vertical timeline for Open-Source Internship Task, Workshops, Certifications & Participation.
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

  return (
    <section id="experience" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <MotionReveal>
          <div className="mb-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-400">
                03 / Experience, Certifications &amp; Workshops
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
                Credentials &amp; Milestones
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-zinc-400">
                Open-source internship contribution, technical certifications,
                workshops, and academic participation.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 rounded-2xl border border-white/[0.08] bg-[#121215] p-1.5">
              {filterOptions.map((option) => {
                const active = filter === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setFilter(option)}
                    className={[
                      "rounded-xl px-3 py-1.5 font-mono text-xs transition-colors",
                      active
                        ? "bg-white/[0.1] text-cyan-200 border border-cyan-400/30"
                        : "text-zinc-400 hover:text-zinc-200",
                    ].join(" ")}
                  >
                    {option}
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
            className="absolute top-2 bottom-2 left-2 w-px bg-gradient-to-b from-cyan-400/60 via-indigo-500/40 to-transparent sm:left-4"
          />

          <div className="space-y-5">
            {entries.map((entry, idx) => {
              const style = KIND_STYLES[entry.kind];
              return (
                <MotionReveal key={entry.id} delay={idx * 0.04}>
                  <div className="relative">
                    {/* Timeline Node Dot */}
                    <span
                      aria-hidden="true"
                      className={[
                        "absolute top-7 -left-[21px] h-3 w-3 rounded-full ring-4 ring-[#09090B] sm:-left-[29px]",
                        style.dot,
                      ].join(" ")}
                    />

                    <SpotlightCard className="p-5 sm:p-6">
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
                            <span className="font-mono text-xs text-zinc-400">
                              {entry.organization}
                            </span>
                          </div>

                          <h3 className="mt-2.5 text-base font-semibold text-zinc-100 sm:text-lg">
                            {entry.title}
                          </h3>
                        </div>

                        <span className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-lg border border-white/[0.08] bg-black/35 px-2.5 py-1 font-mono text-xs text-zinc-300">
                          <Calendar className="h-3.5 w-3.5 text-cyan-400" />
                          {entry.date}
                        </span>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                        {entry.description}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {entry.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-zinc-400"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </SpotlightCard>
                  </div>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
