"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Code2,
  FileText,
  GraduationCap,
  MapPin,
  Sparkles,
  Terminal,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { portfolioData } from "@/data/portfolio";
import { SpotlightCard } from "./SpotlightCard";

interface HeroSectionProps {
  onOpenResume: () => void;
}

/**
 * Above-the-fold hero section featuring Manoj HK's resume profile and quick telemetry card.
 */
export function HeroSection({ onOpenResume }: HeroSectionProps) {
  const { personal, education, projects, certifications } = portfolioData;
  const primaryEdu = education[0];

  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="overview"
      className="relative scroll-mt-24 pt-28 pb-16 sm:pt-36 sm:pb-24"
    >
      {/* Subtle ambient background glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-cyan-500/12 via-indigo-500/10 to-transparent blur-3xl"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <div className="mb-5 inline-flex flex-wrap items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3.5 py-1.5 font-mono text-xs text-cyan-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
            </span>
            <span>{personal.availability}</span>
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-zinc-50 sm:text-5xl lg:text-6xl">
            {personal.displayName}
          </h1>
          <p className="mt-3 bg-gradient-to-r from-cyan-300 via-sky-300 to-indigo-300 bg-clip-text text-xl font-semibold text-transparent sm:text-2xl">
            {personal.role}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-zinc-400">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-cyan-400" />
              {personal.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <GraduationCap className="h-3.5 w-3.5 text-indigo-400" />
              {primaryEdu.institution}
            </span>
          </div>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-[17px]">
            {personal.summary}
          </p>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={scrollToProjects}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 shadow-[0_0_25px_-5px_rgba(34,211,238,0.5)] transition-transform hover:-translate-y-0.5"
            >
              <span>Explore Projects</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 rounded-xl border border-white/[0.12] bg-[#121215] px-4 py-2.5 text-sm font-medium text-zinc-100 transition-colors hover:border-cyan-400/45 hover:bg-white/[0.05]"
            >
              <FileText className="h-4 w-4 text-cyan-400" />
              <span>Interactive Resume</span>
            </button>

            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-[#121215] px-4 py-2.5 text-sm font-medium text-zinc-300 transition-colors hover:border-white/[0.2] hover:text-white"
            >
              <GithubIcon className="h-4 w-4" />
              <span>GitHub</span>
            </a>

            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-[#121215] px-4 py-2.5 text-sm font-medium text-zinc-300 transition-colors hover:border-white/[0.2] hover:text-white"
            >
              <LinkedinIcon className="h-4 w-4 text-sky-400" />
              <span>LinkedIn</span>
            </a>
          </div>
        </motion.div>

        {/* Right Column: Engineering Profile Spec Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <SpotlightCard className="p-6">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
              <div className="flex items-center gap-2">
                <Terminal className="h-4 w-4 text-cyan-400" />
                <span className="font-mono text-xs font-medium text-zinc-300">
                  engineer.profile.json
                </span>
              </div>
              <span className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
                5th Sem · BIT
              </span>
            </div>

            <div className="mt-4 space-y-3 font-mono text-xs">
              <div className="flex items-start justify-between gap-4 rounded-xl border border-white/[0.06] bg-black/30 p-3">
                <span className="text-zinc-500">degree</span>
                <span className="text-right text-zinc-200">
                  {primaryEdu.degree}
                </span>
              </div>

              <div className="flex items-start justify-between gap-4 rounded-xl border border-white/[0.06] bg-black/30 p-3">
                <span className="text-zinc-500">core_languages</span>
                <span className="text-right text-cyan-300">
                  Python, Java, SQL, C
                </span>
              </div>

              <div className="flex items-start justify-between gap-4 rounded-xl border border-white/[0.06] bg-black/30 p-3">
                <span className="text-zinc-500">frameworks_db</span>
                <span className="text-right text-indigo-300">
                  Spring Boot, Flask, Servlets, MySQL, H2
                </span>
              </div>

              <div className="flex items-start justify-between gap-4 rounded-xl border border-white/[0.06] bg-black/30 p-3">
                <span className="text-zinc-500">problem_solving</span>
                <span className="text-right text-zinc-200">
                  Consistent DSA practice on LeetCode
                </span>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3 border-t border-white/[0.08] pt-4">
              <div className="rounded-xl bg-white/[0.02] p-3 text-center">
                <p className="font-mono text-xl font-bold text-zinc-50">
                  {projects.length}
                </p>
                <p className="mt-0.5 font-mono text-[11px] text-zinc-400">
                  Projects
                </p>
              </div>
              <div className="rounded-xl bg-white/[0.02] p-3 text-center">
                <p className="font-mono text-xl font-bold text-cyan-300">
                  {certifications.length}
                </p>
                <p className="mt-0.5 font-mono text-[11px] text-zinc-400">
                  Certificates
                </p>
              </div>
              <div className="rounded-xl bg-white/[0.02] p-3 text-center">
                <p className="font-mono text-xl font-bold text-indigo-300">
                  2028
                </p>
                <p className="mt-0.5 font-mono text-[11px] text-zinc-400">
                  Graduation
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between rounded-xl border border-cyan-400/15 bg-gradient-to-r from-cyan-400/[0.07] to-indigo-500/[0.07] px-3.5 py-2.5 text-xs text-zinc-300">
              <span className="inline-flex items-center gap-1.5">
                <Code2 className="h-3.5 w-3.5 text-cyan-400" />
                <span>Open-Source eSim Internship Task</span>
              </span>
              <Sparkles className="h-3.5 w-3.5 text-indigo-300" />
            </div>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
}
