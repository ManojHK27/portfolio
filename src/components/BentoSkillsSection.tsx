"use client";

import React, { useMemo } from "react";
import {
  ArrowDownRight,
  Cloud,
  Cpu,
  GraduationCap,
  Layers,
  Server,
  Sparkles,
  Target,
  X,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { MagneticWrap } from "./MagneticButton";
import { MotionReveal } from "./MotionReveal";
import { SpotlightCard } from "./SpotlightCard";

interface BentoSkillsSectionProps {
  selectedSkill: string | null;
  hoveredSkill: string | null;
  onSelectSkill: (skill: string | null) => void;
  onHoverSkill: (skill: string | null) => void;
  matchingProjectCount: number;
}

const HUB_NODES = [
  {
    title: "Backend APIs",
    caption:
      "Designing reliable Java, Spring Boot, Flask, and REST services backed by clean SQL schemas.",
    icon: Server,
  },
  {
    title: "AI & Generative Workflows",
    caption:
      "Trained via IBM SkillsBuild & Microsoft + LinkedIn Learning in practical generative AI pipelines.",
    icon: Sparkles,
  },
  {
    title: "Cloud & DevOps",
    caption:
      "Hands-on with AWS workshops, Git workflows, deployment automation, and environment observability.",
    icon: Cloud,
  },
  {
    title: "Algorithms & DSA",
    caption:
      "Consistent LeetCode practice sharpening logical thinking, debugging speed, and code clarity.",
    icon: Cpu,
  },
] as const;

/**
 * Resq-inspired Unified Engineering Hub + Asymmetric 2x2 Capabilities Bento
 * with interactive skill constellation filtering and stacked resolution cards.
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

  // Find all skills sharing projects with `activeSkill`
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
        {/* Part 1: Resq Unified Engineering Hub (2x2 Cards -> Circuit Tracks -> Glowing AI Core) */}
        <MotionReveal>
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-semibold tracking-[-0.025em] text-[var(--text-primary)] sm:text-5xl">
              Unified engineering platform
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
              From backend data modeling to AI-assisted interfaces and cloud
              fundamentals, every layer connects into resilient shipped work.
            </p>
          </div>
        </MotionReveal>

        <MotionReveal delay={0.05}>
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            {/* Left 2x2 Domain Grid */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {HUB_NODES.map((node) => {
                const Icon = node.icon;
                return (
                  <div
                    key={node.title}
                    className="resq-surface-card rounded-2xl border border-[var(--border-glass)] p-5 transition-colors hover:border-[var(--border-glass-hover)]"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-glass-hover)] bg-white/[0.04] text-[var(--accent-secondary)]">
                        <Icon className="h-4 w-4" />
                      </span>
                      <h3 className="text-sm font-semibold text-white">
                        {node.title}
                      </h3>
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-[var(--text-muted)]">
                      {node.caption}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Right: Circuit Tracks + Glowing AI Silicon Core Chip */}
            <div className="relative flex items-center justify-center py-6 lg:col-span-5">
              {/* Background circuit PCB lines SVG */}
              <svg
                viewBox="0 0 360 220"
                className="pointer-events-none absolute inset-0 h-full w-full opacity-70"
                aria-hidden="true"
              >
                <path
                  d="M 10 55 H 95 L 130 95 H 155"
                  fill="none"
                  stroke="rgba(115, 128, 255, 0.32)"
                  strokeWidth="1.5"
                />
                <path
                  d="M 10 165 H 95 L 130 125 H 155"
                  fill="none"
                  stroke="rgba(115, 128, 255, 0.32)"
                  strokeWidth="1.5"
                />
                <path
                  d="M 215 95 H 285 L 325 55"
                  fill="none"
                  stroke="rgba(115, 128, 255, 0.25)"
                  strokeWidth="1.2"
                />
                <path
                  d="M 215 125 H 285 L 325 165"
                  fill="none"
                  stroke="rgba(232, 46, 111, 0.3)"
                  strokeWidth="1.2"
                />
                <circle cx="10" cy="55" r="3.5" fill="#7380FF" />
                <circle cx="10" cy="165" r="3.5" fill="#7380FF" />
                <circle cx="325" cy="55" r="3.5" fill="#7380FF" />
                <circle cx="325" cy="165" r="3.5" fill="#E82E6F" />
              </svg>

              {/* Glowing Central Electric-Indigo AI Chip */}
              <div className="resq-indigo-panel relative z-10 flex h-32 w-32 flex-col items-center justify-center rounded-2xl border border-white/35 shadow-[0_0_70px_-8px_rgba(var(--accent-primary-rgb),0.85)]">
                <div className="pointer-events-none absolute inset-1 rounded-xl border border-white/20" />
                <span className="text-3xl font-bold tracking-tight text-white">
                  AI
                </span>
                <span className="mt-1 font-mono text-[10px] tracking-widest uppercase text-indigo-100/80">
                  Core Stack
                </span>
              </div>
            </div>
          </div>
        </MotionReveal>

        {/* Part 2: Asymmetric 2x2 Capabilities Bento ("All-in-one capabilities") */}
        <MotionReveal delay={0.08}>
          <div className="mt-20 mb-10 text-center">
            <h2 className="text-3xl font-semibold tracking-[-0.025em] text-[var(--text-primary)] sm:text-5xl">
              All-in-one engineering foundation
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-[var(--text-muted)] sm:text-base">
              Hover or click any technology pill inside the interactive matrix to
              trace connected skills and filter case studies below.
            </p>
          </div>
        </MotionReveal>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Top-Left (5 cols / ~1/3+): Electric-Indigo Featured Education Card */}
          <MotionReveal className="lg:col-span-5" delay={0.1}>
            <div className="resq-indigo-panel relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/20 p-6 sm:p-7">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/15 text-white">
                    <GraduationCap className="h-4 w-4" />
                  </span>
                  <h3 className="text-xl font-semibold tracking-tight text-white">
                    Academic Foundation
                  </h3>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-indigo-100/85">
                  Information Science &amp; Engineering track focused on solid
                  CS theory and practical implementation.
                </p>

                <div className="mt-5 space-y-3">
                  {education.map((edu, index) => (
                    <div
                      key={edu.id}
                      className={[
                        "rounded-xl border p-3.5",
                        index === 0
                          ? "border-white/30 bg-white/15"
                          : "border-white/15 bg-black/20",
                      ].join(" ")}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-semibold text-[#11131A]">
                          {edu.scoreOrDetail}
                        </span>
                        <span className="text-[11px] text-indigo-100/80">
                          {edu.periodOrStatus}
                        </span>
                      </div>
                      <h4 className="mt-2 text-sm font-semibold text-white">
                        {edu.degree}
                      </h4>
                      <p className="mt-0.5 text-xs text-indigo-100/80">
                        {edu.institution}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </MotionReveal>

          {/* Top-Right (7 cols): Dark Navy Interactive Skills Matrix (enableTilt=false + fixed h-7 slot) */}
          <MotionReveal className="lg:col-span-7" delay={0.14}>
            <SpotlightCard
              enableTilt={false}
              className="resq-surface-card flex h-full flex-col justify-between p-6 sm:p-7"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-glass)] pb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-glass-hover)] bg-white/[0.05] text-[var(--accent-secondary)]">
                      <Layers className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-white">
                        Interactive Skills Matrix
                      </h3>
                      <p className="text-xs text-[var(--text-muted)]">
                        Real-time constellation matching across shipped builds
                      </p>
                    </div>
                  </div>

                  {selectedSkill && (
                    <button
                      type="button"
                      onClick={() => onSelectSkill(null)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-xs font-medium text-white hover:bg-white/[0.12]"
                    >
                      <X className="h-3 w-3" />
                      <span>Clear ({matchingProjectCount})</span>
                    </button>
                  )}
                </div>

                {/* Fixed-height status line so hover never shifts layout */}
                <div className="mt-3 flex h-7 items-center overflow-hidden">
                  {activeSkill ? (
                    <div className="flex items-center gap-2 text-xs">
                      <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400" />
                      <span className="truncate font-mono text-[11px] text-[var(--text-secondary)]">
                        Active:{" "}
                        <strong className="text-white">{activeSkill}</strong> ·{" "}
                        {connectedSkills.size} co-occurring tags
                      </span>
                    </div>
                  ) : (
                    <span className="text-xs text-[var(--text-subtle)]">
                      Hover or click any pill below to isolate matching builds
                    </span>
                  )}
                </div>

                {/* Skill Groups */}
                <div className="mt-3 space-y-4">
                  {skillGroups.map((group) => (
                    <div key={group.id}>
                      <p className="mb-2 text-[11px] font-medium text-[var(--text-muted)]">
                        {group.title}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {group.items.map((skill) => {
                          const lower = skill.name.toLowerCase();
                          const isSelected =
                            selectedSkill?.toLowerCase() === lower;
                          const isHovered =
                            hoveredSkill?.toLowerCase() === lower;
                          const isConnected = connectedSkills.has(lower);
                          const hasProjects = isSkillMatchedInProjects(
                            skill.name
                          );

                          return (
                            <button
                              key={skill.name}
                              type="button"
                              onMouseEnter={() => onHoverSkill(skill.name)}
                              onMouseLeave={() => onHoverSkill(null)}
                              onClick={() => {
                                const next = isSelected ? null : skill.name;
                                onSelectSkill(next);
                                if (next) {
                                  document
                                    .getElementById("projects")
                                    ?.scrollIntoView({ behavior: "smooth" });
                                }
                              }}
                              className={[
                                "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                                isSelected || isHovered
                                  ? "border-white/30 bg-[var(--accent-primary)] text-white shadow-[0_0_20px_-4px_rgba(var(--accent-primary-rgb),0.7)]"
                                  : isConnected
                                    ? "border-[rgba(var(--accent-secondary-rgb),0.6)] bg-[rgba(var(--accent-primary-rgb),0.18)] text-white"
                                    : activeSkill
                                      ? "border-white/[0.06] bg-white/[0.02] text-[var(--text-subtle)] opacity-55 hover:opacity-100"
                                      : "border-[var(--border-glass)] bg-white/[0.03] text-[var(--text-secondary)] hover:border-[var(--border-glass-hover)] hover:text-white",
                              ].join(" ")}
                            >
                              {hasProjects && (
                                <span
                                  className={[
                                    "h-1.5 w-1.5 rounded-full",
                                    isSelected || isHovered
                                      ? "bg-white"
                                      : isConnected
                                        ? "bg-emerald-400"
                                        : "bg-[var(--accent-secondary)]",
                                  ].join(" ")}
                                />
                              )}
                              <span>{skill.name}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          </MotionReveal>

          {/* Bottom-Left (7 cols): Quick Engineering Resolution Mockup + Core Interests */}
          <MotionReveal className="lg:col-span-7" delay={0.18}>
            <SpotlightCard className="resq-surface-card flex h-full flex-col justify-between p-6 sm:p-7">
              {/* Resq-style Stacked Floating Resolution Stream Mockup */}
              <div className="space-y-3 rounded-2xl border border-white/[0.07] bg-[#0B0D14]/80 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-primary)] px-2.5 py-0.5 text-[10px] font-semibold text-white">
                      <span className="h-1.5 w-1.5 rounded-full bg-white" />
                      Building
                    </span>
                    <span className="font-mono text-[11px] text-[var(--text-muted)]">
                      SYS-01 · Talent AI Recommender
                    </span>
                  </div>
                  <span className="text-[11px] text-[var(--text-subtle)]">
                    Python · Flask
                  </span>
                </div>
                <p className="text-xs text-[var(--text-secondary)]">
                  Matching candidate skills against job requirements via NLP &amp;
                  clean Flask endpoints.
                </p>

                <div className="rounded-xl bg-white p-3.5 text-[#11131A] shadow-xl">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-700">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      Deployed &amp; Verified
                    </span>
                    <span className="font-mono text-[10px] text-slate-500">
                      CERT-06 · BIT Cloud &amp; DevOps
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs font-medium text-slate-700">
                    All 6 verified certifications &amp; workshop credentials ready
                    for inspection below.
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <h3 className="text-lg font-semibold text-white">
                    Fast engineering execution &amp; interests
                  </h3>
                  <p className="mt-1 text-xs text-[var(--text-muted)]">
                    Core domains driving my builds and continuous learning:
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {personal.interests.map((interest) => (
                    <span
                      key={interest}
                      className="rounded-full border border-[var(--border-glass)] bg-white/[0.03] px-3 py-1 text-[11px] text-[var(--text-secondary)]"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          </MotionReveal>

          {/* Bottom-Right (5 cols): Career Goal + Electric-Indigo Pill CTA */}
          <MotionReveal className="lg:col-span-5" delay={0.22}>
            <SpotlightCard className="resq-surface-card flex h-full flex-col justify-between p-6 sm:p-7">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-glass-hover)] bg-white/[0.05] text-[var(--accent-tertiary)]">
                    <Target className="h-4 w-4" />
                  </span>
                  <h3 className="text-base font-semibold text-white">
                    Engineering Objective
                  </h3>
                </div>

                <p className="mt-4 text-lg font-medium leading-snug tracking-tight text-white">
                  &ldquo;{personal.careerGoals}&rdquo;
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
                  <span>Languages:</span>
                  {personal.spokenLanguages.map((lang) => (
                    <span
                      key={lang}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 text-[11px] text-[var(--text-secondary)]"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 border-t border-[var(--border-glass)] pt-5">
                <MagneticWrap strength={0.2}>
                  <a
                    href="#projects"
                    className="btn-resq-primary inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold"
                  >
                    <span>Discover Projects</span>
                    <ArrowDownRight className="h-3.5 w-3.5" />
                  </a>
                </MagneticWrap>
              </div>
            </SpotlightCard>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
