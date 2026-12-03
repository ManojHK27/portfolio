"use client";

import React, { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  Award,
  Code2,
  FileText,
  GraduationCap,
  MapPin,
} from "lucide-react";
import { portfolioData, type ProjectItem } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { DeveloperTerminal } from "./DeveloperTerminal";
import { MagneticWrap } from "./MagneticButton";
import { SpotlightCard } from "./SpotlightCard";

const CYCLING_ROLES = [
  "Full-Stack Engineer",
  "AI & RAG Developer",
  "DevOps & Systems Builder",
] as const;

interface HeroSectionProps {
  onOpenResume: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onSelectSkill: (skill: string) => void;
}

/**
 * Above-the-fold hero section featuring animated Coral-Amber & Biolume Mint aurora mesh,
 * typewriter role cycler, magnetic CTAs, and an interactive developer terminal widget.
 */
export function HeroSection({
  onOpenResume,
  onSelectProject,
  onSelectSkill,
}: HeroSectionProps) {
  const { personal, education } = portfolioData;
  const primaryEdu = education[0];

  // Use global viewport scrollY so Framer Motion never depends on a target ref during SSR/hydration
  const { scrollY } = useScroll();
  const leftParallaxY = useTransform(scrollY, [0, 720], [0, 34]);
  const terminalParallaxY = useTransform(scrollY, [0, 720], [0, -28]);
  const auroraParallaxY = useTransform(scrollY, [0, 720], [0, 64]);

  const [roleIndex, setRoleIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = CYCLING_ROLES[roleIndex];

    const delay = isDeleting
      ? 35
      : charCount === currentRole.length
        ? 1700
        : 62;

    const timer = window.setTimeout(() => {
      if (!isDeleting && charCount < currentRole.length) {
        setCharCount((c) => c + 1);
      } else if (!isDeleting && charCount === currentRole.length) {
        setIsDeleting(true);
      } else if (isDeleting && charCount > 0) {
        setCharCount((c) => c - 1);
      } else {
        setIsDeleting(false);
        setRoleIndex((idx) => (idx + 1) % CYCLING_ROLES.length);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [charCount, isDeleting, roleIndex]);

  const typedRole = CYCLING_ROLES[roleIndex].slice(0, charCount);

  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="overview"
      className="relative scroll-mt-24 overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24"
    >
      {/* Animated Ambient Aurora Mesh: Coral-Amber & Bioluminescent Emerald-Mint */}
      <motion.div
        aria-hidden="true"
        style={{
          y: auroraParallaxY,
          background:
            "radial-gradient(circle at 35% 45%, rgba(var(--accent-primary-rgb), 0.22), rgba(var(--accent-secondary-rgb), 0.14) 45%, transparent 75%)",
        }}
        className="animate-aurora pointer-events-none absolute -top-28 left-1/2 h-[480px] w-[820px] rounded-full blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        style={{
          y: auroraParallaxY,
          background:
            "radial-gradient(circle at 50% 50%, rgba(var(--accent-tertiary-rgb), 0.18), rgba(var(--accent-primary-rgb), 0.08) 55%, transparent 80%)",
        }}
        className="animate-aurora-secondary pointer-events-none absolute top-20 right-[-8%] h-[360px] w-[460px] rounded-full blur-3xl"
      />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8">
        {/* Left Column */}
        <motion.div
          style={{ y: leftParallaxY }}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          {/* Live Status (Biolume Mint) + Typewriter Role Cycler (Coral-Amber) */}
          <div className="mb-5 flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-full border border-[rgba(var(--accent-tertiary-rgb),0.32)] bg-[rgba(var(--accent-tertiary-rgb),0.1)] px-3 py-1 font-mono text-[11px] text-[var(--accent-tertiary)]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-tertiary)] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-tertiary)]" />
              </span>
              <span className="whitespace-pre-line leading-relaxed">{personal.availability}</span>
            </span>

            <span className="inline-flex min-w-[215px] items-center gap-1.5 rounded-full border border-[rgba(var(--accent-primary-rgb),0.36)] bg-[var(--bg-surface)]/95 px-3 py-1 font-mono text-[11px] text-[var(--text-primary)] shadow-[0_0_22px_-8px_rgba(var(--accent-primary-rgb),0.65)]">
              <span className="text-[var(--accent-primary)]">&gt;</span>
              <span>{typedRole}</span>
              <span
                aria-hidden="true"
                className="inline-block h-3.5 w-[2px] animate-pulse bg-[var(--accent-secondary)]"
              />
            </span>
          </div>

          <h1 className="brand-gradient-text text-4xl font-extrabold tracking-tight sm:text-6xl lg:text-[4rem] lg:leading-[1.05]">
            {personal.displayName}
          </h1>
          <p className="mt-3 text-xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-2xl">
            {personal.role}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-[var(--text-muted)]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
              {personal.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <GraduationCap className="h-3.5 w-3.5 text-[var(--accent-secondary)]" />
              {primaryEdu.institution}
            </span>
          </div>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-muted)] sm:text-[17px]">
            {personal.summary}
          </p>

          {/* Magnetic Primary Action Buttons */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <MagneticWrap>
              <button
                type="button"
                onClick={scrollToProjects}
                className="animate-brand-gradient inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold text-[#0A090D] shadow-[0_0_28px_-4px_rgba(var(--accent-primary-rgb),0.55)] transition-shadow hover:shadow-[0_0_38px_-2px_rgba(var(--accent-primary-rgb),0.8)]"
              >
                <span>Explore Projects</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </MagneticWrap>

            <MagneticWrap strength={0.18}>
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-glass-hover)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[rgba(var(--accent-tertiary-rgb),0.55)] hover:bg-[rgba(var(--accent-tertiary-rgb),0.1)]"
              >
                <FileText className="h-4 w-4 text-[var(--accent-tertiary)]" />
                <span>Interactive Resume</span>
              </button>
            </MagneticWrap>

            <MagneticWrap strength={0.2}>
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-glass)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:border-[rgba(var(--accent-primary-rgb),0.45)] hover:text-[var(--text-primary)]"
              >
                <GithubIcon className="h-4 w-4 text-[var(--accent-secondary)]" />
                <span>GitHub</span>
              </a>
            </MagneticWrap>

            <MagneticWrap strength={0.2}>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-glass)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:border-[rgba(var(--accent-tertiary-rgb),0.45)] hover:text-[var(--text-primary)]"
              >
                <LinkedinIcon className="h-4 w-4 text-[var(--accent-tertiary)]" />
                <span>LinkedIn</span>
              </a>
            </MagneticWrap>
          </div>

          {/* Cerbo-Inspired Quick Highlights Bento Strip */}
          <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <a href="#projects" className="block">
              <SpotlightCard
                className="p-3.5"
                tiltMaxDeg={4}
                data-cursor="pointer"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                    Projects
                  </span>
                  <Code2 className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                </div>
                <p className="mt-1.5 font-mono text-xl font-bold text-[var(--text-primary)]">
                  {portfolioData.projects.length}
                </p>
                <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                  Full-Stack, AI &amp; Automation
                </p>
              </SpotlightCard>
            </a>

            <a href="#experience" className="block">
              <SpotlightCard
                className="p-3.5"
                tiltMaxDeg={4}
                data-cursor="pointer"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                    Certificates
                  </span>
                  <Award className="h-3.5 w-3.5 text-[var(--accent-secondary)]" />
                </div>
                <p className="mt-1.5 font-mono text-xl font-bold text-[var(--text-primary)]">
                  {portfolioData.certifications.length}
                </p>
                <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                  IBM, Microsoft, DevOps &amp; BIT
                </p>
              </SpotlightCard>
            </a>

            <a href="#skills" className="block">
              <SpotlightCard
                className="p-3.5"
                tiltMaxDeg={4}
                data-cursor="pointer"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                    B.E. ISE
                  </span>
                  <GraduationCap className="h-3.5 w-3.5 text-[var(--accent-tertiary)]" />
                </div>
                <p className="mt-1.5 font-mono text-xl font-bold text-[var(--text-primary)]">
                  2028
                </p>
                <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                  {primaryEdu.scoreOrDetail}
                </p>
              </SpotlightCard>
            </a>
          </div>
        </motion.div>

        {/* Right Column: Interactive Mini-Terminal Widget */}
        <motion.div
          style={{ y: terminalParallaxY }}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <DeveloperTerminal
            onOpenResume={onOpenResume}
            onSelectProject={onSelectProject}
            onSelectSkill={onSelectSkill}
          />
        </motion.div>
      </div>
    </section>
  );
}
