"use client";

import React from "react";
import {
  ArrowDownRight,
  Compass,
  Cpu,
  Globe,
  GraduationCap,
  Layers,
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

  return (
    <section id="skills" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <MotionReveal>
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-400">
                01 / Bento Overview &amp; Skills Matrix
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
                Engineering Foundation
              </h2>
            </div>
            <p className="max-w-md text-sm text-zinc-400">
              Hover or click any skill pill below to highlight the projects where
              it is applied.
            </p>
          </div>
        </MotionReveal>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Card 1: Interactive Skills Matrix (spans 7 cols on desktop) */}
          <MotionReveal className="lg:col-span-7" delay={0.05}>
            <SpotlightCard className="h-full p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
                    <Cpu className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-zinc-100">
                      Interactive Skills Matrix
                    </h3>
                    <p className="font-mono text-xs text-zinc-400">
                      Select a skill to cross-highlight related projects
                    </p>
                  </div>
                </div>

                {selectedSkill && (
                  <div className="flex items-center gap-2">
                    <a
                      href="#projects"
                      className="inline-flex items-center gap-1 rounded-full border border-cyan-400/35 bg-cyan-400/10 px-3 py-1 font-mono text-[11px] text-cyan-200 transition-colors hover:bg-cyan-400/20"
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
                      className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-zinc-300 hover:bg-white/[0.08]"
                    >
                      <X className="h-3 w-3" />
                      <span>Clear</span>
                    </button>
                  </div>
                )}
              </div>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                {skillGroups.map((group) => (
                  <div
                    key={group.id}
                    className="rounded-xl border border-white/[0.06] bg-black/25 p-4"
                  >
                    <div className="mb-3">
                      <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-300">
                        {group.title}
                      </h4>
                      <p className="mt-0.5 text-[11px] text-zinc-500">
                        {group.subtitle}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {group.items.map((item) => {
                        const isSelected = selectedSkill === item.name;
                        const isActive = activeSkill === item.name;
                        const hasProjects = isSkillMatchedInProjects(item.name);

                        return (
                          <button
                            key={item.name}
                            type="button"
                            onClick={() =>
                              onSelectSkill(isSelected ? null : item.name)
                            }
                            onMouseEnter={() => onHoverSkill(item.name)}
                            onMouseLeave={() => onHoverSkill(null)}
                            className={[
                              "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-xs transition-all duration-200",
                              isSelected
                                ? "border-cyan-400 bg-cyan-400/20 text-cyan-100 shadow-[0_0_16px_-4px_rgba(34,211,238,0.55)]"
                                : isActive
                                  ? "border-cyan-400/60 bg-cyan-400/10 text-cyan-200"
                                  : "border-white/[0.08] bg-[#18181C] text-zinc-300 hover:border-white/20 hover:text-white",
                            ].join(" ")}
                          >
                            <span>{item.name}</span>
                            {hasProjects && (
                              <span
                                className={[
                                  "h-1.5 w-1.5 rounded-full",
                                  isActive ? "bg-cyan-300" : "bg-indigo-400/70",
                                ].join(" ")}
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

          {/* Card 2: Education Bento Card (spans 5 cols on desktop) */}
          <MotionReveal className="lg:col-span-5" delay={0.1}>
            <SpotlightCard
              className="h-full p-6 sm:p-7"
              spotlightColor="rgba(99, 102, 241, 0.16)"
            >
              <div className="flex items-center gap-2.5 border-b border-white/[0.08] pb-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-indigo-400/25 bg-indigo-400/10 text-indigo-300">
                  <GraduationCap className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-zinc-100">
                    Education
                  </h3>
                  <p className="font-mono text-xs text-zinc-400">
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
                        ? "border-indigo-400/25 bg-gradient-to-br from-indigo-500/[0.08] to-cyan-500/[0.04]"
                        : "border-white/[0.06] bg-black/25",
                    ].join(" ")}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <h4 className="text-sm font-semibold text-zinc-100">
                        {edu.degree}
                      </h4>
                      <span className="rounded-full border border-white/[0.1] bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] text-cyan-300">
                        {edu.periodOrStatus}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-zinc-300">
                      {edu.institution}
                    </p>
                    <p className="mt-2 font-mono text-xs text-indigo-300">
                      {edu.scoreOrDetail}
                    </p>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </MotionReveal>

          {/* Card 3: Career Goals (5 cols) */}
          <MotionReveal className="lg:col-span-5" delay={0.12}>
            <SpotlightCard className="h-full p-6">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
                  <Target className="h-4 w-4" />
                </div>
                <h3 className="text-sm font-semibold text-zinc-100">
                  Career Goal
                </h3>
              </div>
              <p className="mt-3.5 text-sm leading-relaxed text-zinc-300">
                {personal.careerGoals}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-white/[0.08] pt-4">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-400">
                  <Globe className="h-3.5 w-3.5 text-cyan-400" />
                  Languages Spoken:
                </span>
                {personal.spokenLanguages.map((lang) => (
                  <span
                    key={lang}
                    className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-zinc-200"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          </MotionReveal>

          {/* Card 4: Interests & Engineering Focus (7 cols) */}
          <MotionReveal className="lg:col-span-7" delay={0.15}>
            <SpotlightCard
              className="h-full p-6"
              spotlightColor="rgba(99, 102, 241, 0.14)"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-indigo-400/25 bg-indigo-400/10 text-indigo-300">
                    <Compass className="h-4 w-4" />
                  </div>
                  <h3 className="text-sm font-semibold text-zinc-100">
                    Core Interests &amp; Exploration
                  </h3>
                </div>
                <span className="hidden items-center gap-1 font-mono text-[11px] text-zinc-400 sm:inline-flex">
                  <Layers className="h-3.5 w-3.5 text-indigo-400" />
                  End-to-End Systems
                </span>
              </div>

              <div className="mt-4 flex flex-wrap gap-2.5">
                {personal.interests.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-xl border border-white/[0.08] bg-black/30 px-3.5 py-2 text-xs font-medium text-zinc-200"
                  >
                    {interest}
                  </span>
                ))}
              </div>

              <div className="mt-5 grid gap-3 border-t border-white/[0.08] pt-4 sm:grid-cols-3">
                <div className="rounded-xl border border-white/[0.06] bg-black/20 p-3">
                  <p className="font-mono text-[11px] text-cyan-300">
                    Backend &amp; APIs
                  </p>
                  <p className="mt-1 text-xs text-zinc-400">
                    Spring Boot, Flask, Java Servlets, REST APIs
                  </p>
                </div>
                <div className="rounded-xl border border-white/[0.06] bg-black/20 p-3">
                  <p className="font-mono text-[11px] text-indigo-300">
                    Data &amp; AI
                  </p>
                  <p className="mt-1 text-xs text-zinc-400">
                    Python, ML, MySQL, H2 Database, SQL
                  </p>
                </div>
                <div className="rounded-xl border border-white/[0.06] bg-black/20 p-3">
                  <p className="font-mono text-[11px] text-emerald-300">
                    DevOps &amp; Tooling
                  </p>
                  <p className="mt-1 text-xs text-zinc-400">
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
