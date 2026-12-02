"use client";

import React, { useMemo } from "react";
import {
  ArrowDownRight,
  Compass,
  Cpu,
  Globe,
  GraduationCap,
  Layers,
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
 * Asymmetric Bento Grid combining Education, Career Goals, Interests, and an Interactive Skills Matrix.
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

  // Skill-Tag Constellation: find all skills that share projects with `activeSkill`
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
        <MotionReveal>
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-primary)]">
                01 / Bento Overview &amp; Skills Matrix
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                Engineering Foundation
              </h2>
            </div>
            <p className="max-w-md text-sm text-[var(--text-muted)]">
              Hover or click any skill pill below to jump to and highlight the
              projects where it is applied.
            </p>
          </div>
        </MotionReveal>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Card 1: Interactive Skills Matrix (tilt disabled on this dense pill container to prevent cursor jitter) */}
          <MotionReveal className="lg:col-span-7" delay={0.05}>
            <SpotlightCard className="h-full p-6 sm:p-7" enableTilt={false}>
              <div className="flex flex-col gap-3 border-b border-[var(--border-glass)] pb-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex min-w-0 items-center gap-2.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[rgba(var(--accent-primary-rgb),0.35)] bg-[rgba(var(--accent-primary-rgb),0.12)] text-[var(--accent-primary)]">
                    <Cpu className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-base font-semibold text-[var(--text-primary)]">
                      Interactive Skills Matrix
                    </h3>
                    <p className="truncate font-mono text-xs text-[var(--text-muted)]">
                      Select a skill to cross-highlight related projects
                    </p>
                  </div>
                </div>

                {/* Fixed-height status slot so hovering skill pills never shifts vertical layout */}
                <div className="flex h-7 shrink-0 items-center justify-start sm:justify-end">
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
                    <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[rgba(var(--accent-secondary-rgb),0.35)] bg-[rgba(var(--accent-secondary-rgb),0.1)] px-3 py-1 font-mono text-[11px] text-[var(--accent-secondary)]">
                      <Sparkles className="h-3 w-3" />
                      <span>{connectedSkills.size} linked skills</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center whitespace-nowrap rounded-full border border-[var(--border-glass)] bg-white/[0.02] px-3 py-1 font-mono text-[11px] text-[var(--text-subtle)]">
                      Hover or click a skill
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                {skillGroups.map((group) => (
                  <div
                    key={group.id}
                    className="rounded-xl border border-[var(--border-glass)] bg-black/25 p-4"
                  >
                    <div className="mb-3">
                      <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-secondary)]">
                        {group.title}
                      </h4>
                      <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                        {group.subtitle}
                      </p>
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
                              "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-xs transition-all duration-200",
                              isSelected
                                ? "border-[var(--accent-tertiary)] bg-[rgba(var(--accent-tertiary-rgb),0.2)] text-[var(--text-primary)] shadow-[0_0_18px_-4px_rgba(var(--accent-tertiary-rgb),0.65)]"
                                : isActive
                                  ? "border-[rgba(var(--accent-primary-rgb),0.7)] bg-[rgba(var(--accent-primary-rgb),0.18)] text-[var(--text-primary)] shadow-[0_0_16px_-4px_rgba(var(--accent-primary-rgb),0.5)]"
                                  : isConnected
                                    ? "border-[rgba(var(--accent-secondary-rgb),0.6)] bg-[rgba(var(--accent-secondary-rgb),0.12)] text-[var(--accent-secondary)] shadow-[0_0_14px_-5px_rgba(var(--accent-secondary-rgb),0.45)]"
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
                                  backgroundColor: isActive
                                    ? "var(--accent-tertiary)"
                                    : isConnected
                                      ? "var(--accent-secondary)"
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

          {/* Card 2: Education Bento Card */}
          <MotionReveal className="lg:col-span-5" delay={0.1}>
            <SpotlightCard className="h-full p-6 sm:p-7">
              <div className="flex items-center gap-2.5 border-b border-[var(--border-glass)] pb-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[rgba(var(--accent-secondary-rgb),0.35)] bg-[rgba(var(--accent-secondary-rgb),0.12)] text-[var(--accent-secondary)]">
                  <GraduationCap className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-[var(--text-primary)]">
                    Education
                  </h3>
                  <p className="font-mono text-xs text-[var(--text-muted)]">
                    Academic progression &amp; milestones
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-4">
                {education.map((edu, index) => (
                  <div
                    key={edu.id}
                    className={[
                      "rounded-xl border p-4 transition-colors",
                      index === 0
                        ? "border-[rgba(var(--accent-primary-rgb),0.3)] bg-[linear-gradient(135deg,rgba(var(--accent-primary-rgb),0.1),rgba(var(--accent-secondary-rgb),0.05))]"
                        : "border-[var(--border-glass)] bg-black/25",
                    ].join(" ")}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <h4 className="text-sm font-semibold text-[var(--text-primary)]">
                        {edu.degree}
                      </h4>
                      <span className="rounded-full border border-[var(--border-glass)] bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] text-[var(--accent-secondary)]">
                        {edu.periodOrStatus}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-[var(--text-secondary)]">
                      {edu.institution}
                    </p>
                    <p className="mt-2 font-mono text-xs text-[var(--accent-tertiary)]">
                      {edu.scoreOrDetail}
                    </p>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </MotionReveal>

          {/* Card 3: Career Goals */}
          <MotionReveal className="lg:col-span-5" delay={0.12}>
            <SpotlightCard className="h-full p-6">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[rgba(var(--accent-primary-rgb),0.35)] bg-[rgba(var(--accent-primary-rgb),0.12)] text-[var(--accent-primary)]">
                  <Target className="h-4 w-4" />
                </div>
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                  Career Goal
                </h3>
              </div>
              <p className="mt-3.5 text-sm leading-relaxed text-[var(--text-muted)]">
                {personal.careerGoals}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[var(--border-glass)] pt-4">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--text-muted)]">
                  <Globe className="h-3.5 w-3.5 text-[var(--accent-tertiary)]" />
                  Languages Spoken:
                </span>
                {personal.spokenLanguages.map((lang) => (
                  <span
                    key={lang}
                    className="rounded-md border border-[var(--border-glass)] bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-[var(--text-primary)]"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          </MotionReveal>

          {/* Card 4: Interests & Engineering Focus */}
          <MotionReveal className="lg:col-span-7" delay={0.15}>
            <SpotlightCard className="h-full p-6">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[rgba(var(--accent-tertiary-rgb),0.35)] bg-[rgba(var(--accent-tertiary-rgb),0.12)] text-[var(--accent-tertiary)]">
                    <Compass className="h-4 w-4" />
                  </div>
                  <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                    Core Interests &amp; Exploration
                  </h3>
                </div>
                <span className="hidden items-center gap-1 font-mono text-[11px] text-[var(--text-muted)] sm:inline-flex">
                  <Layers className="h-3.5 w-3.5 text-[var(--accent-secondary)]" />
                  End-to-End Systems
                </span>
              </div>

              <div className="mt-4 flex flex-wrap gap-2.5">
                {personal.interests.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-xl border border-[var(--border-glass)] bg-black/30 px-3.5 py-2 text-xs font-medium text-[var(--text-primary)]"
                  >
                    {interest}
                  </span>
                ))}
              </div>

              <div className="mt-5 grid gap-3 border-t border-[var(--border-glass)] pt-4 sm:grid-cols-3">
                <div className="rounded-xl border border-[var(--border-glass)] bg-black/25 p-3">
                  <p className="font-mono text-[11px] text-[var(--accent-primary)]">
                    Backend &amp; APIs
                  </p>
                  <p className="mt-1 text-xs text-[var(--text-muted)]">
                    Spring Boot, Flask, Java Servlets, REST APIs
                  </p>
                </div>
                <div className="rounded-xl border border-[var(--border-glass)] bg-black/25 p-3">
                  <p className="font-mono text-[11px] text-[var(--accent-secondary)]">
                    Data &amp; AI
                  </p>
                  <p className="mt-1 text-xs text-[var(--text-muted)]">
                    Python, ML, MySQL, H2 Database, SQL
                  </p>
                </div>
                <div className="rounded-xl border border-[var(--border-glass)] bg-black/25 p-3">
                  <p className="font-mono text-[11px] text-[var(--accent-tertiary)]">
                    DevOps &amp; Tooling
                  </p>
                  <p className="mt-1 text-xs text-[var(--text-muted)]">
                    Python CLI automation, Git &amp; GitHub, AWS (Learning)
                  </p>
                </div>
              </div>
            </SpotlightCard>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
