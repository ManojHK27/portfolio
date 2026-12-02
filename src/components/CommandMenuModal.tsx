"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Copy,
  CornerDownLeft,
  FileText,
  FolderGit2,
  Palette,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { portfolioData, type ProjectItem } from "@/data/portfolio";
import { PORTFOLIO_THEMES, type ThemeId } from "@/data/themes";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";

interface CommandMenuModalProps {
  open: boolean;
  activeTheme: ThemeId;
  onChangeTheme: (theme: ThemeId) => void;
  onClose: () => void;
  onOpenResume: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onSelectSkill: (skill: string) => void;
  onCopyEmail: () => void;
}

interface CommandAction {
  id: string;
  group: string;
  label: string;
  hint: string;
  icon: React.ReactNode;
  run: () => void;
}

/**
 * Keyboard-navigable Developer Command Palette (`Ctrl/Cmd + K`) with live theme switching.
 */
export function CommandMenuModal({
  open,
  activeTheme,
  onChangeTheme,
  onClose,
  onOpenResume,
  onSelectProject,
  onSelectSkill,
  onCopyEmail,
}: CommandMenuModalProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const handleClose = useCallback(() => {
    setQuery("");
    setActiveIndex(0);
    onClose();
  }, [onClose]);

  const scrollTo = useCallback(
    (id: string) => {
      handleClose();
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 60);
    },
    [handleClose]
  );

  const actions = useMemo<CommandAction[]>(() => {
    const base: CommandAction[] = [
      {
        id: "open-resume",
        group: "Quick Actions",
        label: "Open Interactive Resume & Print PDF",
        hint: "PDF / View",
        icon: <FileText className="h-4 w-4 text-[var(--accent-primary)]" />,
        run: () => {
          handleClose();
          onOpenResume();
        },
      },
      {
        id: "copy-email",
        group: "Quick Actions",
        label: `Copy Email (${portfolioData.personal.email})`,
        hint: "Clipboard",
        icon: <Copy className="h-4 w-4 text-[var(--accent-tertiary)]" />,
        run: () => {
          onCopyEmail();
          handleClose();
        },
      },
      {
        id: "open-github",
        group: "Quick Actions",
        label: `Open GitHub (${portfolioData.personal.githubHandle})`,
        hint: "External",
        icon: <GithubIcon className="h-4 w-4 text-[var(--text-primary)]" />,
        run: () => {
          window.open(
            portfolioData.personal.github,
            "_blank",
            "noopener,noreferrer"
          );
          handleClose();
        },
      },
      {
        id: "open-linkedin",
        group: "Quick Actions",
        label: `Open LinkedIn (${portfolioData.personal.linkedinHandle})`,
        hint: "External",
        icon: <LinkedinIcon className="h-4 w-4 text-[var(--accent-secondary)]" />,
        run: () => {
          window.open(
            portfolioData.personal.linkedin,
            "_blank",
            "noopener,noreferrer"
          );
          handleClose();
        },
      },
    ];

    const themeActions: CommandAction[] = PORTFOLIO_THEMES.map((theme) => ({
      id: `theme-${theme.id}`,
      group: "Theme Vibe",
      label: `Switch Theme: ${theme.name}`,
      hint: theme.id === activeTheme ? "Active" : theme.shortName,
      icon: (
        <Palette
          className="h-4 w-4"
          style={{ color: theme.swatches[0] }}
        />
      ),
      run: () => {
        onChangeTheme(theme.id);
        handleClose();
      },
    }));

    const sectionActions: CommandAction[] = [
      {
        id: "nav-overview",
        group: "Sections",
        label: "Jump to Overview & Terminal",
        hint: "#overview",
        icon: <ArrowRight className="h-4 w-4 text-[var(--text-muted)]" />,
        run: () => scrollTo("overview"),
      },
      {
        id: "nav-skills",
        group: "Sections",
        label: "Jump to Skills Matrix & Bento",
        hint: "#skills",
        icon: <ArrowRight className="h-4 w-4 text-[var(--text-muted)]" />,
        run: () => scrollTo("skills"),
      },
      {
        id: "nav-projects",
        group: "Sections",
        label: "Jump to Projects Showcase",
        hint: "#projects",
        icon: <ArrowRight className="h-4 w-4 text-[var(--text-muted)]" />,
        run: () => scrollTo("projects"),
      },
      {
        id: "nav-experience",
        group: "Sections",
        label: "Jump to Timeline & Certifications",
        hint: "#experience",
        icon: <ArrowRight className="h-4 w-4 text-[var(--text-muted)]" />,
        run: () => scrollTo("experience"),
      },
      {
        id: "nav-contact",
        group: "Sections",
        label: "Jump to Contact",
        hint: "#contact",
        icon: <ArrowRight className="h-4 w-4 text-[var(--text-muted)]" />,
        run: () => scrollTo("contact"),
      },
    ];

    const projectActions: CommandAction[] = portfolioData.projects.map(
      (project) => ({
        id: `proj-${project.id}`,
        group: "Projects",
        label: project.title,
        hint: project.techStack.slice(0, 3).join(" · "),
        icon: <FolderGit2 className="h-4 w-4 text-[var(--accent-secondary)]" />,
        run: () => {
          handleClose();
          onSelectProject(project);
          document
            .getElementById("projects")
            ?.scrollIntoView({ behavior: "smooth" });
        },
      })
    );

    const skillActions: CommandAction[] = [
      "Python",
      "Java",
      "Spring Boot",
      "Flask",
      "SQL",
      "DevOps",
      "H2 Database",
    ].map((skill) => ({
      id: `skill-${skill}`,
      group: "Highlight Skill",
      label: `Filter & highlight projects using ${skill}`,
      hint: "Skill Filter",
      icon: <Sparkles className="h-4 w-4 text-[var(--accent-tertiary)]" />,
      run: () => {
        onSelectSkill(skill);
        scrollTo("projects");
      },
    }));

    return [
      ...base,
      ...themeActions,
      ...sectionActions,
      ...projectActions,
      ...skillActions,
    ];
  }, [
    activeTheme,
    handleClose,
    onChangeTheme,
    onCopyEmail,
    onOpenResume,
    onSelectProject,
    onSelectSkill,
    scrollTo,
  ]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.hint.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  const safeActiveIndex =
    filtered.length === 0 ? 0 : Math.min(activeIndex, filtered.length - 1);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        if (filtered.length > 0) {
          setActiveIndex((prev) => (prev + 1) % filtered.length);
        }
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (filtered.length > 0) {
          setActiveIndex(
            (prev) => (prev - 1 + filtered.length) % filtered.length
          );
        }
      } else if (e.key === "Enter") {
        const selected = filtered[safeActiveIndex];
        if (selected) {
          e.preventDefault();
          selected.run();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, handleClose, filtered, safeActiveIndex]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="no-print fixed inset-0 z-50 flex items-start justify-center px-4 pt-20 sm:pt-28"
          role="dialog"
          aria-modal="true"
          aria-label="Developer Command Palette"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.18 }}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--border-glass-hover)] bg-[var(--bg-surface)]/95 shadow-2xl backdrop-blur-xl"
          >
            {/* Search input */}
            <div className="flex items-center gap-3 border-b border-[var(--border-glass)] px-4 py-3.5">
              <Search className="h-4 w-4 text-[var(--accent-primary)]" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                placeholder="Type a command, theme, project, skill, or section..."
                className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
              />
              <button
                type="button"
                aria-label="Close command menu"
                onClick={handleClose}
                className="rounded-lg border border-[var(--border-glass)] p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="py-8 text-center font-mono text-xs text-[var(--text-muted)]">
                  No matching commands found.
                </p>
              ) : (
                <div className="space-y-1">
                  {filtered.map((item, idx) => {
                    const isActive = idx === safeActiveIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={item.run}
                        className={[
                          "flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors",
                          isActive
                            ? "border border-[rgba(var(--accent-primary-rgb),0.4)] bg-[rgba(var(--accent-primary-rgb),0.12)]"
                            : "border border-transparent hover:bg-white/[0.04]",
                        ].join(" ")}
                      >
                        <div className="flex items-center gap-3 overflow-hidden">
                          <span className="shrink-0">{item.icon}</span>
                          <div className="truncate">
                            <p className="truncate text-sm font-medium text-[var(--text-primary)]">
                              {item.label}
                            </p>
                            <p className="font-mono text-[10px] text-[var(--text-muted)]">
                              {item.group}
                            </p>
                          </div>
                        </div>
                        <span className="shrink-0 rounded-md border border-[var(--border-glass)] bg-black/35 px-2 py-0.5 font-mono text-[10px] text-[var(--text-secondary)]">
                          {item.hint}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Keyboard Shortcut Hints Footer */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-glass)] bg-black/40 px-4 py-2 font-mono text-[10px] text-[var(--text-muted)]">
              <div className="flex items-center gap-3">
                <span>↑↓ Navigate</span>
                <span className="inline-flex items-center gap-1">
                  <CornerDownLeft className="h-2.5 w-2.5" /> Select
                </span>
                <span>Esc Close</span>
              </div>
              <span className="text-[var(--accent-tertiary)]">
                {filtered.length} command{filtered.length === 1 ? "" : "s"}
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
