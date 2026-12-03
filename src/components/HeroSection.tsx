"use client";

import React, { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  Cloud,
  Code2,
  Cpu,
  FileText,
  GraduationCap,
  MapPin,
  Terminal,
} from "lucide-react";
import { portfolioData, type ProjectItem } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { DeveloperTerminal } from "./DeveloperTerminal";
import { MagneticWrap } from "./MagneticButton";
import { MotionReveal } from "./MotionReveal";

const CYCLING_ROLES = [
  "Full-Stack Engineer",
  "AI & RAG Developer",
  "DevOps & Systems Builder",
] as const;

const S_CURVE_DOMAINS = [
  {
    id: "dom-lang",
    title: "Languages",
    detail: "Python · Java · SQL · C",
    skill: "Python",
    align: "left" as const,
  },
  {
    id: "dom-web",
    title: "Backend & APIs",
    detail: "Spring Boot · Flask · Servlets",
    skill: "Spring Boot",
    align: "right" as const,
  },
  {
    id: "dom-devops",
    title: "DevOps & Cloud",
    detail: "Git & GitHub · Automation · AWS",
    skill: "DevOps",
    align: "left" as const,
  },
  {
    id: "dom-dsa",
    title: "Problem Solving",
    detail: "LeetCode DSA · H2 & MySQL",
    skill: "SQL",
    align: "right" as const,
  },
];

interface HeroSectionProps {
  onOpenResume: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onSelectSkill: (skill: string) => void;
}

/**
 * Cerbo-inspired centered Hero composition, dotted perspective grids,
 * serpentine red-orange S-curve domains, and oversized mixed-media statement banner.
 */
export function HeroSection({
  onOpenResume,
  onSelectProject,
  onSelectSkill,
}: HeroSectionProps) {
  const { personal, education } = portfolioData;
  const primaryEdu = education[0];

  const { scrollY } = useScroll();
  const stageParallaxY = useTransform(scrollY, [0, 750], [0, -24]);
  const gridParallaxY = useTransform(scrollY, [0, 750], [0, 40]);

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
      className="relative scroll-mt-24 overflow-hidden pt-28 pb-12 sm:pt-36 sm:pb-16"
    >
      {/* Subtle Ambient Orbs (Cerbo Red-Orange + Cyan) */}
      <motion.div
        aria-hidden="true"
        style={{
          y: gridParallaxY,
          background:
            "radial-gradient(circle at 50% 45%, rgba(var(--accent-primary-rgb), 0.16), rgba(var(--accent-secondary-rgb), 0.08) 45%, transparent 72%)",
        }}
        className="animate-aurora pointer-events-none absolute -top-24 left-1/2 h-[440px] w-[780px] rounded-full blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        {/* 1. CENTERED CERBO HERO */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto flex max-w-3xl flex-col items-center text-center"
        >
          {/* Status + Typewriter Pill */}
          <div className="mb-6 flex flex-wrap items-center justify-center gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-glass)] bg-[var(--bg-surface)] px-3.5 py-1.5 font-mono text-[11px] text-[var(--text-secondary)]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-tertiary)] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-tertiary)]" />
              </span>
              <span>{personal.availability}</span>
            </span>

            <span className="inline-flex min-w-[215px] items-center justify-center gap-1.5 rounded-full border border-[rgba(var(--accent-primary-rgb),0.45)] bg-[var(--bg-surface)] px-3.5 py-1.5 font-mono text-[11px] text-[var(--text-primary)]">
              <span className="text-[var(--accent-primary)]">&gt;</span>
              <span>{typedRole}</span>
              <span
                aria-hidden="true"
                className="inline-block h-3.5 w-[2px] animate-pulse bg-[var(--accent-primary)]"
              />
            </span>
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-6xl lg:text-[4.25rem] lg:leading-[1.06]">
            {personal.displayName}
            <span className="mt-1 block text-2xl font-semibold text-[var(--text-muted)] sm:text-3xl lg:text-4xl">
              {personal.role}
            </span>
          </h1>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-mono text-xs text-[var(--text-muted)]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
              {personal.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <GraduationCap className="h-3.5 w-3.5 text-[var(--accent-tertiary)]" />
              {primaryEdu.institution}
            </span>
          </div>

          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
            {personal.summary}
          </p>

          {/* Centered Cerbo Pill CTAs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <MagneticWrap>
              <button
                type="button"
                onClick={scrollToProjects}
                className="btn-cerbo-primary inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold"
              >
                <span>Explore Projects</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </MagneticWrap>

            <MagneticWrap strength={0.18}>
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-glass-hover)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-secondary)] hover:text-[var(--text-primary)]"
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
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-glass)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)]"
              >
                <GithubIcon className="h-4 w-4 text-[var(--accent-primary)]" />
                <span>GitHub</span>
              </a>
            </MagneticWrap>

            <MagneticWrap strength={0.2}>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-glass)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-tertiary)] hover:text-[var(--text-primary)]"
              >
                <LinkedinIcon className="h-4 w-4 text-[var(--accent-tertiary)]" />
                <span>LinkedIn</span>
              </a>
            </MagneticWrap>
          </div>
        </motion.div>

        {/* Centered Hero Preview Stage flanked by Cerbo Red-Orange Dotted Grids */}
        <motion.div
          style={{ y: stageParallaxY }}
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-12 max-w-4xl"
        >
          {/* Left & Right Flanking Dotted Perspective Grids */}
          <div
            aria-hidden="true"
            className="bg-cerbo-dots pointer-events-none absolute -top-6 -left-8 hidden h-56 w-56 -skew-y-6 rounded-2xl opacity-75 md:block"
            style={{
              maskImage:
                "radial-gradient(circle at center, black 35%, transparent 75%)",
              WebkitMaskImage:
                "radial-gradient(circle at center, black 35%, transparent 75%)",
            }}
          />
          <div
            aria-hidden="true"
            className="bg-cerbo-dots pointer-events-none absolute -right-8 -bottom-6 hidden h-56 w-56 skew-y-6 rounded-2xl opacity-75 md:block"
            style={{
              maskImage:
                "radial-gradient(circle at center, black 35%, transparent 75%)",
              WebkitMaskImage:
                "radial-gradient(circle at center, black 35%, transparent 75%)",
            }}
          />

          {/* Glowing Cyan & Red-Orange Prism Halo */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-6 left-1/2 h-24 w-3/4 -translate-x-1/2 rounded-full blur-2xl"
            style={{
              background:
                "linear-gradient(90deg, rgba(var(--accent-tertiary-rgb), 0.25), rgba(var(--accent-primary-rgb), 0.28), rgba(var(--accent-secondary-rgb), 0.22))",
            }}
          />

          <div className="relative z-10">
            <DeveloperTerminal
              onOpenResume={onOpenResume}
              onSelectProject={onSelectProject}
              onSelectSkill={onSelectSkill}
            />
          </div>
        </motion.div>

        {/* 2. CERBO SERPENTINE S-CURVE FOUR KEY DOMAINS */}
        <MotionReveal className="mt-24 sm:mt-32">
          <div className="mb-10 max-w-lg">
            <h2 className="text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Engineering across four key domains
            </h2>
            <p className="mt-2 font-mono text-xs text-[var(--text-muted)]">
              Click any milestone node along the path to filter related projects
            </p>
          </div>

          <div className="relative">
            {/* Desktop Serpentine SVG S-Curve */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1000 320"
              fill="none"
              className="pointer-events-none hidden w-full md:block"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient
                  id="cerbo-scurve"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="var(--accent-primary)" />
                  <stop offset="55%" stopColor="var(--accent-primary)" />
                  <stop offset="100%" stopColor="var(--accent-tertiary)" />
                </linearGradient>
              </defs>
              <path
                d="M 110 46 H 790 C 905 46, 905 156, 790 156 H 210 C 95 156, 95 270, 210 270 H 890"
                stroke="url(#cerbo-scurve)"
                strokeWidth="3.5"
                strokeLinecap="round"
                opacity="0.9"
              />
            </svg>

            {/* 4 Interactive Domain Nodes (Responsive grid on mobile, positioned along the curve on md+) */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-4 md:gap-6 md:-mt-10">
              {S_CURVE_DOMAINS.map((domain, idx) => (
                <button
                  key={domain.id}
                  type="button"
                  onClick={() => {
                    onSelectSkill(domain.skill);
                    document
                      .getElementById("projects")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="group relative flex flex-col items-start rounded-2xl border border-[var(--border-glass)] bg-[var(--bg-surface)] p-5 text-left transition-all hover:-translate-y-1 hover:border-[var(--accent-primary)]"
                >
                  {/* Glowing White-Cored Node Ring */}
                  <div className="mb-4 flex w-full items-center justify-between">
                    <span className="relative flex h-6 w-6 items-center justify-center rounded-full border-2 border-[var(--accent-primary)] bg-[var(--bg-canvas)] shadow-[0_0_16px_rgba(var(--accent-primary-rgb),0.75)]">
                      <span className="h-2 w-2 rounded-full bg-white" />
                    </span>
                    <span className="font-mono text-[11px] text-[var(--text-subtle)] group-hover:text-[var(--accent-primary)]">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="text-base font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)]">
                    {domain.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[var(--text-muted)]">
                    {domain.detail}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </MotionReveal>

        {/* 3. CERBO OVERSIZED MIXED-MEDIA STATEMENT BANNER */}
        <MotionReveal className="mt-24 sm:mt-32">
          <div className="rounded-3xl border border-[var(--border-glass)] bg-[var(--bg-surface)]/70 px-6 py-10 sm:px-10 sm:py-14">
            <p className="text-2xl font-semibold leading-[1.35] tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-[2.75rem]">
              Building end-to-end{" "}
              <span className="mx-1 inline-flex items-center gap-1.5 align-middle">
                <span className="inline-flex h-9 w-9 -rotate-6 items-center justify-center rounded-xl border border-[var(--border-glass-hover)] bg-[var(--bg-surface-elevated)] text-[var(--accent-tertiary)] shadow-lg">
                  <Code2 className="h-4 w-4" />
                </span>
                <span className="inline-flex h-9 w-9 rotate-3 items-center justify-center rounded-xl border border-[var(--border-glass-hover)] bg-[var(--bg-surface-elevated)] text-[var(--accent-secondary)] shadow-lg">
                  <Cpu className="h-4 w-4" />
                </span>
                <span className="inline-flex h-9 w-9 -rotate-3 items-center justify-center rounded-xl border border-[var(--border-glass-hover)] bg-[var(--bg-surface-elevated)] text-[var(--accent-primary)] shadow-lg">
                  <Cloud className="h-4 w-4" />
                </span>
              </span>{" "}
              Python, Java &amp; SQL applications with{" "}
              <span className="mx-1.5 inline-flex -rotate-3 items-center gap-1 rounded-xl bg-[var(--accent-primary)] px-3 py-0.5 align-middle font-mono text-base font-bold text-white shadow-[0_6px_20px_-4px_rgba(var(--accent-primary-rgb),0.75)] sm:text-xl">
                <Terminal className="h-4 w-4" />
                hands-on
              </span>{" "}
              AI, Cloud &amp; DevOps skills.
            </p>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
