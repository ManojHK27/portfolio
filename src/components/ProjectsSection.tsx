"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  FolderGit2,
  Layers,
  Sparkles,
  X,
} from "lucide-react";
import {
  portfolioData,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolio";
import { GithubIcon } from "./BrandIcons";
import { MotionReveal } from "./MotionReveal";
import { SpotlightCard } from "./SpotlightCard";

interface ProjectsSectionProps {
  activeSkill: string | null;
  selectedSkill: string | null;
  onClearSkill: () => void;
  activeProject: ProjectItem | null;
  onSelectProject: (project: ProjectItem | null) => void;
}

/**
 * Interactive Project Showcase with dynamic category tabs, skill cross-highlighting,
 * and a slide-over detail drawer.
 */
export function ProjectsSection({
  activeSkill,
  selectedSkill,
  onClearSkill,
  activeProject,
  onSelectProject,
}: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<"All" | ProjectCategory>(
    "All"
  );

  // Dynamically generate category tabs from the portfolio projects data
  const categories = useMemo(() => {
    const unique = new Set<ProjectCategory>();
    portfolioData.projects.forEach((project) => {
      project.categories.forEach((cat) => unique.add(cat));
    });
    return ["All", ...Array.from(unique)] as ("All" | ProjectCategory)[];
  }, []);

  // Close drawer on Escape
  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onSelectProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeProject, onSelectProject]);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") return portfolioData.projects;
    return portfolioData.projects.filter((project) =>
      project.categories.includes(selectedCategory)
    );
  }, [selectedCategory]);

  const doesProjectMatchSkill = (project: ProjectItem, skill: string | null) => {
    if (!skill) return false;
    const lower = skill.toLowerCase();
    return (
      project.techStack.some((t) => t.toLowerCase() === lower) ||
      project.relatedSkills.some((s) => s.toLowerCase() === lower)
    );
  };

  return (
    <section id="projects" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <MotionReveal>
          <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-400">
                02 / Interactive Project Showcase
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
                Featured Engineering Work
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-zinc-400">
                Click any project card to inspect the full problem &amp; solution
                breakdown, architecture stack, and GitHub profile link.
              </p>
            </div>

            {/* Category filter tabs */}
            <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-white/[0.08] bg-[#121215] p-1.5">
              {categories.map((category) => {
                const isSelected = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={[
                      "relative rounded-xl px-3.5 py-1.5 font-mono text-xs font-medium transition-colors",
                      isSelected
                        ? "text-zinc-950"
                        : "text-zinc-400 hover:text-zinc-200",
                    ].join(" ")}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="project-category-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-400"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </MotionReveal>

        {/* Active Skill Highlight Banner */}
        <AnimatePresence>
          {activeSkill && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-cyan-400/30 bg-cyan-400/[0.08] px-4 py-2.5 text-xs text-cyan-100"
            >
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-cyan-300" />
                <span>
                  Highlighting projects related to{" "}
                  <strong className="font-mono text-cyan-200">
                    {activeSkill}
                  </strong>
                </span>
              </div>
              {selectedSkill && (
                <button
                  type="button"
                  onClick={onClearSkill}
                  className="inline-flex items-center gap-1 rounded-lg border border-cyan-400/30 bg-black/30 px-2.5 py-1 font-mono text-[11px] text-cyan-200 hover:bg-black/50"
                >
                  <X className="h-3 w-3" />
                  <span>Reset selection</span>
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => {
            const matched = doesProjectMatchSkill(project, activeSkill);
            const dimmed = Boolean(activeSkill) && !matched;

            return (
              <MotionReveal key={project.id} delay={index * 0.05}>
                <SpotlightCard
                  highlighted={matched}
                  dimmed={dimmed}
                  onClick={() => onSelectProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onSelectProject(project);
                    }
                  }}
                  className="group flex h-full cursor-pointer flex-col justify-between p-6 focus:outline-none focus:ring-2 focus:ring-cyan-400/50"
                >
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] text-cyan-300">
                          <FolderGit2 className="h-3 w-3" />
                          {project.projectType}
                        </span>
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.02] text-zinc-400 transition-all group-hover:border-cyan-400/40 group-hover:text-cyan-300">
                          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </div>

                      <h3 className="mt-4 text-lg font-semibold leading-snug text-zinc-100 transition-colors group-hover:text-cyan-200">
                        {project.title}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                        {project.summary}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-white/[0.08] pt-4">
                      <div className="flex flex-wrap gap-1.5">
                        {project.techStack.map((tech) => {
                          const isTechMatched =
                            activeSkill &&
                            tech.toLowerCase() === activeSkill.toLowerCase();
                          return (
                            <span
                              key={tech}
                              className={[
                                "rounded-md border px-2 py-0.5 font-mono text-[11px]",
                                isTechMatched
                                  ? "border-cyan-400/60 bg-cyan-400/20 text-cyan-200"
                                  : "border-white/[0.08] bg-black/35 text-zinc-300",
                              ].join(" ")}
                            >
                              {tech}
                            </span>
                          );
                        })}
                      </div>
                      <p className="mt-3 font-mono text-[11px] text-zinc-500 transition-colors group-hover:text-cyan-300">
                        Click for problem/solution breakdown →
                      </p>
                    </div>
                  </div>
                </SpotlightCard>
              </MotionReveal>
            );
          })}
        </div>
      </div>

      {/* Slide-Over Project Detail Drawer */}
      <AnimatePresence>
        {activeProject && (
          <div
            className="no-print fixed inset-0 z-50 flex justify-end"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-drawer-title"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => onSelectProject(null)}
              className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            />

            {/* Drawer Panel */}
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="relative z-10 flex h-full w-full max-w-xl flex-col overflow-y-auto border-l border-white/[0.1] bg-[#0e0e11] p-6 shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-0.5 font-mono text-[11px] text-cyan-300">
                      {activeProject.projectType}
                    </span>
                    {activeProject.categories.map((cat) => (
                      <span
                        key={cat}
                        className="rounded-full border border-indigo-400/25 bg-indigo-400/10 px-2.5 py-0.5 font-mono text-[11px] text-indigo-300"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>
                  <h3
                    id="project-drawer-title"
                    className="mt-3 text-xl font-bold text-zinc-50 sm:text-2xl"
                  >
                    {activeProject.title}
                  </h3>
                </div>

                <button
                  type="button"
                  aria-label="Close project details"
                  onClick={() => onSelectProject(null)}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-zinc-300 transition-colors hover:bg-white/[0.1] hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6 flex-1 space-y-6">
                {/* Problem */}
                <div className="rounded-2xl border border-white/[0.08] bg-[#121215] p-5">
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-rose-300">
                    Problem Statement
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                    {activeProject.problem}
                  </p>
                </div>

                {/* Solution */}
                <div className="rounded-2xl border border-cyan-400/20 bg-gradient-to-br from-cyan-400/[0.07] to-indigo-500/[0.05] p-5">
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-300">
                    Engineering Solution
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-200">
                    {activeProject.solution}
                  </p>
                </div>

                {/* Resume Key Highlights */}
                <div>
                  <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-400">
                    <Layers className="h-3.5 w-3.5 text-indigo-400" />
                    Key Implementation Highlights
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {activeProject.highlights.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 rounded-xl border border-white/[0.06] bg-[#121215] p-3.5 text-sm text-zinc-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack */}
                <div>
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-400">
                    Technology Stack
                  </h4>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {activeProject.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/[0.1] bg-[#121215] px-3 py-1 font-mono text-xs text-cyan-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Drawer Footer with clickable blue GitHub link */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-5">
                <a
                  href={activeProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-blue-500/40 bg-blue-500/15 px-4 py-2.5 text-sm font-medium text-blue-400 underline decoration-blue-400/50 underline-offset-4 transition-colors hover:bg-blue-500/25 hover:text-blue-300"
                >
                  <GithubIcon className="h-4 w-4" />
                  <span>GitHub ({activeProject.githubLabel})</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <button
                  type="button"
                  onClick={() => onSelectProject(null)}
                  className="rounded-xl border border-white/[0.1] bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-zinc-300 hover:bg-white/[0.08]"
                >
                  Close
                </button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
