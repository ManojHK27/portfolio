"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  FileText,
  MapPin,
  Sparkles,
  Terminal,
  X,
} from "lucide-react";
import { portfolioData, type ProjectItem } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { DeveloperTerminal } from "./DeveloperTerminal";
import { MagneticWrap } from "./MagneticButton";
import { MotionReveal } from "./MotionReveal";
import { NexusSphereCanvas } from "./NexusSphereCanvas";

interface HeroSectionProps {
  onOpenResume: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onSelectSkill: (skill: string | null) => void;
}

const ANIMATED_ROLES = [
  "Full-Stack Software Engineer",
  "AI & Generative Systems Builder",
  "Cloud & DevOps Practitioner",
] as const;

/**
 * NEXUS Asymmetric Two-Column Hero:
 * Left: Animated greeting, bold Space Grotesk display typography, role switcher, dual CTAs, magnetic socials, availability.
 * Right: Interactive 3D digital Fibonacci sphere canvas + toggleable developer terminal drawer.
 */
export function HeroSection({
  onOpenResume,
  onSelectProject,
  onSelectSkill,
}: HeroSectionProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [terminalOpen, setTerminalOpen] = useState(false);

  const { scrollY } = useScroll();
  const sphereParallax = useTransform(scrollY, [0, 600], [0, 36]);

  const { personal } = portfolioData;

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ANIMATED_ROLES.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      id="overview"
      className="relative scroll-mt-24 overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24"
    >
      {/* Subtle Ambient Cyan & Violet Auroras */}
      <div
        aria-hidden="true"
        className="animate-aurora pointer-events-none absolute -top-24 left-1/3 h-[420px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(var(--accent-primary-rgb),0.14),rgba(var(--accent-secondary-rgb),0.08)_45%,transparent_72%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="animate-aurora-secondary pointer-events-none absolute right-0 bottom-0 h-[360px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(var(--accent-secondary-rgb),0.14),transparent_70%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* LEFT COLUMN: Editorial Introduction, Role Animation, CTAs & Magnetic Socials */}
          <div className="lg:col-span-6">
            <MotionReveal delay={0.04}>
              <div className="inline-flex items-center gap-2 rounded-full border border-[rgba(var(--accent-primary-rgb),0.28)] bg-[rgba(var(--accent-primary-rgb),0.08)] px-3.5 py-1.5 font-mono text-[11px] tracking-wider uppercase text-[var(--accent-tertiary)]">
                <Sparkles className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                <span>B.E. ISE // Software, AI &amp; DevOps</span>
              </div>
            </MotionReveal>

            <MotionReveal delay={0.1}>
              <h1 className="font-display mt-6 text-5xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-6xl lg:text-7xl">
                {personal.displayName}
              </h1>
            </MotionReveal>

            {/* Animated Role Switcher */}
            <MotionReveal delay={0.15}>
              <div className="mt-4 flex h-8 items-center overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={ANIMATED_ROLES[roleIndex]}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="brand-gradient-text font-display text-lg font-semibold sm:text-2xl"
                  >
                    {ANIMATED_ROLES[roleIndex]}
                  </motion.p>
                </AnimatePresence>
              </div>
            </MotionReveal>

            <MotionReveal delay={0.2}>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
                {personal.tagline}
              </p>
            </MotionReveal>

            {/* Two Primary CTA Buttons */}
            <MotionReveal delay={0.25}>
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <MagneticWrap strength={0.22}>
                  <a
                    href="#projects"
                    className="btn-nexus-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
                  >
                    <span>Explore Projects</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </MagneticWrap>

                <MagneticWrap strength={0.2}>
                  <button
                    type="button"
                    onClick={onOpenResume}
                    className="btn-nexus-glass inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium"
                  >
                    <FileText className="h-4 w-4 text-[var(--accent-primary)]" />
                    <span>Resume PDF</span>
                  </button>
                </MagneticWrap>

                <button
                  type="button"
                  onClick={() => setTerminalOpen((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-glass)] bg-white/[0.03] px-4 py-3 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:border-[rgba(var(--accent-primary-rgb),0.45)] hover:text-[var(--accent-primary)]"
                >
                  <Terminal className="h-3.5 w-3.5" />
                  <span>{terminalOpen ? "Show 3D Sphere" : "CLI Mode"}</span>
                </button>
              </div>
            </MotionReveal>

            {/* Availability + Magnetic Social Icons */}
            <MotionReveal delay={0.3}>
              <div className="mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-glass)] pt-6">
                <div className="flex flex-col gap-1">
                  <div className="inline-flex items-center gap-2 text-xs font-medium text-[var(--text-primary)]">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                    </span>
                    <span>{personal.availability}</span>
                  </div>
                  <p className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--text-muted)]">
                    <MapPin className="h-3 w-3 text-[var(--accent-primary)]" />
                    <span>{personal.location}</span>
                  </p>
                </div>

                <div className="flex items-center gap-2.5">
                  <MagneticWrap strength={0.28}>
                    <a
                      href={personal.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub Profile"
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-glass)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                    >
                      <GithubIcon className="h-4 w-4" />
                    </a>
                  </MagneticWrap>

                  <MagneticWrap strength={0.28}>
                    <a
                      href={personal.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn Profile"
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-glass)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-secondary)] hover:text-[var(--accent-secondary)]"
                    >
                      <LinkedinIcon className="h-4 w-4" />
                    </a>
                  </MagneticWrap>
                </div>
              </div>
            </MotionReveal>
          </div>

          {/* RIGHT COLUMN: Large 3D Futuristic Digital Sphere (or Interactive Shell Toggle) */}
          <div className="relative flex items-center justify-center lg:col-span-6">
            <motion.div
              style={{ y: sphereParallax }}
              className="relative flex w-full items-center justify-center"
            >
              <AnimatePresence mode="wait">
                {terminalOpen ? (
                  <motion.div
                    key="terminal-view"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.22 }}
                    className="w-full"
                  >
                    <div className="mb-2 flex items-center justify-between px-1">
                      <span className="font-mono text-[11px] text-[var(--accent-primary)]">
                        Interactive Developer Shell
                      </span>
                      <button
                        type="button"
                        onClick={() => setTerminalOpen(false)}
                        className="inline-flex items-center gap-1 rounded-full border border-[var(--border-glass)] bg-[var(--bg-surface)] px-2.5 py-0.5 font-mono text-[10px] text-[var(--text-muted)] hover:text-white"
                      >
                        <X className="h-3 w-3" />
                        <span>Sphere View</span>
                      </button>
                    </div>
                    <DeveloperTerminal
                      onOpenResume={onOpenResume}
                      onSelectProject={onSelectProject}
                      onSelectSkill={onSelectSkill}
                    />
                  </motion.div>
                ) : (
                  <motion.div
                    key="sphere-view"
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.3 }}
                    className="relative flex w-full items-center justify-center"
                  >
                    <NexusSphereCanvas />

                    {/* Minimal Floating Orbital Coordinates Badge */}
                    <div className="pointer-events-none absolute right-4 bottom-4 rounded-xl border border-[var(--border-glass)] bg-[#0D1421]/80 px-3 py-2 backdrop-blur-md">
                      <p className="font-mono text-[10px] tracking-wider uppercase text-[var(--accent-primary)]">
                        BIT · Bengaluru
                      </p>
                      <p className="mt-0.5 font-mono text-[11px] text-[var(--text-secondary)]">
                        Python · Java · AI · DevOps
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
