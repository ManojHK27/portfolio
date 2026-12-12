"use client";

import React, { useMemo } from "react";
import {
  Cloud,
  Code2,
  Compass,
  Database,
  Globe,
  GraduationCap,
  Layers,
  Server,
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

interface DashboardGroup {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  skills: string[];
}

/**
 * NEXUS Section 01 (Editorial About & Academic Timeline) + Section 02 (Interactive Skills Dashboard).
 * Preserves all verified portfolio content with zero invented skill percentages.
 */
export function BentoSkillsSection({
  selectedSkill,
  hoveredSkill,
  onSelectSkill,
  onHoverSkill,
  matchingProjectCount,
}: BentoSkillsSectionProps) {
  const activeSkill = hoveredSkill ?? selectedSkill;
  const { personal, education } = portfolioData;

  const dashboardGroups: DashboardGroup[] = useMemo(
    () => [
      {
        id: "programming",
        title: "Programming Languages",
        subtitle: "Core application & algorithmic languages",
        icon: <Code2 className="h-4 w-4 text-[var(--accent-primary)]" />,
        skills: ["Python", "Java", "JavaScript", "SQL", "C"],
      },
      {
        id: "backend",
        title: "Backend & APIs",
        subtitle: "REST services, web frameworks & servlets",
        icon: <Server className="h-4 w-4 text-[var(--accent-secondary)]" />,
        skills: ["Spring Boot", "REST API", "Flask", "Java Servlets"],
      },
      {
        id: "databases-web",
        title: "Databases & Tooling",
        subtitle: "Relational storage, markup & development tools",
        icon: <Database className="h-4 w-4 text-[var(--accent-tertiary)]" />,
        skills: ["MySQL", "H2 Database", "HTML", "CSS", "Leaflet.js", "LocalStorage", "VS Code"],
      },
      {
        id: "cloud-devops",
        title: "Cloud & DevOps",
        subtitle: "Automation workflows & cloud exposure",
        icon: <Cloud className="h-4 w-4 text-[var(--accent-primary)]" />,
        skills: ["DevOps", "Git & GitHub", "AWS (Learning)"],
      },
      {
        id: "soft-skills",
        title: "Engineering Mindset",
        subtitle: "Problem solving & collaborative execution",
        icon: <Layers className="h-4 w-4 text-[var(--accent-secondary)]" />,
        skills: [
          "Problem Solving",
          "Logical Thinking",
          "Team Collaboration",
          "Adaptability",
          "Quick Learner",
          "Time Management",
        ],
      },
    ],
    []
  );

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
    <>
      {/* =====================================================================
          SECTION 01: EDITORIAL ABOUT & ACADEMIC TIMELINE
          ===================================================================== */}
      <section id="about" className="relative scroll-mt-24 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="nexus-divider mb-14" />

          <MotionReveal>
            <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <p className="font-mono text-xs tracking-[0.22em] uppercase text-[var(--accent-primary)]">
                  01 // Editorial Overview
                </p>
                <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
                  Engineering with clarity &amp; depth
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[var(--text-muted)]">
                Combining computer science foundations in Bangalore with
                hands-on full-stack, generative AI, and automation engineering.
              </p>
            </div>
          </MotionReveal>

          {/* Editorial Two-Column Composition */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left Magazine Spread: Summary, Objective, Interests & Languages */}
            <div className="flex flex-col gap-5 lg:col-span-7">
              <MotionReveal delay={0.05}>
                <SpotlightCard className="nexus-glass-card p-6 sm:p-8">
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[var(--accent-primary)]">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Engineer Dossier</span>
                  </div>
                  <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)] sm:text-[17px]">
                    {personal.summary}
                  </p>
                </SpotlightCard>
              </MotionReveal>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <MotionReveal delay={0.1}>
                  <SpotlightCard className="nexus-glass-card h-full p-6">
                    <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[var(--accent-secondary)]">
                      <Target className="h-3.5 w-3.5" />
                      <span>Career Focus</span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {personal.careerGoals}
                    </p>
                  </SpotlightCard>
                </MotionReveal>

                <MotionReveal delay={0.15}>
                  <SpotlightCard className="nexus-glass-card h-full p-6">
                    <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[var(--accent-tertiary)]">
                      <Compass className="h-3.5 w-3.5" />
                      <span>Interests &amp; Languages</span>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {personal.interests.map((interest) => (
                        <span
                          key={interest}
                          className="rounded-full border border-[var(--border-glass)] bg-white/[0.03] px-2.5 py-1 text-[11px] text-[var(--text-secondary)]"
                        >
                          {interest}
                        </span>
                      ))}
                    </div>
                    <div className="mt-4 flex items-center gap-2 border-t border-[var(--border-glass)] pt-3 text-xs text-[var(--text-muted)]">
                      <Globe className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                      <span>{personal.spokenLanguages.join(" · ")}</span>
                    </div>
                  </SpotlightCard>
                </MotionReveal>
              </div>
            </div>

            {/* Right Animated Vertical Educational Timeline */}
            <MotionReveal className="lg:col-span-5" delay={0.12}>
              <SpotlightCard className="nexus-glass-card h-full p-6 sm:p-8">
                <div className="flex items-center gap-2.5 border-b border-[var(--border-glass)] pb-4">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[rgba(var(--accent-primary-rgb),0.35)] bg-[rgba(var(--accent-primary-rgb),0.12)] text-[var(--accent-primary)]">
                    <GraduationCap className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-semibold text-[var(--text-primary)]">
                      Academic Timeline
                    </h3>
                    <p className="font-mono text-[11px] text-[var(--text-muted)]">
                      Formal Engineering &amp; Foundation
                    </p>
                  </div>
                </div>

                <div className="relative mt-6 space-y-6 pl-6">
                  <div
                    aria-hidden="true"
                    className="absolute top-2 bottom-2 left-2 w-px bg-gradient-to-b from-[var(--accent-primary)] via-[var(--accent-secondary)] to-transparent"
                  />

                  {education.map((edu, idx) => (
                    <div key={edu.id} className="relative">
                      <span
                        className={[
                          "absolute top-1.5 -left-[21px] h-2.5 w-2.5 rounded-full ring-4 ring-[#080B12]",
                          idx === 0
                            ? "bg-[var(--accent-primary)] shadow-[0_0_12px_rgba(var(--accent-primary-rgb),0.9)]"
                            : "bg-[var(--accent-secondary)]",
                        ].join(" ")}
                      />

                      <div className="rounded-xl border border-[var(--border-glass)] bg-white/[0.02] p-4 transition-colors hover:border-[rgba(var(--accent-primary-rgb),0.35)]">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-[11px] font-semibold text-[var(--accent-primary)]">
                            {edu.scoreOrDetail}
                          </span>
                          <span className="font-mono text-[10px] text-[var(--text-subtle)]">
                            {edu.periodOrStatus}
                          </span>
                        </div>
                        <h4 className="font-display mt-1.5 text-sm font-semibold text-[var(--text-primary)]">
                          {edu.degree}
                        </h4>
                        <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                          {edu.institution}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </SpotlightCard>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 02: INTERACTIVE TECHNICAL SKILLS DASHBOARD
          ===================================================================== */}
      <section id="skills" className="relative scroll-mt-24 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="nexus-divider mb-14" />

          <MotionReveal>
            <div className="mb-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
              <div>
                <p className="font-mono text-xs tracking-[0.22em] uppercase text-[var(--accent-primary)]">
                  02 // Interactive Technical Dashboard
                </p>
                <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
                  Architecture &amp; Skill Matrix
                </h2>
              </div>

              <div className="flex flex-col items-start gap-2 sm:items-end">
                {/* Fixed-height status bar so hover/selection never jumps layout */}
                <div className="flex h-7 items-center">
                  {activeSkill ? (
                    <div className="inline-flex items-center gap-2 rounded-full border border-[rgba(var(--accent-primary-rgb),0.4)] bg-[rgba(var(--accent-primary-rgb),0.1)] px-3 py-1 font-mono text-[11px] text-[var(--text-primary)]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]" />
                      <span>
                        Active: <strong>{activeSkill}</strong> ·{" "}
                        {connectedSkills.size} connected tags
                      </span>
                    </div>
                  ) : (
                    <span className="font-mono text-xs text-[var(--text-muted)]">
                      Hover or click any skill to highlight matching projects
                    </span>
                  )}
                </div>

                {selectedSkill && (
                  <button
                    type="button"
                    onClick={() => onSelectSkill(null)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(var(--accent-primary-rgb),0.45)] bg-[rgba(var(--accent-primary-rgb),0.14)] px-3 py-1 font-mono text-xs font-medium text-[var(--accent-primary)] hover:bg-[rgba(var(--accent-primary-rgb),0.22)]"
                  >
                    <X className="h-3 w-3" />
                    <span>Clear Filter ({matchingProjectCount})</span>
                  </button>
                )}
              </div>
            </div>
          </MotionReveal>

          <SpotlightCard
            enableTilt={false}
            className="nexus-glass-card p-6 sm:p-8"
          >
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {dashboardGroups.map((group, index) => (
                <div
                  key={group.id}
                  className={[
                    "group rounded-2xl border border-[var(--border-glass)] bg-[#080B12]/65 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[rgba(var(--accent-primary-rgb),0.42)] hover:shadow-[0_12px_32px_-12px_rgba(var(--accent-primary-rgb),0.3)]",
                    index === dashboardGroups.length - 1
                      ? "md:col-span-2 lg:col-span-2"
                      : "",
                  ].join(" ")}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-sm font-semibold text-[var(--text-primary)]">
                        {group.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                        {group.subtitle}
                      </p>
                    </div>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[var(--border-glass)] bg-white/[0.03] transition-transform duration-300 group-hover:scale-110 group-hover:border-[rgba(var(--accent-primary-rgb),0.45)]">
                      {group.icon}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.skills.map((skillName) => {
                      const lower = skillName.toLowerCase();
                      const isSelected = selectedSkill?.toLowerCase() === lower;
                      const isHovered = hoveredSkill?.toLowerCase() === lower;
                      const isConnected = connectedSkills.has(lower);
                      const hasProjects = isSkillMatchedInProjects(skillName);

                      return (
                        <button
                          key={skillName}
                          type="button"
                          onMouseEnter={() => onHoverSkill(skillName)}
                          onMouseLeave={() => onHoverSkill(null)}
                          onClick={() => {
                            const next = isSelected ? null : skillName;
                            onSelectSkill(next);
                            if (next) {
                              document
                                .getElementById("projects")
                                ?.scrollIntoView({ behavior: "smooth" });
                            }
                          }}
                          className={[
                            "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs transition-all duration-200",
                            isSelected || isHovered
                              ? "border-[rgba(var(--accent-primary-rgb),0.8)] bg-[rgba(var(--accent-primary-rgb),0.22)] font-semibold text-[var(--accent-tertiary)] shadow-[0_0_18px_-4px_rgba(var(--accent-primary-rgb),0.65)]"
                              : isConnected
                                ? "border-[rgba(var(--accent-secondary-rgb),0.65)] bg-[rgba(var(--accent-secondary-rgb),0.16)] text-[var(--text-primary)]"
                                : activeSkill
                                  ? "border-white/[0.06] bg-white/[0.02] text-[var(--text-subtle)] opacity-55 hover:opacity-100"
                                  : "border-[var(--border-glass)] bg-white/[0.03] text-[var(--text-secondary)] hover:border-[rgba(var(--accent-primary-rgb),0.45)] hover:text-[var(--text-primary)]",
                          ].join(" ")}
                        >
                          {hasProjects && (
                            <span
                              className={[
                                "h-1.5 w-1.5 rounded-full",
                                isSelected || isHovered
                                  ? "bg-[var(--accent-primary)]"
                                  : isConnected
                                    ? "bg-[var(--accent-secondary)]"
                                    : "bg-[rgba(var(--accent-primary-rgb),0.6)]",
                              ].join(" ")}
                            />
                          )}
                          <span>{skillName}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </SpotlightCard>
        </div>
      </section>
    </>
  );
}
