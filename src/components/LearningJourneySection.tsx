"use client";

import React from "react";
import { Cloud, Code2, Cpu, Layers, Terminal } from "lucide-react";
import { MotionReveal } from "./MotionReveal";
import { SpotlightCard } from "./SpotlightCard";

interface RoadmapStage {
  stage: string;
  period: string;
  title: string;
  description: string;
  technologies: string[];
  icon: React.ReactNode;
}

const LEARNING_STAGES: RoadmapStage[] = [
  {
    stage: "Stage 01",
    period: "2024 · Foundations",
    title: "Programming Core & Academic Exhibitions",
    description:
      "Built foundational fluency in C, Python, Java, and algorithmic thinking alongside participating in the Physics Exhibition at Bangalore Institute of Technology.",
    technologies: ["C", "Python", "Java", "Logical Thinking"],
    icon: <Code2 className="h-4 w-4 text-[var(--accent-primary)]" />,
  },
  {
    stage: "Stage 02",
    period: "2025–2026 · Full-Stack",
    title: "Relational Databases, Servlets & Spring Boot",
    description:
      "Designed full-stack booking and academic management workflows including ISE SeatPlan, Turf Booking System, and Bank Account Management using SQL schemas.",
    technologies: ["Spring Boot", "REST API", "MySQL", "H2 Database", "Java Servlets"],
    icon: <Layers className="h-4 w-4 text-[var(--accent-secondary)]" />,
  },
  {
    stage: "Stage 03",
    period: "Mar–Sep 2026 · AI Track",
    title: "Artificial Intelligence & Generative AI Workflows",
    description:
      "Earned verified credentials from IBM SkillsBuild and Microsoft & LinkedIn Learning while building the AI Talent Recommendation Web Platform in Flask.",
    technologies: ["Flask", "Generative AI", "Responsible AI", "AI Recommender"],
    icon: <Cpu className="h-4 w-4 text-[var(--accent-tertiary)]" />,
  },
  {
    stage: "Stage 04",
    period: "Sep–Dec 2026 · Cloud & DevOps",
    title: "AWS Cloud, Security & Automated Utilities",
    description:
      "Completed Simplilearn SkillUP's Getting Started with AWS, Great Learning's DevOps track, and BIT's 3-day Cloud Computing & Security workshop while shipping open-source Python CLI tooling (eATM).",
    technologies: ["AWS", "DevOps", "Git & GitHub", "JSON Logging"],
    icon: <Cloud className="h-4 w-4 text-[var(--accent-primary)]" />,
  },
  {
    stage: "Stage 05",
    period: "Ongoing · 5th Semester",
    title: "DSA Mastery & Production Systems Engineering",
    description:
      "Consistent Data Structures and Algorithms problem solving on LeetCode while preparing for software engineering internships and hackathons.",
    technologies: ["DSA on LeetCode", "Problem Solving", "System Architecture"],
    icon: <Terminal className="h-4 w-4 text-[var(--accent-secondary)]" />,
  },
];

/**
 * NEXUS Section 05: Interactive Learning Journey Roadmap grounded in verified timeline stages.
 */
export function LearningJourneySection() {
  return (
    <section id="journey" className="relative scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="nexus-divider mb-14" />

        <MotionReveal>
          <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-xs tracking-[0.22em] uppercase text-[var(--accent-primary)]">
                04 // Progression &amp; Roadmap
              </p>
              <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
                Engineering Learning Journey
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[var(--text-muted)]">
              Verified progression from core programming fundamentals through
              full-stack backends, generative AI, and cloud tooling.
            </p>
          </div>
        </MotionReveal>

        <div className="relative space-y-5 pl-6 sm:pl-10">
          {/* Glowing vertical progression line */}
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-2 w-px bg-gradient-to-b from-[var(--accent-primary)] via-[var(--accent-secondary)] to-[var(--accent-tertiary)]/30 sm:left-3.5"
          />

          {LEARNING_STAGES.map((item, idx) => (
            <MotionReveal key={item.stage} delay={idx * 0.06}>
              <div className="relative">
                <span
                  aria-hidden="true"
                  className="absolute top-6 -left-[22px] flex h-3.5 w-3.5 items-center justify-center rounded-full border border-[var(--accent-primary)] bg-[#080B12] shadow-[0_0_12px_rgba(var(--accent-primary-rgb),0.85)] sm:-left-[31px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]" />
                </span>

                <SpotlightCard className="nexus-glass-card p-5 sm:p-6">
                  <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                    <div className="max-w-2xl">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--border-glass)] bg-white/[0.04]">
                          {item.icon}
                        </span>
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                          {item.stage}
                        </span>
                        <span className="font-mono text-[11px] text-[var(--text-subtle)]">
                          · {item.period}
                        </span>
                      </div>

                      <h3 className="font-display mt-3 text-lg font-semibold text-[var(--text-primary)]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-muted)]">
                        {item.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 lg:max-w-xs lg:justify-end">
                      {item.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[var(--border-glass)] bg-[#080B12]/75 px-3 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </SpotlightCard>
              </div>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
