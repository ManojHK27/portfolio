"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Copy,
  FileText,
  FolderGit2,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { portfolioData, type ProjectItem } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";

interface CommandMenuModalProps {
  open: boolean;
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
 * Keyboard-friendly Command Menu (Ctrl/Cmd + K) for rapid navigation,
 * resume export, skill filtering, and project inspection.
 */
export function CommandMenuModal({
  open,
  onClose,
  onOpenResume,
  onSelectProject,
  onSelectSkill,
  onCopyEmail,
}: CommandMenuModalProps) {
  const [query, setQuery] = useState("");

  const handleClose = useCallback(() => {
    setQuery("");
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, handleClose]);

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
        hint: "Resume Modal",
        icon: <FileText className="h-4 w-4 text-cyan-400" />,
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
        icon: <Copy className="h-4 w-4 text-emerald-400" />,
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
        icon: <GithubIcon className="h-4 w-4 text-zinc-200" />,
        run: () => {
          window.open(portfolioData.personal.github, "_blank", "noopener,noreferrer");
          handleClose();
        },
      },
      {
        id: "open-linkedin",
        group: "Quick Actions",
        label: `Open LinkedIn (${portfolioData.personal.linkedinHandle})`,
        hint: "External",
        icon: <LinkedinIcon className="h-4 w-4 text-sky-400" />,
        run: () => {
          window.open(portfolioData.personal.linkedin, "_blank", "noopener,noreferrer");
          handleClose();
        },
      },
      {
        id: "nav-overview",
        group: "Sections",
        label: "Jump to Overview",
        hint: "#overview",
        icon: <ArrowRight className="h-4 w-4 text-zinc-400" />,
        run: () => scrollTo("overview"),
      },
      {
        id: "nav-skills",
        group: "Sections",
        label: "Jump to Skills Matrix & Bento",
        hint: "#skills",
        icon: <ArrowRight className="h-4 w-4 text-zinc-400" />,
        run: () => scrollTo("skills"),
      },
      {
        id: "nav-projects",
        group: "Sections",
        label: "Jump to Projects Showcase",
        hint: "#projects",
        icon: <ArrowRight className="h-4 w-4 text-zinc-400" />,
        run: () => scrollTo("projects"),
      },
      {
        id: "nav-experience",
        group: "Sections",
        label: "Jump to Timeline & Certifications",
        hint: "#experience",
        icon: <ArrowRight className="h-4 w-4 text-zinc-400" />,
        run: () => scrollTo("experience"),
      },
      {
        id: "nav-contact",
        group: "Sections",
        label: "Jump to Contact",
        hint: "#contact",
        icon: <ArrowRight className="h-4 w-4 text-zinc-400" />,
        run: () => scrollTo("contact"),
      },
    ];

    const projectActions: CommandAction[] = portfolioData.projects.map(
      (project) => ({
        id: `proj-${project.id}`,
        group: "Projects",
        label: project.title,
        hint: project.techStack.slice(0, 3).join(" · "),
        icon: <FolderGit2 className="h-4 w-4 text-indigo-400" />,
        run: () => {
          handleClose();
          onSelectProject(project);
          document
            .getElementById("projects")
            ?.scrollIntoView({ behavior: "smooth" });
        },
      })
    );

    const skillActions: CommandAction[] = ["Python", "Java", "Spring Boot", "Flask", "SQL", "DevOps"].map(
      (skill) => ({
        id: `skill-${skill}`,
        group: "Highlight Skill",
        label: `Highlight projects using ${skill}`,
        hint: "Skill Filter",
        icon: <Sparkles className="h-4 w-4 text-cyan-400" />,
        run: () => {
          onSelectSkill(skill);
          scrollTo("projects");
        },
      })
    );

    return [...base, ...projectActions, ...skillActions];
  }, [handleClose, onCopyEmail, onOpenResume, onSelectProject, onSelectSkill, scrollTo]);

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

  return (
    <AnimatePresence>
      {open && (
        <div
          className="no-print fixed inset-0 z-50 flex items-start justify-center px-4 pt-20 sm:pt-28"
          role="dialog"
          aria-modal="true"
          aria-label="Command Menu"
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
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-white/[0.12] bg-[#121215] shadow-2xl"
          >
            {/* Search input */}
            <div className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-3.5">
              <Search className="h-4 w-4 text-cyan-400" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects, skills, resume, or sections..."
                className="w-full bg-transparent text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none"
              />
              <button
                type="button"
                aria-label="Close command menu"
                onClick={handleClose}
                className="rounded-lg border border-white/[0.08] p-1 text-zinc-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="py-8 text-center font-mono text-xs text-zinc-500">
                  No matching commands found.
                </p>
              ) : (
                <div className="space-y-1">
                  {filtered.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={item.run}
                      className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-white/[0.06]"
                    >
                      <div className="flex items-center gap-3 overflow-hidden">
                        <span className="shrink-0">{item.icon}</span>
                        <div className="truncate">
                          <p className="truncate text-sm font-medium text-zinc-100">
                            {item.label}
                          </p>
                          <p className="font-mono text-[10px] text-zinc-500">
                            {item.group}
                          </p>
                        </div>
                      </div>
                      <span className="shrink-0 rounded-md border border-white/[0.08] bg-black/30 px-2 py-0.5 font-mono text-[10px] text-zinc-400">
                        {item.hint}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
