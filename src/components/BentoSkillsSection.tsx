"use client";

import React, { useMemo } from "react";
import {
  ArrowDownRight,
  Compass,
  Cpu,
  Globe,
  GraduationCap,
  Play,
  Sparkles,
  Target,
  X,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { MotionReveal } from "./MotionReveal";
import { SpotlightCard } from "./SpotlightCard";

interface BentoSkillsSectionProps {
  selectedSkill: string | null;
  hoveredSkill: string | null;
  onSelectSkill: (skill: string | null) => void;
  onHoverSkill: (skill: string | null) => void;
  matchingProjectCount: number;
}

/**
 * Cerbo-inspired Asymmetric 2x2 Bento Grid (42%/58% and 58%/42% proportions)
 * with centered cobalt-blue eyebrow pill, embedded micro-UI mockups,
 * selective white text highlights, and Skill-Tag Constellation.
 */
export function BentoSkillsSection({
  selectedSkill,
  hoveredSkill,
  onSelectSkill,
  onHoverSkill,
  matchingProjectCount,
}: BentoSkillsSectionProps) {
  const activeSkill = hoveredSkill ?? selectedSkill;
  const { personal, education, skillGroups } = portfolioData;

  const isSkillMatchedInProjects = (skillName: string) =>
    portfolioData.projects.some(
      (project) =>
        project.techStack.some(
          (t) => t.toLowerCase() === skillName.toLowerCase()
        ) ||
        project.relatedSkills.some(
          (s) => s.toLowerCase() === skillName.toLowerCase()
        )
    );

  const connectedSkills = useMemo(() => {
    const connected = new Set<string>();
    if (!activeSkill) return connected;
    const lower = activeSkill.toLowerCase();

    portfolioData.projects.forEach((project) => {
      const allTags = [...project.techStack, ...project.relatedSkills];
      const matches = allTags.some((t) => t.toLowerCase() === lower);
      if (matches) {
        allTags.forEach((t) => {
          if (t.toLowerCase() !== lower) {
            connected.add(t.toLowerCase());
          }
        });
      }
    });

    return connected;
  }, [activeSkill]);

  return (
    <section id="skills" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Centered Cerbo Section Header */}
        <MotionReveal>
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="pill-cerbo-eyebrow inline-block rounded-full px-3.5 py-1 font-mono text-[11px] font-semibold tracking-wide">
              Skills &amp; Foundation
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-5xl">
              Sharpened for real-world engineering
            </h2>
            <p className="mt-3 text-sm text-[var(--text-muted)]">
              Hover or click any skill pill below to illuminate{" "}
              <span className="font-medium text-[var(--text-primary)]">
                connected stack technologies
              </span>{" "}
              and matching projects.
            </p>
          </div>
        </MotionReveal>

        {/* Asymmetric 2x2 Bento Grid (Row 1: 5/7, Row 2: 7/5) */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* ROW 1 LEFT (42% / 5 cols): Education & Academic Progression */}
          <MotionReveal className="lg:col-span-5" delay={0.05}>
            <SpotlightCard className="flex h-full flex-col justify-between p-6 sm:p-7">
              <div>
                <div className="flex items-center justify-between border-b border-[var(--border-glass)] pb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[rgba(var(--accent-secondary-rgb),0.4)] bg-[rgba(var(--accent-secondary-rgb),0.12)] text-[var(--accent-secondary)]">
                      <GraduationCap className="h-4 w-4" />
                    </div>
                    <h3 className="text-base font-semibold text-[var(--text-primary)]">
                      Education
                    </h3>
                  </div>
                  <span className="rounded-full border border-[var(--border-glass)] bg-black/30 px-2.5 py-0.5 font-mono text-[11px] text-[var(--accent-tertiary)]">
                    2024 – 2028
                  </span>
                </div>

                <div className="mt-5 space-y-3.5">
                  {education.map((edu, index) => (
                    <div
                      key={edu.id}
                      className={[
                        "rounded-xl border p-4 transition-colors",
                        index === 0
                          ? "border-[rgba(var(--accent-primary-rgb),0.4)] bg-[rgba(var(--accent-primary-rgb),0.06)]"
                          : "border-[var(--border-glass)] bg-black/25",
                      ].join(" ")}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <h4 className="text-sm font-semibold text-[var(--text-primary)]">
                          {edu.degree}
                        </h4>
                        <span className="rounded-full border border-[var(--border-glass)] bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-[var(--text-primary)]">
                          {edu.periodOrStatus}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[var(--text-muted)]">
                        {edu.institution}
                      </p>
                      <p className="mt-2 font-mono text-xs text-[var(--accent-tertiary)]">
                        {edu.scoreOrDetail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <p className="mt-5 border-t border-[var(--border-glass)] pt-4 text-xs leading-relaxed text-[var(--text-muted)]">
                Consistent academic track record with{" "}
                <span className="font-medium text-[var(--text-primary)]">
                  92.66% in 2nd PU
                </span>{" "}
                and{" "}
                <span className="font-medium text-[var(--text-primary)]">
                  93.12% in 10th SSLC
                </span>
                .
              </p>
            </SpotlightCard>
          </MotionReveal>

          {/* ROW 1 RIGHT (58% / 7 cols): Interactive Skills Matrix + Cerbo Scrubber Micro-UI */}
          <MotionReveal className="lg:col-span-7" delay={0.08}>
            <SpotlightCard className="h-full p-6 sm:p-7" enableTilt={false}>
              {/* Cerbo-style embedded micro-UI status bar at top */}
              <div className="mb-5 rounded-xl border border-[var(--border-glass)] bg-black/40 p-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--accent-primary)] text-white">
                      <Play className="h-3 w-3 fill-current" />
                    </span>
                    <span className="font-mono text-xs text-[var(--text-primary)]">
                      {activeSkill
                        ? `Active filter: ${activeSkill}`
                        : "Interactive Skills Matrix"}
                    </span>
                  </div>

                  {/* Fixed-height status slot (zero vertical layout shift) */}
                  <div className="flex h-7 shrink-0 items-center">
                    {selectedSkill ? (
                      <div className="flex items-center gap-2">
                        <a
                          href="#projects"
                          className="inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-[rgba(var(--accent-tertiary-rgb),0.4)] bg-[rgba(var(--accent-tertiary-rgb),0.12)] px-3 py-1 font-mono text-[11px] text-[var(--accent-tertiary)] transition-colors hover:bg-[rgba(var(--accent-tertiary-rgb),0.2)]"
                        >
                          <span>
                            {matchingProjectCount} project
                            {matchingProjectCount === 1 ? "" : "s"}
                          </span>
                          <ArrowDownRight className="h-3 w-3" />
                        </a>
                        <button
                          type="button"
                          onClick={() => onSelectSkill(null)}
                          className="inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-[var(--border-glass)] bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)] hover:bg-white/[0.08]"
                        >
                          <X className="h-3 w-3" />
                          <span>Clear</span>
                        </button>
                      </div>
                    ) : activeSkill && connectedSkills.size > 0 ? (
                      <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[rgba(var(--accent-primary-rgb),0.45)] bg-[rgba(var(--accent-primary-rgb),0.12)] px-3 py-1 font-mono text-[11px] text-[var(--text-primary)]">
                        <Sparkles className="h-3 w-3 text-[var(--accent-primary)]" />
                        <span>{connectedSkills.size} linked skills</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center whitespace-nowrap rounded-full border border-[var(--border-glass)] bg-white/[0.02] px-3 py-1 font-mono text-[11px] text-[var(--text-subtle)]">
                        Hover or click a skill
                      </span>
                    )}
                  </div>
                </div>

                {/* Scrubber progress track */}
                <div className="mt-3 flex items-center gap-3 font-mono text-[10px] text-[var(--text-subtle)]">
                  <span>00:00</span>
                  <div className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-white/[0.08]">
                    <div
                      className="h-full rounded-full bg-[var(--accent-primary)] transition-all duration-300"
                      style={{
                        width: selectedSkill
                          ? "100%"
                          : activeSkill
                            ? "68%"
                            : "28%",
                      }}
                    />
                  </div>
                  <span>{portfolioData.projects.length} projects</span>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {skillGroups.map((group) => (
                  <div
                    key={group.id}
                    className="rounded-xl border border-[var(--border-glass)] bg-black/25 p-4"
                  >
                    <div className="mb-3 flex items-center justify-between">
                      <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]">
                        {group.title}
                      </h4>
                      <Cpu className="h-3.5 w-3.5 text-[var(--accent-secondary)]" />
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {group.items.map((item) => {
                        const isSelected = selectedSkill === item.name;
                        const isActive = activeSkill === item.name;
                        const isConnected = connectedSkills.has(
                          item.name.toLowerCase()
                        );
                        const hasProjects = isSkillMatchedInProjects(item.name);

                        return (
                          <button
                            key={item.name}
                            type="button"
                            onClick={() => {
                              const next = isSelected ? null : item.name;
                              onSelectSkill(next);
                              if (next) {
                                document
                                  .getElementById("projects")
                                  ?.scrollIntoView({ behavior: "smooth" });
                              }
                            }}
                            onMouseEnter={() => onHoverSkill(item.name)}
                            onMouseLeave={() => onHoverSkill(null)}
                            className={[
                              "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs transition-all duration-200",
                              isSelected
                                ? "border-[var(--accent-primary)] bg-[var(--accent-primary)] font-semibold text-white shadow-[0_0_18px_-4px_rgba(var(--accent-primary-rgb),0.75)]"
                                : isActive
                                  ? "border-[var(--accent-primary)] bg-[rgba(var(--accent-primary-rgb),0.18)] text-[var(--text-primary)]"
                                  : isConnected
                                    ? "border-[var(--accent-tertiary)] bg-[rgba(var(--accent-tertiary-rgb),0.14)] text-[var(--text-primary)]"
                                    : activeSkill
                                      ? "border-[var(--border-glass)] bg-[var(--bg-surface-elevated)] text-[var(--text-muted)] opacity-55"
                                      : "border-[var(--border-glass)] bg-[var(--bg-surface-elevated)] text-[var(--text-secondary)] hover:border-[var(--border-glass-hover)] hover:text-[var(--text-primary)]",
                            ].join(" ")}
                          >
                            <span>{item.name}</span>
                            {hasProjects && (
                              <span
                                className="h-1.5 w-1.5 rounded-full"
                                style={{
                                  backgroundColor: isSelected
                                    ? "#ffffff"
                                    : isConnected
                                      ? "var(--accent-tertiary)"
                                      : "var(--accent-primary)",
                                }}
                                title="Linked to portfolio projects"
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </MotionReveal>

          {/* ROW 2 LEFT (58% / 7 cols): Interests & Embedded Stack Monitor */}
          <MotionReveal className="lg:col-span-7" delay={0.12}>
            <SpotlightCard className="flex h-full flex-col justify-between p-6 sm:p-7">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[rgba(var(--accent-tertiary-rgb),0.35)] bg-[rgba(var(--accent-tertiary-rgb),0.12)] text-[var(--accent-tertiary)]">
                      <Compass className="h-4 w-4" />
                    </div>
                    <h3 className="text-base font-semibold text-[var(--text-primary)]">
                      Core Interests &amp; Applied Stack
                    </h3>
                  </div>
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">
                    End-to-End Delivery
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                  Focused on{" "}
                  <span className="font-medium text-[var(--text-primary)]">
                    Software Development, Artificial Intelligence, and Cloud
                    &amp; DevOps
                  </span>
                  —building practical tools from REST APIs to desktop automation
                  with{" "}
                  <span className="font-medium text-[var(--text-primary)]">
                    real-world problem solving
                  </span>
                  .
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {personal.interests.map((interest) => (
                    <span
                      key={interest}
                      className="rounded-full border border-[var(--border-glass)] bg-black/30 px-3.5 py-1.5 text-xs font-medium text-[var(--text-primary)]"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>

              {/* Cerbo-style embedded dark monitor card at bottom */}
              <div className="mt-6 grid gap-3 rounded-2xl border border-[var(--border-glass)] bg-black/45 p-4 sm:grid-cols-3">
                <div className="rounded-xl border border-[var(--border-glass)] bg-[var(--bg-surface)] p-3">
                  <p className="font-mono text-[11px] font-semibold text-[var(--accent-primary)]">
                    Backend &amp; APIs
                  </p>
                  <p className="mt-1 text-xs text-[var(--text-muted)]">
                    Spring Boot, Flask, Java Servlets, REST APIs
                  </p>
                </div>
                <div className="rounded-xl border border-[var(--border-glass)] bg-[var(--bg-surface)] p-3">
                  <p className="font-mono text-[11px] font-semibold text-[var(--accent-tertiary)]">
                    Data &amp; AI
                  </p>
                  <p className="mt-1 text-xs text-[var(--text-muted)]">
                    Python, ML, MySQL, H2 Database, SQL
                  </p>
                </div>
                <div className="rounded-xl border border-[var(--border-glass)] bg-[var(--bg-surface)] p-3">
                  <p className="font-mono text-[11px] font-semibold text-[var(--accent-secondary)]">
                    DevOps &amp; Tooling
                  </p>
                  <p className="mt-1 text-xs text-[var(--text-muted)]">
                    Python CLI automation, Git &amp; GitHub, AWS (Learning)
                  </p>
                </div>
              </div>
            </SpotlightCard>
          </MotionReveal>

          {/* ROW 2 RIGHT (42% / 5 cols): Career Goal & Spoken Languages */}
          <MotionReveal className="lg:col-span-5" delay={0.15}>
            <SpotlightCard className="flex h-full flex-col justify-between p-6 sm:p-7">
              {/* Tilted Cerbo credential visual card */}
              <div className="relative mb-5 overflow-hidden rounded-2xl border border-[var(--border-glass)] bg-black/40 p-5">
                <div className="-rotate-1 rounded-xl border border-[rgba(var(--accent-primary-rgb),0.45)] bg-[var(--bg-surface-elevated)] p-4 shadow-xl">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--accent-primary)]">
                      <Target className="h-3.5 w-3.5" />
                      CAREER OBJECTIVE
                    </span>
                    <span className="h-2 w-2 rounded-full bg-[var(--accent-tertiary)]" />
                  </div>
                  <p className="mt-2.5 text-sm font-medium leading-relaxed text-[var(--text-primary)]">
                    {personal.careerGoals}
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-base font-semibold text-[var(--text-primary)]">
                  Communication &amp; Collaboration
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                  Ready to contribute effectively in{" "}
                  <span className="font-medium text-[var(--text-primary)]">
                    hackathons and engineering teams
                  </span>
                  , fluent across three languages.
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[var(--border-glass)] pt-4">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--text-muted)]">
                    <Globe className="h-3.5 w-3.5 text-[var(--accent-tertiary)]" />
                    Spoken:
                  </span>
                  {personal.spokenLanguages.map((lang) => (
                    <span
                      key={lang}
                      className="rounded-full border border-[var(--border-glass)] bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-primary)]"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
