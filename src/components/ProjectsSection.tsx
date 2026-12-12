"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Database,
  Layers,
  Layout,
  Network,
  Search,
  Server,
  Sparkles,
  Terminal,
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

type ExplorerView = "graph" | "overview" | "methods" | "stack";
type FocusLayerKey = "all" | "frontend" | "backend" | "database";

interface LayerBreakdown {
  frontend: {
    title: string;
    stack: string[];
    detail: string;
  };
  backend: {
    title: string;
    stack: string[];
    detail: string;
    methods: string[];
  };
  database: {
    title: string;
    stack: string[];
    detail: string;
  };
}

const PROJECT_LAYER_MAP: Record<string, LayerBreakdown> = {
  "ise-seatplan": {
    frontend: {
      title: "Staff & Exam Rule Input",
      stack: ["REST Payload", "JSON Rules"],
      detail: "Captures hall capacities, USN ranges, blocked seats, and semester constraints.",
    },
    backend: {
      title: "Spring Boot REST Service",
      stack: ["Java", "Spring Boot", "REST API"],
      detail: "Validates seating rules and computes conflict-free hall allocation matrices.",
      methods: [
        "POST /api/seating/allocate",
        "validateRoomCapacity()",
        "skipBlockedSeats()",
        "generateHallPlan()",
      ],
    },
    database: {
      title: "H2 Relational Persistence",
      stack: ["H2 Database", "SQL"],
      detail: "Persists hall layouts, blocked seat indexes, and generated exam seating schedules.",
    },
  },
  "esim-eatm": {
    frontend: {
      title: "CLI & JSON Tool Manifest",
      stack: ["JSON Config", "CLI Interface"],
      detail: "Reads structured JSON tool definitions, versions, and user setup parameters.",
    },
    backend: {
      title: "Python Automation Core",
      stack: ["Python", "DevOps"],
      detail: "Automates package discovery, version compatibility checks, installs, and updates.",
      methods: [
        "loadToolManifest()",
        "checkDependencies()",
        "verifyToolVersion()",
        "runInstallerUpdate()",
      ],
    },
    database: {
      title: "JSON State & Execution Logs",
      stack: ["JSON Logs", "Local Config"],
      detail: "Records structured action/error traces and installed tool versions for debugging.",
    },
  },
  "ai-talent-engine": {
    frontend: {
      title: "Analytics Dashboard UI",
      stack: ["HTML", "CSS", "Dashboard UI"],
      detail: "Presents candidate scores, role-fit comparisons, and interactive talent rankings.",
    },
    backend: {
      title: "Flask API & ML Evaluator",
      stack: ["Python", "Flask", "ML Pipeline"],
      detail: "Processes applicant profiles and evaluates role-fit scores for talent recommendations.",
      methods: [
        "POST /evaluate-candidate",
        "extractProfileFeatures()",
        "scoreRoleCompatibility()",
        "rankRecommendedTalent()",
      ],
    },
    database: {
      title: "SQL Candidate Store",
      stack: ["SQL", "MySQL"],
      detail: "Stores candidate profiles, computed match scores, and role criteria tables.",
    },
  },
  "simple-quiz-app": {
    frontend: {
      title: "Interactive Quiz Web UI",
      stack: ["HTML", "CSS"],
      detail: "Displays dynamic trivia questions, answer selection controls, and score summaries.",
    },
    backend: {
      title: "Java Servlets + Trivia API",
      stack: ["Java", "Java Servlets", "Trivia API"],
      detail: "Fetches live questions from Trivia API, handles quiz sessions, and scores answers.",
      methods: [
        "doGet() /QuizServlet",
        "fetchTriviaQuestions()",
        "evaluateAnswers()",
        "saveAttemptResult()",
      ],
    },
    database: {
      title: "H2 Quiz Persistence",
      stack: ["H2 Database", "SQL"],
      detail: "Persists quiz attempt scores, user sessions, and historical results.",
    },
  },
  "google-image-downloader": {
    frontend: {
      title: "Tkinter Desktop GUI",
      stack: ["Tkinter", "Desktop UI"],
      detail: "Provides keyword search bar, count/type filter controls, and download triggers.",
    },
    backend: {
      title: "Python Query & Filter Pipeline",
      stack: ["Python", "Requests"],
      detail: "Executes keyword image queries, filters URLs by user rules, and streams downloads.",
      methods: [
        "submitKeywordQuery()",
        "fetchSearchResults()",
        "filterImageUrls()",
        "downloadBulkAssets()",
      ],
    },
    database: {
      title: "Local File System Storage",
      stack: ["Local Directory", "File I/O"],
      detail: "Writes validated downloaded images into organized keyword-labeled local folders.",
    },
  },
  "kinetic-gear-ecommerce": {
    frontend: {
      title: "Storefront & Cart UI",
      stack: ["HTML5", "CSS3", "Responsive Grid"],
      detail: "48-item hardware catalog across 10 categories with expandable cart drawer.",
    },
    backend: {
      title: "Client E-Commerce Engine",
      stack: ["JavaScript (ES6+)"],
      detail: "Handles live product search, category filtering, sorting, and cart updates.",
      methods: [
        "renderProductCatalogue()",
        "filterByCategoryAndSearch()",
        "sortProductsByPrice()",
        "addToCartAndUpdateTotal()",
      ],
    },
    database: {
      title: "Structured Catalogue State",
      stack: ["Products Array", "Cart State"],
      detail: "Stores 48 product records, pricing metadata, and dynamic shopping cart items.",
    },
  },
  "skycast-weather-dashboard": {
    frontend: {
      title: "Atmospheric Bento & Map UI",
      stack: ["HTML5", "CSS3", "Leaflet.js"],
      detail: "Street/Village & Esri Satellite interactive map layers with draggable radar pin.",
    },
    backend: {
      title: "Geospatial & Forecast Logic",
      stack: ["JavaScript", "REST API"],
      detail: "Resolves hyper-local villages/cities via autocomplete search and pin reverse geocoding.",
      methods: [
        "searchLocationAutocomplete()",
        "reverseGeocodeCoordinates()",
        "fetchLiveWeatherForecast()",
        "switchMapTileLayer()",
      ],
    },
    database: {
      title: "External Geo & Weather Feeds",
      stack: ["Open-Source Geo APIs", "Map Tiles"],
      detail: "Consumes live meteorological telemetry, Carto Voyager tiles, and Esri imagery.",
    },
  },
  "interncircle-todo-list": {
    frontend: {
      title: "Task Workspace & Subtask UI",
      stack: ["HTML5", "CSS3", "Drag & Drop"],
      detail: "Priority tags, category filters, overdue alerts, and nested checklists.",
    },
    backend: {
      title: "Client Task Workspace Engine",
      stack: ["Vanilla JavaScript"],
      detail: "Manages priority filtering, subtasks, analytics counters, and drag-and-drop ordering.",
      methods: [
        "createTaskWithMetadata()",
        "toggleNestedSubtask()",
        "reorderTasksDragDrop()",
        "exportWorkspaceJson()",
      ],
    },
    database: {
      title: "Browser LocalStorage + JSON",
      stack: ["LocalStorage", "JSON Backup"],
      detail: "Persists tasks, subtasks, and filters locally with JSON export portability.",
    },
  },
  "interncircle-pricing-cards": {
    frontend: {
      title: "3-Tier SaaS Pricing UI",
      stack: ["HTML5", "CSS3"],
      detail: "Starter, Pro & Business cards with Popular/Best Value ribbons and hover transitions.",
    },
    backend: {
      title: "Billing Toggle Controller",
      stack: ["JavaScript", "ARIA Switch"],
      detail: "Switches Monthly/Yearly rates dynamically while keeping aria-checked accessible.",
      methods: [
        "toggleBillingCycle()",
        "updateTierPricingLabels()",
        "syncAriaCheckedState()",
      ],
    },
    database: {
      title: "Tier Pricing Configuration",
      stack: ["Structured Rate Map"],
      detail: "Defines monthly and annual pricing schedules cleanly across three tiers.",
    },
  },
};

function getProjectLayerBreakdown(project: ProjectItem): LayerBreakdown {
  if (PROJECT_LAYER_MAP[project.id]) {
    return PROJECT_LAYER_MAP[project.id];
  }
  return {
    frontend: {
      title: project.architecture[0]?.title ?? "Client / Entry",
      stack: project.techStack.slice(0, 2),
      detail: project.architecture[0]?.detail ?? project.summary,
    },
    backend: {
      title: project.architecture[1]?.title ?? "Application Core",
      stack: project.techStack,
      detail: project.solution,
      methods: project.architecture.map((n) => n.title),
    },
    database: {
      title: project.architecture[project.architecture.length - 1]?.title ?? "Storage",
      stack: project.relatedSkills.filter((s) => /sql|h2|database|json/i.test(s)),
      detail:
        project.architecture[project.architecture.length - 1]?.detail ??
        "Persistent project data storage.",
    },
  };
}

const doesProjectMatchSkill = (project: ProjectItem, skill: string | null) => {
  if (!skill) return false;
  const lower = skill.toLowerCase();
  return (
    project.techStack.some((t) => t.toLowerCase() === lower) ||
    project.relatedSkills.some((s) => s.toLowerCase() === lower)
  );
};

/**
 * NEXUS Section 03: Software Product Showcase + Pic-1 Interactive Node-Graph Explorer Modal.
 */
export function ProjectsSection({
  activeSkill,
  selectedSkill,
  onClearSkill,
  activeProject,
  onSelectProject,
}: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ProjectCategory
  >("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [explorerView, setExplorerView] = useState<ExplorerView>("graph");
  const [focusedLayer, setFocusedLayer] = useState<FocusLayerKey>("all");

  const categories: ("All" | ProjectCategory)[] = [
    "All",
    "Full-Stack",
    "Web App",
    "AI/ML",
    "Systems/DevOps",
    "Desktop Utility",
  ];

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return portfolioData.projects.filter((project) => {
      const categoryMatch =
        selectedCategory === "All" ||
        project.categories.includes(selectedCategory);
      if (!categoryMatch) return false;

      if (!query) return true;
      const inTitle = project.title.toLowerCase().includes(query);
      const inSummary = project.summary.toLowerCase().includes(query);
      const inTech = project.techStack.some((t) =>
        t.toLowerCase().includes(query)
      );
      const inSkills = project.relatedSkills.some((s) =>
        s.toLowerCase().includes(query)
      );
      return inTitle || inSummary || inTech || inSkills;
    });
  }, [selectedCategory, searchQuery]);

  const cycleProject = (direction: 1 | -1) => {
    if (!activeProject) return;
    const pool =
      filteredProjects.length > 0 ? filteredProjects : portfolioData.projects;
    const idx = pool.findIndex((p) => p.id === activeProject.id);
    const currentIdx = idx === -1 ? 0 : idx;
    const nextIdx = (currentIdx + direction + pool.length) % pool.length;
    setExplorerView("graph");
    setFocusedLayer("all");
    onSelectProject(pool[nextIdx]);
  };

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onSelectProject(null);
        return;
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        const pool =
          filteredProjects.length > 0 ? filteredProjects : portfolioData.projects;
        const idx = pool.findIndex((p) => p.id === activeProject.id);
        const nextIdx = ((idx === -1 ? 0 : idx) + 1) % pool.length;
        setExplorerView("graph");
        setFocusedLayer("all");
        onSelectProject(pool[nextIdx]);
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        const pool =
          filteredProjects.length > 0 ? filteredProjects : portfolioData.projects;
        const idx = pool.findIndex((p) => p.id === activeProject.id);
        const prevIdx = ((idx === -1 ? 0 : idx) - 1 + pool.length) % pool.length;
        setExplorerView("graph");
        setFocusedLayer("all");
        onSelectProject(pool[prevIdx]);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeProject, filteredProjects, onSelectProject]);

  const openProjectExplorer = (project: ProjectItem) => {
    setExplorerView("graph");
    setFocusedLayer("all");
    onSelectProject(project);
  };

  const layerData = activeProject
    ? getProjectLayerBreakdown(activeProject)
    : null;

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
                Click any build below to launch its interactive Node-Graph
                Explorer across Frontend, Backend, Methods, and Database layers.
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

        {/* Project Grid */}
        {filteredProjects.length === 0 ? (
          <div className="rounded-2xl border border-[var(--border-glass)] bg-[var(--bg-surface)] p-10 text-center">
            <p className="font-mono text-sm text-[var(--text-muted)]">
              No projects match &ldquo;{searchQuery}&rdquo; in {selectedCategory}.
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
                    onClick={() => openProjectExplorer(project)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        openProjectExplorer(project);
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
                          <div className="flex items-center gap-1.5">
                            {project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                aria-label={`Open ${project.shortTitle} live demo`}
                                className="inline-flex items-center gap-1 rounded-full border border-[rgba(var(--accent-primary-rgb),0.4)] bg-[rgba(var(--accent-primary-rgb),0.12)] px-2.5 py-1 font-mono text-[10px] text-[var(--accent-tertiary)] transition-colors hover:bg-[rgba(var(--accent-primary-rgb),0.22)]"
                              >
                                <span>Live</span>
                                <ArrowUpRight className="h-3 w-3" />
                              </a>
                            )}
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
                          <span>Open architecture node graph</span>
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

      {/* ===================================================================
          PIC-1 REFERENCE: PROJECT ARCHITECTURE EXPLORATION GRAPH MODAL
          =================================================================== */}
      <AnimatePresence>
        {activeProject && layerData && (
          <div
            className="no-print fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-5"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-explorer-title"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => onSelectProject(null)}
              className="fixed inset-0 bg-[#04060C]/85 backdrop-blur-md"
            />

            {/* Main Explorer Dashboard Shell */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-[rgba(var(--accent-primary-rgb),0.38)] bg-[#080B12]/95 shadow-[0_32px_90px_-16px_rgba(0,0,0,0.95),0_0_50px_-12px_rgba(var(--accent-primary-rgb),0.35)]"
            >
              {/* Top Glowing Trim Line */}
              <div
                aria-hidden="true"
                className="h-0.5 w-full bg-gradient-to-r from-[var(--accent-primary)] via-[var(--accent-secondary)] to-[var(--accent-primary)]"
              />

              {/* Top Window Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-glass)] bg-[#0D1421]/85 px-4 py-3 sm:px-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[rgba(var(--accent-primary-rgb),0.45)] bg-[rgba(var(--accent-primary-rgb),0.14)] font-mono text-xs font-bold text-[var(--accent-primary)]">
                    <Network className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--accent-primary)]">
                      SYSTEM EXPLORATION GRAPH
                    </p>
                    <h3
                      id="project-explorer-title"
                      className="font-display text-sm font-bold text-[var(--text-primary)] sm:text-base"
                    >
                      {activeProject.title}
                    </h3>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => cycleProject(-1)}
                    aria-label="Previous project"
                    className="inline-flex h-8 items-center gap-1 rounded-lg border border-[var(--border-glass)] bg-white/[0.03] px-2.5 font-mono text-[11px] text-[var(--text-secondary)] hover:border-[rgba(var(--accent-primary-rgb),0.45)] hover:text-[var(--accent-primary)]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Prev</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => cycleProject(1)}
                    aria-label="Next project"
                    className="inline-flex h-8 items-center gap-1 rounded-lg border border-[var(--border-glass)] bg-white/[0.03] px-2.5 font-mono text-[11px] text-[var(--text-secondary)] hover:border-[rgba(var(--accent-primary-rgb),0.45)] hover:text-[var(--accent-primary)]"
                  >
                    <span className="hidden sm:inline">Next</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Close project explorer"
                    onClick={() => onSelectProject(null)}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-glass)] bg-white/[0.04] text-[var(--text-secondary)] hover:bg-white/[0.1] hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Body: Left Rail Sidebar + Main Content Area */}
              <div className="flex flex-1 flex-col overflow-y-auto md:flex-row md:overflow-hidden">
                {/* Left Sidebar Rail (Pic-1 pattern) */}
                <aside className="flex shrink-0 flex-row gap-1.5 overflow-x-auto border-b border-[var(--border-glass)] bg-[#0A0F1A] p-3 md:w-56 md:flex-col md:border-r md:border-b-0 md:p-4">
                  {(
                    [
                      {
                        id: "graph",
                        label: "Exploration Graph",
                        icon: <Network className="h-4 w-4" />,
                      },
                      {
                        id: "methods",
                        label: "Methods & Layers",
                        icon: <Terminal className="h-4 w-4" />,
                      },
                      {
                        id: "overview",
                        label: "Problem & Solution",
                        icon: <Layers className="h-4 w-4" />,
                      },
                      {
                        id: "stack",
                        label: "Tech & Skills",
                        icon: <Cpu className="h-4 w-4" />,
                      },
                    ] as const
                  ).map((item) => {
                    const active = explorerView === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setExplorerView(item.id)}
                        className={[
                          "flex shrink-0 items-center gap-2.5 rounded-xl px-3 py-2.5 text-left font-mono text-xs transition-all",
                          active
                            ? "border border-[rgba(var(--accent-primary-rgb),0.55)] bg-[rgba(var(--accent-primary-rgb),0.14)] font-semibold text-[var(--accent-tertiary)] shadow-[0_0_20px_-6px_rgba(var(--accent-primary-rgb),0.5)]"
                            : "border border-transparent text-[var(--text-muted)] hover:bg-white/[0.04] hover:text-[var(--text-primary)]",
                        ].join(" ")}
                      >
                        <span className={active ? "text-[var(--accent-primary)]" : ""}>
                          {item.icon}
                        </span>
                        <span>{item.label}</span>
                      </button>
                    );
                  })}

                  <div className="mt-auto hidden space-y-2 border-t border-[var(--border-glass)] pt-4 md:block">
                    <div className="rounded-xl border border-[var(--border-glass)] bg-[#080B12]/80 p-3">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-subtle)]">
                        Classification
                      </p>
                      <p className="mt-1 text-xs font-medium text-[var(--text-primary)]">
                        {activeProject.projectType}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1">
                        {activeProject.categories.map((cat) => (
                          <span
                            key={cat}
                            className="rounded-full border border-[rgba(var(--accent-secondary-rgb),0.35)] bg-[rgba(var(--accent-secondary-rgb),0.12)] px-2 py-0.5 font-mono text-[10px] text-[var(--accent-secondary)]"
                          >
                            {cat}
                          </span>
                        ))}
                      </div>
                    </div>

                    {activeProject.liveUrl && (
                      <a
                        href={activeProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-nexus-primary flex w-full items-center justify-center gap-2 rounded-xl px-3 py-2 font-mono text-xs font-semibold"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}

                    <a
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--border-glass)] bg-white/[0.04] px-3 py-2 font-mono text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[rgba(var(--accent-primary-rgb),0.45)] hover:text-[var(--accent-primary)]"
                    >
                      <GithubIcon className="h-3.5 w-3.5" />
                      <span>Open GitHub</span>
                    </a>
                  </div>
                </aside>

                {/* Main Scrollable Stage */}
                <div className="flex-1 overflow-y-auto p-4 sm:p-6">
                  {explorerView === "graph" && (
                    <div className="space-y-6">
                      {/* Pic-1 Branching Glowing Node-Graph Canvas */}
                      <div className="relative overflow-hidden rounded-2xl border border-[var(--border-glass)] bg-[#060911] p-5 sm:p-7">
                        {/* Subtle Technical Grid Backdrop */}
                        <div
                          aria-hidden="true"
                          className="bg-engineering-grid pointer-events-none absolute inset-0 opacity-70"
                        />

                        {/* Branching SVG Bezier Curves (Desktop) */}
                        <svg
                          viewBox="0 0 800 320"
                          className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
                          preserveAspectRatio="none"
                          aria-hidden="true"
                        >
                          <defs>
                            <filter id="nexusBranchGlow" x="-20%" y="-20%" width="140%" height="140%">
                              <feGaussianBlur stdDeviation="3" result="blur" />
                              <feComposite in="SourceGraphic" in2="blur" operator="over" />
                            </filter>
                          </defs>
                          {/* Root -> Frontend (Cyan) */}
                          <path
                            d="M 195 160 C 295 160, 305 56, 395 56"
                            fill="none"
                            stroke="#00D9FF"
                            strokeWidth="2.2"
                            strokeOpacity={focusedLayer === "all" || focusedLayer === "frontend" ? 0.85 : 0.22}
                            filter="url(#nexusBranchGlow)"
                          />
                          {/* Root -> Backend (Violet) */}
                          <path
                            d="M 195 160 C 295 160, 305 160, 395 160"
                            fill="none"
                            stroke="#7865FF"
                            strokeWidth="2.4"
                            strokeOpacity={focusedLayer === "all" || focusedLayer === "backend" ? 0.9 : 0.22}
                            filter="url(#nexusBranchGlow)"
                          />
                          {/* Root -> Database (Amber/Emerald) */}
                          <path
                            d="M 195 160 C 295 160, 305 264, 395 264"
                            fill="none"
                            stroke="#F59E0B"
                            strokeWidth="2.2"
                            strokeOpacity={focusedLayer === "all" || focusedLayer === "database" ? 0.85 : 0.22}
                            filter="url(#nexusBranchGlow)"
                          />
                        </svg>

                        {/* Interactive Node Graph Grid */}
                        <div className="relative z-10 grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
                          {/* Root Core Project Node */}
                          <div className="lg:col-span-4">
                            <button
                              type="button"
                              onClick={() => setFocusedLayer("all")}
                              className={[
                                "w-full rounded-2xl border p-5 text-left transition-all",
                                focusedLayer === "all"
                                  ? "border-[rgba(var(--accent-primary-rgb),0.75)] bg-[#0D1421]/95 shadow-[0_0_32px_-8px_rgba(var(--accent-primary-rgb),0.6)]"
                                  : "border-[var(--border-glass)] bg-[#0D1421]/80 hover:border-[rgba(var(--accent-primary-rgb),0.45)]",
                              ].join(" ")}
                            >
                              <div className="flex items-center gap-3">
                                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[rgba(var(--accent-primary-rgb),0.6)] bg-[rgba(var(--accent-primary-rgb),0.16)] text-[var(--accent-primary)] shadow-[0_0_20px_-4px_rgba(var(--accent-primary-rgb),0.6)]">
                                  <Cpu className="h-5 w-5" />
                                </span>
                                <div>
                                  <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-primary)]">
                                    CORE SYSTEM
                                  </span>
                                  <h4 className="font-display text-base font-bold text-white">
                                    {activeProject.shortTitle}
                                  </h4>
                                </div>
                              </div>
                              <p className="mt-3 text-xs leading-relaxed text-[var(--text-muted)]">
                                {activeProject.summary}
                              </p>
                              <div className="mt-3 flex flex-wrap gap-1.5">
                                {activeProject.techStack.map((tech) => (
                                  <span
                                    key={tech}
                                    className="rounded-full border border-[var(--border-glass)] bg-black/40 px-2 py-0.5 font-mono text-[10px] text-[var(--accent-tertiary)]"
                                  >
                                    {tech}
                                  </span>
                                ))}
                              </div>
                            </button>
                          </div>

                          {/* Three Branching Layers: Frontend / Backend / Database */}
                          <div className="space-y-4 lg:col-span-8">
                            {/* Branch 1: Frontend */}
                            <button
                              type="button"
                              onClick={() =>
                                setFocusedLayer(
                                  focusedLayer === "frontend" ? "all" : "frontend"
                                )
                              }
                              className={[
                                "flex w-full flex-col justify-between gap-3 rounded-xl border p-4 text-left transition-all sm:flex-row sm:items-center",
                                focusedLayer === "frontend"
                                  ? "border-[#00D9FF] bg-[#0D1421] shadow-[0_0_26px_-6px_rgba(0,217,255,0.55)]"
                                  : "border-cyan-400/30 bg-[#0D1421]/85 hover:border-cyan-400/65",
                              ].join(" ")}
                            >
                              <div className="flex items-start gap-3">
                                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-cyan-400/45 bg-cyan-400/15 text-cyan-300">
                                  <Layout className="h-4 w-4" />
                                </span>
                                <div>
                                  <p className="font-mono text-[10px] uppercase tracking-wider text-cyan-300">
                                    01 · FRONTEND / ENTRY LAYER
                                  </p>
                                  <p className="font-display text-sm font-semibold text-white">
                                    {layerData.frontend.title}
                                  </p>
                                  <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                                    {layerData.frontend.detail}
                                  </p>
                                </div>
                              </div>
                              <div className="flex flex-wrap gap-1.5 sm:justify-end">
                                {layerData.frontend.stack.map((item) => (
                                  <span
                                    key={item}
                                    className="rounded-md border border-cyan-400/35 bg-cyan-400/10 px-2 py-0.5 font-mono text-[10px] text-cyan-200"
                                  >
                                    {item}
                                  </span>
                                ))}
                              </div>
                            </button>

                            {/* Branch 2: Backend & Methods */}
                            <button
                              type="button"
                              onClick={() =>
                                setFocusedLayer(
                                  focusedLayer === "backend" ? "all" : "backend"
                                )
                              }
                              className={[
                                "flex w-full flex-col justify-between gap-3 rounded-xl border p-4 text-left transition-all sm:flex-row sm:items-center",
                                focusedLayer === "backend"
                                  ? "border-[#7865FF] bg-[#0D1421] shadow-[0_0_26px_-6px_rgba(120,101,255,0.6)]"
                                  : "border-violet-400/35 bg-[#0D1421]/85 hover:border-violet-400/70",
                              ].join(" ")}
                            >
                              <div className="flex items-start gap-3">
                                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-violet-400/45 bg-violet-400/15 text-violet-300">
                                  <Server className="h-4 w-4" />
                                </span>
                                <div>
                                  <p className="font-mono text-[10px] uppercase tracking-wider text-violet-300">
                                    02 · BACKEND &amp; METHODS
                                  </p>
                                  <p className="font-display text-sm font-semibold text-white">
                                    {layerData.backend.title}
                                  </p>
                                  <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                                    {layerData.backend.detail}
                                  </p>
                                </div>
                              </div>
                              <div className="flex flex-wrap gap-1.5 sm:max-w-[220px] sm:justify-end">
                                {layerData.backend.methods.map((method) => (
                                  <span
                                    key={method}
                                    className="rounded-md border border-violet-400/35 bg-violet-400/12 px-2 py-0.5 font-mono text-[10px] text-violet-200"
                                  >
                                    {method}
                                  </span>
                                ))}
                              </div>
                            </button>

                            {/* Branch 3: Database & Persistence */}
                            <button
                              type="button"
                              onClick={() =>
                                setFocusedLayer(
                                  focusedLayer === "database" ? "all" : "database"
                                )
                              }
                              className={[
                                "flex w-full flex-col justify-between gap-3 rounded-xl border p-4 text-left transition-all sm:flex-row sm:items-center",
                                focusedLayer === "database"
                                  ? "border-amber-400 bg-[#0D1421] shadow-[0_0_26px_-6px_rgba(245,158,11,0.55)]"
                                  : "border-amber-400/35 bg-[#0D1421]/85 hover:border-amber-400/70",
                              ].join(" ")}
                            >
                              <div className="flex items-start gap-3">
                                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-amber-400/45 bg-amber-400/15 text-amber-300">
                                  <Database className="h-4 w-4" />
                                </span>
                                <div>
                                  <p className="font-mono text-[10px] uppercase tracking-wider text-amber-300">
                                    03 · DATABASE &amp; STORAGE
                                  </p>
                                  <p className="font-display text-sm font-semibold text-white">
                                    {layerData.database.title}
                                  </p>
                                  <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                                    {layerData.database.detail}
                                  </p>
                                </div>
                              </div>
                              <div className="flex flex-wrap gap-1.5 sm:justify-end">
                                {layerData.database.stack.map((db) => (
                                  <span
                                    key={db}
                                    className="rounded-md border border-amber-400/35 bg-amber-400/10 px-2 py-0.5 font-mono text-[10px] text-amber-200"
                                  >
                                    {db}
                                  </span>
                                ))}
                              </div>
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Bottom Overlapping 3-Card Telemetry Strip (Pic-1 bottom cards pattern) */}
                      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                        <div className="rounded-xl border border-[var(--border-glass)] bg-[#0D1421]/90 p-4">
                          <p className="font-mono text-[10px] uppercase tracking-wider text-cyan-300">
                            Methods &amp; Endpoints
                          </p>
                          <ul className="mt-2.5 space-y-1.5 font-mono text-xs text-[var(--text-secondary)]">
                            {layerData.backend.methods.map((fn) => (
                              <li key={fn} className="flex items-center gap-2">
                                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]" />
                                <span className="truncate">{fn}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="rounded-xl border border-[var(--border-glass)] bg-[#0D1421]/90 p-4">
                          <p className="font-mono text-[10px] uppercase tracking-wider text-violet-300">
                            Architecture Stages
                          </p>
                          <div className="mt-2.5 space-y-1.5">
                            {activeProject.architecture.map((stage, idx) => (
                              <div
                                key={stage.id}
                                className="flex items-center justify-between gap-2 text-xs"
                              >
                                <span className="truncate text-[var(--text-secondary)]">
                                  {idx + 1}. {stage.title}
                                </span>
                                <span className="shrink-0 font-mono text-[10px] text-emerald-400">
                                  Active
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="rounded-xl border border-[var(--border-glass)] bg-[#0D1421]/90 p-4">
                          <p className="font-mono text-[10px] uppercase tracking-wider text-amber-300">
                            Verified Outcome
                          </p>
                          <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                            {activeProject.highlights[0] ?? activeProject.solution}
                          </p>
                          <a
                            href={activeProject.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-3 inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--accent-primary)] hover:underline"
                          >
                            <GithubIcon className="h-3.5 w-3.5" />
                            <span>{activeProject.githubLabel}</span>
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        </div>
                      </div>
                    </div>
                  )}

                  {explorerView === "methods" && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                        <div className="rounded-2xl border border-cyan-400/35 bg-[#0D1421] p-5">
                          <p className="font-mono text-xs uppercase tracking-wider text-cyan-300">
                            Frontend Layer
                          </p>
                          <h4 className="font-display mt-2 text-base font-semibold text-white">
                            {layerData.frontend.title}
                          </h4>
                          <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                            {layerData.frontend.detail}
                          </p>
                        </div>

                        <div className="rounded-2xl border border-violet-400/35 bg-[#0D1421] p-5">
                          <p className="font-mono text-xs uppercase tracking-wider text-violet-300">
                            Backend Engine
                          </p>
                          <h4 className="font-display mt-2 text-base font-semibold text-white">
                            {layerData.backend.title}
                          </h4>
                          <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                            {layerData.backend.detail}
                          </p>
                        </div>

                        <div className="rounded-2xl border border-amber-400/35 bg-[#0D1421] p-5">
                          <p className="font-mono text-xs uppercase tracking-wider text-amber-300">
                            Database Layer
                          </p>
                          <h4 className="font-display mt-2 text-base font-semibold text-white">
                            {layerData.database.title}
                          </h4>
                          <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                            {layerData.database.detail}
                          </p>
                        </div>
                      </div>

                      <div className="rounded-2xl border border-[var(--border-glass)] bg-[#0D1421] p-5">
                        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                          Execution Methods &amp; Request Pipeline
                        </p>
                        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                          {layerData.backend.methods.map((method, idx) => (
                            <div
                              key={method}
                              className="flex items-center gap-3 rounded-xl border border-[var(--border-glass)] bg-[#080B12]/80 p-3.5"
                            >
                              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[rgba(var(--accent-primary-rgb),0.16)] font-mono text-xs font-bold text-[var(--accent-primary)]">
                                {idx + 1}
                              </span>
                              <code className="font-mono text-xs text-[var(--text-primary)]">
                                {method}
                              </code>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {explorerView === "overview" && (
                    <div className="space-y-4">
                      <div className="rounded-2xl border border-[var(--border-glass)] bg-[#0D1421] p-5">
                        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                          Problem Statement
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                          {activeProject.problem}
                        </p>
                      </div>

                      <div className="rounded-2xl border border-[rgba(var(--accent-primary-rgb),0.3)] bg-[linear-gradient(135deg,rgba(var(--accent-primary-rgb),0.1),rgba(var(--accent-secondary-rgb),0.06))] p-5">
                        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-tertiary)]">
                          Engineering Solution
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-[var(--text-primary)]">
                          {activeProject.solution}
                        </p>
                      </div>

                      <div className="rounded-2xl border border-[var(--border-glass)] bg-[#0D1421] p-5">
                        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                          Key Implementation Highlights
                        </p>
                        <ul className="mt-3 space-y-2.5">
                          {activeProject.highlights.map((bullet) => (
                            <li
                              key={bullet}
                              className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
                            >
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}

                  {explorerView === "stack" && (
                    <div className="space-y-4">
                      <div className="rounded-2xl border border-[var(--border-glass)] bg-[#0D1421] p-5">
                        <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                          Core Technologies Used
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

                      <div className="rounded-2xl border border-[var(--border-glass)] bg-[#0D1421] p-5">
                        <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-secondary)]">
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
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
