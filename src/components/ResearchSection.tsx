"use client";

import React from "react";
import { ArrowUpRight, Cpu, Database, Workflow } from "lucide-react";
import { portfolioData, type ProjectItem } from "@/data/portfolio";
import { MotionReveal } from "./MotionReveal";
import { SpotlightCard } from "./SpotlightCard";

interface ResearchSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const FEATURED_SYSTEM_IDS = [
  "ai-talent-recommendation",
  "ise-seatplan",
  "esim-automated-tool-manager",
] as const;

const SYSTEM_ICONS = [Workflow, Database, Cpu] as const;

/**
 * NEXUS Section 04: Technical Architecture & Systems Research Showcase.
 * Presents verified architecture diagrams and engineering breakdowns from portfolio builds.
 */
export function ResearchSection({ onSelectProject }: ResearchSectionProps) {
  const architectureStudies = FEATURED_SYSTEM_IDS.map((id) =>
    portfolioData.projects.find((p) => p.id === id)
  ).filter((p): p is ProjectItem => Boolean(p));

  return (
    <section id="research" className="relative scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="nexus-divider mb-14" />

        <MotionReveal>
          <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-xs tracking-[0.22em] uppercase text-[var(--accent-primary)]">
                04 // Systems &amp; Architecture Research
              </p>
              <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
                Technical Architecture Studies
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[var(--text-muted)]">
              Multi-stage request routing, relational schema constraints, and
              automated CLI execution traces distilled from built software.
            </p>
          </div>
        </MotionReveal>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {architectureStudies.map((project, index) => {
            const Icon = SYSTEM_ICONS[index % SYSTEM_ICONS.length];
            return (
              <MotionReveal key={project.id} delay={index * 0.08}>
                <SpotlightCard
                  data-cursor="project"
                  onClick={() => onSelectProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onSelectProject(project);
                    }
                  }}
                  className="nexus-glass-card group flex h-full cursor-pointer flex-col justify-between p-6 sm:p-7"
                >
                  <div>
                    {/* Database-inspired technical pattern strip */}
                    <div className="flex items-center justify-between gap-2 border-b border-[var(--border-glass)] pb-4">
                      <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[var(--accent-primary)]">
                        <Icon className="h-3.5 w-3.5" />
                        <span>STUDY 0{index + 1}</span>
                      </span>
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-glass)] bg-white/[0.03] text-[var(--text-muted)] transition-colors group-hover:border-[rgba(var(--accent-primary-rgb),0.55)] group-hover:text-[var(--accent-primary)]">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>

                    <h3 className="font-display mt-4 text-lg font-semibold leading-snug text-[var(--text-primary)] group-hover:text-[var(--accent-tertiary)]">
                      {project.shortTitle} Architecture
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                      {project.solution}
                    </p>

                    {/* Minimal Connected Pipeline Stages */}
                    <div className="mt-5 space-y-2.5">
                      {project.architecture.slice(0, 3).map((node, stepIdx) => (
                        <div
                          key={node.id}
                          className="relative flex items-start gap-3 rounded-xl border border-[var(--border-glass)] bg-[#080B12]/70 p-3"
                        >
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-[rgba(var(--accent-primary-rgb),0.4)] bg-[rgba(var(--accent-primary-rgb),0.12)] font-mono text-[10px] font-bold text-[var(--accent-primary)]">
                            {stepIdx + 1}
                          </span>
                          <div className="min-w-0">
                            <p className="truncate font-mono text-[10px] uppercase tracking-wider text-[var(--accent-secondary)]">
                              {node.layer}
                            </p>
                            <p className="text-xs font-medium text-[var(--text-primary)]">
                              {node.title}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <p className="mt-5 inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--accent-primary)]">
                    <span>Open full data-flow drawer</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </p>
                </SpotlightCard>
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
