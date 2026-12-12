"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Printer, X } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

/**
 * Clean single-page resume document rendered both inside the interactive modal
 * and as the dedicated `@media print` sheet.
 */
function ResumeDocumentSheet() {
  const {
    personal,
    education,
    certifications,
    workshops,
    skillGroups,
    projects,
  } = portfolioData;

  return (
    <div className="bg-white p-6 text-slate-900 sm:p-9">
      {/* Header */}
      <div className="border-b-2 border-slate-900 pb-3 text-center">
        <h2 className="text-2xl font-bold tracking-tight text-slate-950">
          {personal.name}
        </h2>
        <p className="mt-0.5 text-sm font-semibold text-slate-700">
          {personal.role}
        </p>
        <p className="text-xs text-slate-600">{personal.location}</p>
        <div className="mt-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs">
          <a
            href={`mailto:${personal.email}`}
            className="font-medium text-blue-700 underline decoration-blue-600/60 underline-offset-2 hover:text-blue-800"
          >
            {personal.email}
          </a>
          <span className="text-slate-400">|</span>
          <span className="text-slate-700">{personal.phone}</span>
          <span className="text-slate-400">|</span>
          <a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-blue-700 underline decoration-blue-600/60 underline-offset-2 hover:text-blue-800"
          >
            {personal.githubHandle}
          </a>
          <span className="text-slate-400">|</span>
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-blue-700 underline decoration-blue-600/60 underline-offset-2 hover:text-blue-800"
          >
            {personal.linkedinHandle}
          </a>
        </div>
      </div>

      {/* Professional Summary */}
      <section className="mt-4">
        <h3 className="border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider text-slate-900">
          Professional Summary
        </h3>
        <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
          {personal.summary}
        </p>
      </section>

      {/* Education */}
      <section className="mt-4">
        <h3 className="border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider text-slate-900">
          Education
        </h3>
        <div className="mt-2 space-y-2">
          {education.map((edu) => (
            <div
              key={edu.id}
              className="flex flex-wrap items-baseline justify-between gap-2 text-xs"
            >
              <div>
                <p className="font-semibold text-slate-900">{edu.degree}</p>
                <p className="text-slate-600">
                  {edu.institution}
                  {edu.id === "edu-be" ? ` – ${edu.scoreOrDetail}` : ""}
                </p>
              </div>
              <span className="font-semibold text-slate-800">
                {edu.id === "edu-be" ? edu.periodOrStatus : edu.scoreOrDetail}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Technical Skills */}
      <section className="mt-4">
        <h3 className="border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider text-slate-900">
          Technical Skills
        </h3>
        <ul className="mt-1.5 space-y-1 text-xs text-slate-700">
          {skillGroups.map((group) => (
            <li key={group.id}>
              <strong className="text-slate-900">{group.title}:</strong>{" "}
              {group.items.map((i) => i.name).join(", ")}
            </li>
          ))}
          <li>
            <strong className="text-slate-900">Languages Spoken:</strong>{" "}
            {personal.spokenLanguages.join(", ")}
          </li>
        </ul>
      </section>

      {/* Projects */}
      <section className="mt-4">
        <h3 className="border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider text-slate-900">
          Projects
        </h3>
        <div className="mt-2 space-y-2.5">
          {projects.map((project) => (
            <div key={project.id} className="text-xs">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-bold text-slate-900">{project.title}</p>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="italic text-slate-600">
                    {project.projectType} | {project.techStack.join(", ")}
                  </span>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-blue-700 underline decoration-blue-600/60 underline-offset-2"
                  >
                    GitHub
                  </a>
                  {project.liveUrl && (
                    <>
                      <span className="text-slate-400">·</span>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-blue-700 underline decoration-blue-600/60 underline-offset-2"
                      >
                        Live Demo
                      </a>
                    </>
                  )}
                </div>
              </div>
              <ul className="mt-1 list-disc space-y-0.5 pl-4 text-slate-700">
                {project.highlights.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Certifications */}
      <section className="mt-4">
        <h3 className="border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider text-slate-900">
          Certifications
        </h3>
        <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs text-slate-700">
          {certifications.map((cert) => {
            const linkHref = cert.verifyUrl ?? cert.certificateImage;
            return (
              <li key={cert.id}>
                <strong className="text-slate-900">{cert.issuer}</strong> –{" "}
                {cert.title}
                {cert.date ? ` (${cert.date})` : ""}
                {cert.details ? ` · ${cert.details}` : ""}
                {linkHref && (
                  <>
                    {" "}
                    <a
                      href={linkHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-blue-700 underline decoration-blue-600/60 underline-offset-2"
                    >
                      [View]
                    </a>
                  </>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      {/* Workshops & Participation */}
      <section className="mt-4">
        <h3 className="border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider text-slate-900">
          Workshops &amp; Participation
        </h3>
        <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs text-slate-700">
          {workshops.map((ws) => (
            <li key={ws.id}>
              <strong className="text-slate-900">{ws.title}</strong> –{" "}
              {ws.organizer} ({ws.date}): {ws.description}
              {ws.certificateImage && (
                <>
                  {" "}
                  <a
                    href={ws.certificateImage}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-blue-700 underline decoration-blue-600/60 underline-offset-2"
                  >
                    [View]
                  </a>
                </>
              )}
            </li>
          ))}
        </ul>
      </section>

      {/* Interests & Goals */}
      <section className="mt-4">
        <h3 className="border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider text-slate-900">
          Interests &amp; Goals
        </h3>
        <p className="mt-1.5 text-xs text-slate-700">
          <strong className="text-slate-900">Interests:</strong>{" "}
          {personal.interests.join(", ")}
        </p>
        <p className="mt-1 text-xs text-slate-700">
          <strong className="text-slate-900">Career Goals:</strong>{" "}
          {personal.careerGoals}
        </p>
      </section>
    </div>
  );
}

/**
 * Interactive Resume Modal + dedicated `@media print` sheet for clean PDF export.
 */
export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <>
      {/* Hidden outside print; displayed cleanly as the sole print document on window.print() */}
      <div className="print-only-resume hidden">
        <ResumeDocumentSheet />
      </div>

      <AnimatePresence>
        {open && (
          <div
            className="no-print fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label="Interactive Resume Preview"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22 }}
              className="relative z-10 flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[var(--border-glass-hover)] bg-[var(--bg-surface)] shadow-2xl"
            >
              {/* Modal Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-glass)] bg-[var(--bg-surface)] px-4 py-3 sm:px-6">
                <div>
                  <p className="text-sm font-semibold text-[var(--text-primary)]">
                    Structured Resume Preview
                  </p>
                  <p className="font-mono text-[11px] text-[var(--text-muted)]">
                    Single-page white-paper layout · Ready for Print / Save as PDF
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrint}
                    className="btn-nexus-primary inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-transform hover:-translate-y-0.5"
                  >
                    <Printer className="h-3.5 w-3.5" />
                    <span>Print / Save as PDF</span>
                  </button>
                  <button
                    type="button"
                    aria-label="Close resume modal"
                    onClick={onClose}
                    className="flex h-8 w-8 items-center justify-center rounded-xl border border-[var(--border-glass)] bg-white/[0.04] text-[var(--text-secondary)] hover:bg-white/[0.1] hover:text-[var(--text-primary)]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Scrollable White Paper Sheet Preview */}
              <div className="overflow-y-auto bg-zinc-900/80 p-3 sm:p-6">
                <div className="mx-auto max-w-3xl overflow-hidden rounded-lg shadow-2xl ring-1 ring-black/20">
                  <ResumeDocumentSheet />
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
