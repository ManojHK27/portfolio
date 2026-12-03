"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { portfolioData, type ProjectItem } from "@/data/portfolio";
import { PORTFOLIO_THEMES, type ThemeId } from "@/data/themes";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { BentoSkillsSection } from "./BentoSkillsSection";
import { CommandMenuModal } from "./CommandMenuModal";
import { ContactSection } from "./ContactSection";
import { FloatingNavbar } from "./FloatingNavbar";
import { HeroSection } from "./HeroSection";
import { InteractiveCursor } from "./InteractiveCursor";
import { ParticleGridCanvas } from "./ParticleGridCanvas";
import { ProjectsSection } from "./ProjectsSection";
import { ResumeModal } from "./ResumeModal";
import { ScrollProgressBar } from "./ScrollProgressBar";
import { TimelineSection } from "./TimelineSection";

interface ToastState {
  id: number;
  message: string;
  variant: "success" | "error";
}

/**
 * Root interactive client shell coordinating live theme vibes, navigation,
 * skill-to-project highlighting, command palette, resume modal, and toasts.
 */
export function PortfolioApp() {
  const [activeTheme, setActiveTheme] = useState<ThemeId>("resq");
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [toast, setToast] = useState<ToastState | null>(null);

  const activeSkill = hoveredSkill ?? selectedSkill;

  useEffect(() => {
    document.documentElement.dataset.theme = activeTheme;
  }, [activeTheme]);

  const matchingProjectCount = useMemo(() => {
    if (!selectedSkill) return 0;
    const lower = selectedSkill.toLowerCase();
    return portfolioData.projects.filter(
      (project) =>
        project.techStack.some((t) => t.toLowerCase() === lower) ||
        project.relatedSkills.some((s) => s.toLowerCase() === lower)
    ).length;
  }, [selectedSkill]);

  const showToast = useCallback(
    (message: string, variant: "success" | "error" = "success") => {
      const id = Date.now();
      setToast({ id, message, variant });
      setTimeout(() => {
        setToast((current) => (current?.id === id ? null : current));
      }, 3200);
    },
    []
  );

  const handleChangeTheme = useCallback(
    (themeId: ThemeId) => {
      setActiveTheme(themeId);
      const found = PORTFOLIO_THEMES.find((t) => t.id === themeId);
      if (found) {
        showToast(`Theme switched to ${found.name}`);
      }
    },
    [showToast]
  );

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.personal.email);
      showToast(`Copied ${portfolioData.personal.email} to clipboard`);
    } catch {
      showToast(`Email: ${portfolioData.personal.email}`);
    }
  }, [showToast]);

  // Global Ctrl+K / Cmd+K shortcut for Command Menu
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="relative min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <ScrollProgressBar />
      <InteractiveCursor />
      <ParticleGridCanvas />

      {/* Main Portfolio Content (hidden during window.print() via .no-print) */}
      <div className="no-print bg-engineering-grid relative z-10 min-h-screen">
        <FloatingNavbar
          activeTheme={activeTheme}
          onChangeTheme={handleChangeTheme}
          onOpenCommandMenu={() => setCommandOpen(true)}
          onOpenResume={() => setResumeOpen(true)}
        />

        <main>
          <HeroSection
            onOpenResume={() => setResumeOpen(true)}
            onSelectProject={(project) => setActiveProject(project)}
            onSelectSkill={(skill) => setSelectedSkill(skill)}
          />

          <BentoSkillsSection
            selectedSkill={selectedSkill}
            hoveredSkill={hoveredSkill}
            onSelectSkill={setSelectedSkill}
            onHoverSkill={setHoveredSkill}
            matchingProjectCount={matchingProjectCount}
          />

          <ProjectsSection
            activeSkill={activeSkill}
            selectedSkill={selectedSkill}
            onClearSkill={() => setSelectedSkill(null)}
            activeProject={activeProject}
            onSelectProject={setActiveProject}
          />

          <TimelineSection />

          <ContactSection onShowToast={showToast} />
        </main>

        {/* Resq-style Ultra-Minimal Single-Row Footer */}
        <footer className="border-t border-[var(--border-glass)] bg-[var(--bg-canvas)] py-8">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-[var(--text-muted)] sm:flex-row sm:px-6">
            <div className="flex flex-wrap items-center justify-center gap-6">
              <a href="#overview" className="transition-colors hover:text-[var(--text-primary)]">
                Overview
              </a>
              <a href="#skills" className="transition-colors hover:text-[var(--text-primary)]">
                Platform
              </a>
              <a href="#projects" className="transition-colors hover:text-[var(--text-primary)]">
                Systems
              </a>
              <a href="#experience" className="transition-colors hover:text-[var(--text-primary)]">
                Credentials
              </a>
            </div>

            <div className="flex items-center gap-2 text-[11px] text-[var(--text-subtle)]">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span>{portfolioData.personal.displayName} · {portfolioData.personal.location}</span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-5">
              <button
                type="button"
                onClick={() => setResumeOpen(true)}
                className="transition-colors hover:text-[var(--text-primary)]"
              >
                Resume PDF
              </button>
              <a
                href={portfolioData.personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--text-primary)]"
              >
                <GithubIcon className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
              <a
                href={portfolioData.personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--text-primary)]"
              >
                <LinkedinIcon className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
              </a>
              <a href="#contact" className="transition-colors hover:text-[var(--text-primary)]">
                Contact
              </a>
            </div>
          </div>
        </footer>
      </div>

      {/* Modals & Drawers */}
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />

      <CommandMenuModal
        open={commandOpen}
        activeTheme={activeTheme}
        onChangeTheme={handleChangeTheme}
        onClose={() => setCommandOpen(false)}
        onOpenResume={() => setResumeOpen(true)}
        onSelectProject={(project) => setActiveProject(project)}
        onSelectSkill={(skill) => setSelectedSkill(skill)}
        onCopyEmail={handleCopyEmail}
      />

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            className="no-print fixed right-4 bottom-5 z-50"
          >
            <div
              className={[
                "flex items-center gap-2.5 rounded-xl border px-4 py-3 text-xs font-medium shadow-2xl backdrop-blur-xl",
                toast.variant === "error"
                  ? "border-rose-400/45 bg-rose-950/90 text-rose-100"
                  : "border-[rgba(var(--accent-tertiary-rgb),0.4)] bg-[var(--bg-surface)]/95 text-[var(--text-primary)]",
              ].join(" ")}
            >
              {toast.variant === "error" ? (
                <AlertCircle className="h-4 w-4 text-rose-400" />
              ) : (
                <CheckCircle2 className="h-4 w-4 text-[var(--accent-tertiary)]" />
              )}
              <span>{toast.message}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
