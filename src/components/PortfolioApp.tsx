"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { portfolioData, type ProjectItem } from "@/data/portfolio";
import { BentoSkillsSection } from "./BentoSkillsSection";
import { CommandMenuModal } from "./CommandMenuModal";
import { ContactSection } from "./ContactSection";
import { FloatingNavbar } from "./FloatingNavbar";
import { HeroSection } from "./HeroSection";
import { ProjectsSection } from "./ProjectsSection";
import { ResumeModal } from "./ResumeModal";
import { TimelineSection } from "./TimelineSection";

interface ToastState {
  id: number;
  message: string;
  variant: "success" | "error";
}

/**
 * Root interactive client shell coordinating navigation, skill-to-project highlighting,
 * command palette, resume modal, and toast feedback.
 */
export function PortfolioApp() {
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [toast, setToast] = useState<ToastState | null>(null);

  const activeSkill = hoveredSkill ?? selectedSkill;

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
    <div className="relative min-h-screen bg-[#09090B] text-zinc-100">
      {/* Main Portfolio Content (hidden during window.print() via .no-print) */}
      <div className="no-print bg-engineering-grid relative min-h-screen">
        <FloatingNavbar
          onOpenCommandMenu={() => setCommandOpen(true)}
          onOpenResume={() => setResumeOpen(true)}
        />

        <main>
          <HeroSection onOpenResume={() => setResumeOpen(true)} />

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

        <footer className="border-t border-white/[0.08] py-8">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-center sm:flex-row sm:px-6 sm:text-left">
            <p className="font-mono text-xs text-zinc-400">
              {portfolioData.personal.displayName} ·{" "}
              {portfolioData.personal.role}
            </p>
            <div className="flex items-center gap-4 font-mono text-xs text-zinc-500">
              <span>{portfolioData.personal.location}</span>
              <button
                type="button"
                onClick={() => setResumeOpen(true)}
                className="text-cyan-400 hover:underline"
              >
                Print / Save Resume PDF
              </button>
            </div>
          </div>
        </footer>
      </div>

      {/* Modals & Drawers */}
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />

      <CommandMenuModal
        open={commandOpen}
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
                  ? "border-rose-400/40 bg-rose-950/90 text-rose-100"
                  : "border-cyan-400/35 bg-[#121215]/95 text-zinc-100",
              ].join(" ")}
            >
              {toast.variant === "error" ? (
                <AlertCircle className="h-4 w-4 text-rose-400" />
              ) : (
                <CheckCircle2 className="h-4 w-4 text-cyan-400" />
              )}
              <span>{toast.message}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
