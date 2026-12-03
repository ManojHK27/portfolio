"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Layers,
  Network,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import {
  portfolioData,
  type ArchitectureNode,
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

type DrawerTab = "overview" | "architecture" | "stack";

const TONE_CLASSES: Record<ArchitectureNode["tone"], string> = {
  cyan: "border-[rgba(var(--accent-primary-rgb),0.4)] bg-[rgba(var(--accent-primary-rgb),0.1)] text-[var(--accent-primary)]",
  indigo:
    "border-[rgba(var(--accent-secondary-rgb),0.4)] bg-[rgba(var(--accent-secondary-rgb),0.1)] text-[var(--accent-secondary)]",
  emerald:
    "border-[rgba(var(--accent-tertiary-rgb),0.4)] bg-[rgba(var(--accent-tertiary-rgb),0.1)] text-[var(--accent-tertiary)]",
  amber:
    "border-[var(--border-glass-hover)] bg-white/[0.04] text-[var(--accent-secondary)]",
};

/**
 * Interactive Project Showcase with animated gradient filter pills, live search,
 * skill cross-highlighting, and a multi-tab Case-Study & Architecture Drawer.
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
  const [searchQuery, setSearchQuery] = useState("");
  const [drawerTab, setDrawerTab] = useState<DrawerTab>("overview");

  const categories = useMemo(() => {
    const unique = new Set<ProjectCategory>();
    portfolioData.projects.forEach((project) => {
      project.categories.forEach((cat) => unique.add(cat));
    });
    return ["All", ...Array.from(unique)] as ("All" | ProjectCategory)[];
  }, []);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return portfolioData.projects.filter((project) => {
      const matchesCategory =
        selectedCategory === "All" ||
        project.categories.includes(selectedCategory);

      if (!matchesCategory) return false;
      if (!q) return true;

      return (
        project.title.toLowerCase().includes(q) ||
        project.summary.toLowerCase().includes(q) ||
        project.projectType.toLowerCase().includes(q) ||
        project.techStack.some((t) => t.toLowerCase().includes(q)) ||
        project.relatedSkills.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [selectedCategory, searchQuery]);

  const activeProjectIndex = useMemo(() => {
    if (!activeProject) return -1;
    return portfolioData.projects.findIndex((p) => p.id === activeProject.id);
  }, [activeProject]);

  const cycleProject = React.useCallback(
    (direction: -1 | 1) => {
      if (activeProjectIndex < 0) return;
      const total = portfolioData.projects.length;
      const nextIndex = (activeProjectIndex + direction + total) % total;
      onSelectProject(portfolioData.projects[nextIndex]);
    },
    [activeProjectIndex, onSelectProject]
  );

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onSelectProject(null);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        cycleProject(-1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        cycleProject(1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeProject, onSelectProject, cycleProject]);

  const doesProjectMatchSkill = (project: ProjectItem, skill: string | null) => {
    if (!skill) return false;
    const lower = skill.toLowerCase();
    return (
      project.techStack.some((t) => t.toLowerCase() === lower) ||
      project.relatedSkills.some((s) => s.toLowerCase() === lower)
    );
  };

  const openProjectDrawer = (project: ProjectItem) => {
    setDrawerTab("overview");
    onSelectProject(project);
  };

  return (
    <section id="projects" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <MotionReveal>
          <div className="nexus-divider mb-14" />

          <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-xs tracking-[0.22em] uppercase text-[var(--accent-primary)]">
                03 // Software Product Showcase
              </p>
              <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
                Featured Engineering Builds
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-[var(--text-muted)]">
                Interactive product case studies with system architecture
                diagrams, problem breakdowns, and source repositories.
              </p>
            </div>

            {/* Glass Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-1.5 rounded-full border border-[var(--border-glass)] bg-[#0D1421]/80 p-1.5 backdrop-blur-md">
              {categories.map((category) => {
                const isSelected = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={[
                      "relative rounded-full px-4 py-1.5 font-mono text-xs font-medium transition-colors",
                      isSelected
                        ? "text-[#080B12]"
                        : "text-[var(--text-muted)] hover:text-[var(--text-primary)]",
                    ].join(" ")}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="project-category-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="btn-nexus-primary absolute inset-0 rounded-full"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Search Bar + Active Skill Filter Chip Row */}
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-sm">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-subtle)]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by title or tech (e.g. Spring Boot, Python, Flask)..."
                aria-label="Search projects by keyword or tech tag"
                className="w-full rounded-xl border border-[var(--border-glass)] bg-[var(--bg-surface)] py-2.5 pr-9 pl-10 font-mono text-xs text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] focus:border-[rgba(var(--accent-primary-rgb),0.55)] focus:outline-none focus:ring-2 focus:ring-[rgba(var(--accent-primary-rgb),0.2)]"
              />
              {searchQuery && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setSearchQuery("")}
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-0.5 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <AnimatePresence>
              {activeSkill && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="inline-flex items-center gap-2.5 self-start rounded-full border border-[rgba(var(--accent-tertiary-rgb),0.45)] bg-[rgba(var(--accent-tertiary-rgb),0.12)] px-3.5 py-1.5 text-xs text-[var(--text-primary)] shadow-[0_0_20px_-6px_rgba(var(--accent-tertiary-rgb),0.55)] sm:self-auto"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[var(--accent-tertiary)]" />
                  <span className="font-mono text-[11px]">
                    Filtered by:{" "}
                    <strong className="text-[var(--accent-tertiary)]">
                      {activeSkill}
                    </strong>
                  </span>
                  {selectedSkill && (
                    <button
                      type="button"
                      onClick={onClearSkill}
                      className="inline-flex items-center gap-1 rounded-full border border-[rgba(var(--accent-tertiary-rgb),0.35)] bg-black/40 px-2 py-0.5 font-mono text-[10px] text-[var(--accent-tertiary)] hover:bg-black/60"
                    >
                      <X className="h-2.5 w-2.5" />
                      <span>Clear</span>
                    </button>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </MotionReveal>

        {/* Project Cards Grid */}
        {filteredProjects.length === 0 ? (
          <div className="rounded-2xl border border-[var(--border-glass)] bg-[var(--bg-surface)] p-10 text-center">
            <p className="font-mono text-sm text-[var(--text-secondary)]">
              No projects matched &ldquo;{searchQuery}&rdquo; in {selectedCategory}.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
              }}
              className="mt-4 rounded-xl border border-[rgba(var(--accent-primary-rgb),0.4)] bg-[rgba(var(--accent-primary-rgb),0.12)] px-4 py-2 font-mono text-xs text-[var(--text-primary)] hover:bg-[rgba(var(--accent-primary-rgb),0.2)]"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12"
          >
            {filteredProjects.map((project, index) => {
              const matched = doesProjectMatchSkill(project, activeSkill);
              const dimmed = Boolean(activeSkill) && !matched;
              const isLeadEditorial =
                filteredProjects.length >= 4 && index === 0;
              const isSecondaryEditorial =
                filteredProjects.length >= 4 && index === 1;
              const spanClass = isLeadEditorial
                ? "lg:col-span-7"
                : isSecondaryEditorial
                  ? "lg:col-span-5"
                  : filteredProjects.length === 1
                    ? "lg:col-span-12"
                    : filteredProjects.length === 2
                      ? "lg:col-span-6"
                      : "lg:col-span-4";

              return (
                <MotionReveal
                  key={project.id}
                  delay={index * 0.05}
                  className={spanClass}
                >
                  <SpotlightCard
                    data-cursor="project"
                    highlighted={matched}
                    dimmed={dimmed}
                    onClick={() => openProjectDrawer(project)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        openProjectDrawer(project);
                      }
                    }}
                    className="nexus-glass-card group flex h-full cursor-pointer flex-col justify-between p-5 sm:p-6 focus:outline-none focus:ring-2 focus:ring-[rgba(var(--accent-primary-rgb),0.55)]"
                  >
                    <div className="flex h-full flex-col justify-between">
                      <div>
                        {/* Software Product UI Frame Preview with Hover Zoom */}
                        <div className="relative mb-5 overflow-hidden rounded-xl border border-[var(--border-glass)] bg-[#080B12] p-4">
                          <div
                            aria-hidden="true"
                            className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(var(--accent-primary-rgb),0.18),rgba(var(--accent-secondary-rgb),0.1)_48%,transparent_75%)] opacity-85 transition-opacity duration-500 group-hover:opacity-100"
                          />

                          <div className="relative z-10 transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                            <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] pb-2.5">
                              <div className="flex items-center gap-1.5">
                                <span className="h-2 w-2 rounded-full bg-[var(--accent-primary)]" />
                                <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
                                  {project.shortTitle}
                                </span>
                              </div>
                              <span className="rounded-full border border-[rgba(var(--accent-primary-rgb),0.35)] bg-[rgba(var(--accent-primary-rgb),0.12)] px-2 py-0.5 font-mono text-[10px] text-[var(--accent-tertiary)]">
                                {project.status}
                              </span>
                            </div>

                            {/* Architectural Layers Mini-Preview */}
                            <div className="mt-3 grid grid-cols-2 gap-2">
                              {project.architecture.slice(0, 2).map((node) => (
                                <div
                                  key={node.id}
                                  className="rounded-lg border border-white/[0.07] bg-[#0D1421]/85 px-2.5 py-2"
                                >
                                  <p className="truncate font-mono text-[9px] uppercase text-[var(--accent-primary)]">
                                    {node.layer}
                                  </p>
                                  <p className="mt-0.5 truncate text-[11px] font-medium text-[var(--text-primary)]">
                                    {node.title}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-secondary)]">
                            0{index + 1} · {project.projectType}
                          </span>
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            aria-label={`Open ${project.shortTitle} on GitHub`}
                            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-glass)] bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-[var(--text-secondary)] transition-colors hover:border-[rgba(var(--accent-primary-rgb),0.5)] hover:text-[var(--accent-primary)]"
                          >
                            <GithubIcon className="h-3 w-3" />
                            <span>Source</span>
                          </a>
                        </div>

                        <h3 className="font-display mt-3 text-lg font-semibold leading-snug text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-primary)]">
                          {project.title}
                        </h3>

                        <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                          {project.summary}
                        </p>
                      </div>

                      <div className="mt-5 border-t border-[var(--border-glass)] pt-4">
                        <div className="flex flex-wrap gap-1.5">
                          {project.techStack.map((tech) => {
                            const isTechMatched =
                              activeSkill &&
                              tech.toLowerCase() === activeSkill.toLowerCase();
                            return (
                              <span
                                key={tech}
                                className={[
                                  "rounded-full border px-2.5 py-0.5 font-mono text-[11px] transition-colors",
                                  isTechMatched
                                    ? "border-[var(--accent-primary)] bg-[rgba(var(--accent-primary-rgb),0.2)] font-semibold text-[var(--accent-tertiary)]"
                                    : "border-[var(--border-glass)] bg-white/[0.03] text-[var(--text-secondary)]",
                                ].join(" ")}
                              >
                                {tech}
                              </span>
                            );
                          })}
                        </div>
                        <p className="mt-3 inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--accent-primary)] transition-colors group-hover:text-[var(--accent-tertiary)]">
                          <span>Inspect architecture &amp; breakdown</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </p>
                      </div>
                    </div>
                  </SpotlightCard>
                </MotionReveal>
              );
            })}
          </motion.div>
        )}
      </div>

      {/* Rich Glassmorphic Case-Study & Architecture Preview Drawer */}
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
              className="relative z-10 flex h-full w-full max-w-2xl flex-col overflow-y-auto border-l border-[var(--border-glass-hover)] bg-[var(--bg-canvas)]/95 p-6 shadow-2xl backdrop-blur-2xl sm:p-8"
            >
              {/* Top Controls: Prev / Next Project + Close */}
              <div className="flex items-center justify-between gap-2 pb-4">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => cycleProject(-1)}
                    aria-label="Previous project"
                    className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-glass)] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)] hover:border-[rgba(var(--accent-primary-rgb),0.45)] hover:text-[var(--accent-primary)]"
                  >
                    <ArrowLeft className="h-3 w-3" />
                    <span>Prev</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => cycleProject(1)}
                    aria-label="Next project"
                    className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-glass)] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)] hover:border-[rgba(var(--accent-primary-rgb),0.45)] hover:text-[var(--accent-primary)]"
                  >
                    <span>Next</span>
                    <ArrowRight className="h-3 w-3" />
                  </button>
                  <span className="ml-2 hidden font-mono text-[10px] text-[var(--text-subtle)] sm:inline">
                    Use ← / → keys · Esc to close
                  </span>
                </div>

                <button
                  type="button"
                  aria-label="Close project details"
                  onClick={() => onSelectProject(null)}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[var(--border-glass)] bg-white/[0.04] text-[var(--text-secondary)] transition-colors hover:bg-white/[0.1] hover:text-[var(--text-primary)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Header */}
              <div className="border-b border-[var(--border-glass)] pb-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-[rgba(var(--accent-primary-rgb),0.35)] bg-[rgba(var(--accent-primary-rgb),0.12)] px-3 py-0.5 font-mono text-[11px] text-[var(--accent-primary)]">
                    {activeProject.projectType}
                  </span>
                  {activeProject.categories.map((cat) => (
                    <span
                      key={cat}
                      className="rounded-full border border-[rgba(var(--accent-tertiary-rgb),0.3)] bg-[rgba(var(--accent-tertiary-rgb),0.1)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--accent-tertiary)]"
                    >
                      {cat}
                    </span>
                  ))}
                </div>
                <h3
                  id="project-drawer-title"
                  className="mt-3 text-xl font-bold text-[var(--text-primary)] sm:text-2xl"
                >
                  {activeProject.title}
                </h3>

                {/* Interactive Drawer Tabs */}
                <div className="mt-5 inline-flex flex-wrap gap-1 rounded-xl border border-[var(--border-glass)] bg-black/40 p-1">
                  {(
                    [
                      {
                        id: "overview",
                        label: "Overview & Impact",
                        icon: <Layers className="h-3.5 w-3.5" />,
                      },
                      {
                        id: "architecture",
                        label: "System Architecture",
                        icon: <Network className="h-3.5 w-3.5" />,
                      },
                      {
                        id: "stack",
                        label: "Tech Stack",
                        icon: <Cpu className="h-3.5 w-3.5" />,
                      },
                    ] as const
                  ).map((tab) => {
                    const isTabActive = drawerTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setDrawerTab(tab.id)}
                        className={[
                          "relative inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-xs transition-colors",
                          isTabActive
                            ? "font-semibold text-[#080B12]"
                            : "text-[var(--text-muted)] hover:text-[var(--text-primary)]",
                        ].join(" ")}
                      >
                        {isTabActive && (
                          <motion.span
                            layoutId="drawer-tab-pill"
                            transition={{
                              type: "spring",
                              stiffness: 380,
                              damping: 32,
                            }}
                            className="btn-nexus-primary absolute inset-0 rounded-lg"
                          />
                        )}
                        <span className="relative z-10 inline-flex items-center gap-1.5">
                          {tab.icon}
                          {tab.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Tab Content */}
              <div className="mt-6 flex-1">
                <AnimatePresence mode="wait">
                  {drawerTab === "overview" && (
                    <motion.div
                      key={`overview-${activeProject.id}`}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.18 }}
                      className="space-y-5"
                    >
                      <div className="rounded-2xl border border-[var(--border-glass)] bg-[var(--bg-surface)] p-5">
                        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                          Problem Statement
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                          {activeProject.problem}
                        </p>
                      </div>

                      <div className="rounded-2xl border border-[rgba(var(--accent-tertiary-rgb),0.28)] bg-[linear-gradient(135deg,rgba(var(--accent-tertiary-rgb),0.1),rgba(var(--accent-secondary-rgb),0.06))] p-5">
                        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-tertiary)]">
                          Engineering Solution
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-[var(--text-primary)]">
                          {activeProject.solution}
                        </p>
                      </div>

                      <div>
                        <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                          <Layers className="h-3.5 w-3.5 text-[var(--accent-secondary)]" />
                          Key Implementation Highlights
                        </h4>
                        <ul className="mt-3 space-y-2.5">
                          {activeProject.highlights.map((bullet) => (
                            <li
                              key={bullet}
                              className="flex items-start gap-2.5 rounded-xl border border-[var(--border-glass)] bg-[var(--bg-surface)] p-3.5 text-sm text-[var(--text-secondary)]"
                            >
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-tertiary)]" />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}

                  {drawerTab === "architecture" && (
                    <motion.div
                      key={`arch-${activeProject.id}`}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.18 }}
                      className="space-y-4"
                    >
                      <div className="rounded-2xl border border-[var(--border-glass)] bg-[var(--bg-surface)] p-5">
                        <div className="mb-4 flex items-center justify-between">
                          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                            Component Data-Flow Diagram
                          </p>
                          <span className="font-mono text-[11px] text-[var(--text-muted)]">
                            {activeProject.architecture.length} stages
                          </span>
                        </div>

                        <div className="flex flex-col items-stretch gap-2">
                          {activeProject.architecture.map((node, i) => (
                            <React.Fragment key={node.id}>
                              <div
                                className={[
                                  "rounded-xl border p-4 transition-colors",
                                  TONE_CLASSES[node.tone],
                                ].join(" ")}
                              >
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <span className="font-mono text-[10px] uppercase tracking-wider opacity-90">
                                    {node.layer}
                                  </span>
                                  <span className="h-2 w-2 rounded-full bg-current opacity-85" />
                                </div>
                                <p className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                                  {node.title}
                                </p>
                                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                                  {node.detail}
                                </p>
                              </div>

                              {i < activeProject.architecture.length - 1 && (
                                <div className="flex justify-center py-0.5">
                                  <ArrowDown className="h-4 w-4 text-[var(--accent-secondary)] opacity-80" />
                                </div>
                              )}
                            </React.Fragment>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {drawerTab === "stack" && (
                    <motion.div
                      key={`stack-${activeProject.id}`}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.18 }}
                      className="space-y-5"
                    >
                      <div className="rounded-2xl border border-[var(--border-glass)] bg-[var(--bg-surface)] p-5">
                        <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                          Core Technologies
                        </h4>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {activeProject.techStack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-xl border border-[rgba(var(--accent-primary-rgb),0.35)] bg-[rgba(var(--accent-primary-rgb),0.12)] px-3.5 py-1.5 font-mono text-xs font-medium text-[var(--text-primary)]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="rounded-2xl border border-[var(--border-glass)] bg-[var(--bg-surface)] p-5">
                        <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-tertiary)]">
                          Applied Skills &amp; Competencies
                        </h4>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {activeProject.relatedSkills.map((skill) => (
                            <span
                              key={skill}
                              className="rounded-lg border border-[var(--border-glass)] bg-black/40 px-3 py-1 font-mono text-xs text-[var(--text-secondary)]"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Drawer Footer with clickable blue GitHub link */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-glass)] pt-5">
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
                  className="rounded-xl border border-[var(--border-glass)] bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-[var(--text-secondary)] hover:bg-white/[0.08]"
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
