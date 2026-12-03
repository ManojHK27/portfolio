"use client";

import React, { useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowUpRight,
  Bell,
  FileText,
  Search,
  Sparkles,
  Terminal,
} from "lucide-react";
import { portfolioData, type ProjectItem } from "@/data/portfolio";
import { DeveloperTerminal } from "./DeveloperTerminal";
import { MagneticWrap } from "./MagneticButton";
import { MotionReveal } from "./MotionReveal";

interface HeroSectionProps {
  onOpenResume: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onSelectSkill: (skill: string | null) => void;
}

type ConsoleTab = "overview" | "systems" | "terminal";
type VelocityWindow = "12m" | "30d" | "7d";

const CONSOLE_CAPSULES = [
  { label: "Full-Stack", pct: 25, tone: "bg-white text-[#11131A]" },
  {
    label: "AI / ML",
    pct: 20,
    tone: "bg-[var(--accent-tertiary)] text-white",
  },
  {
    label: "Cloud & DevOps",
    pct: 40,
    tone: "bg-white/15 text-[var(--text-secondary)]",
  },
  {
    label: "DSA & Java",
    pct: 15,
    tone: "bg-white/10 text-[var(--text-muted)]",
  },
] as const;

const CONSTELLATION_PILLS = [
  { label: "All systems stable", accent: true, x: "left-[4%]", y: "top-[18%]", rot: "-rotate-3" },
  { label: "End-to-end builds", accent: false, x: "left-[38%]", y: "top-[6%]", rot: "rotate-2" },
  { label: "Sub-second latency", accent: false, x: "left-[56%]", y: "top-[42%]", rot: "-rotate-2" },
  { label: "CI/CD & DevOps", accent: false, x: "left-[14%]", y: "top-[64%]", rot: "rotate-3" },
  { label: "Verified credentials", accent: false, x: "left-[44%]", y: "top-[76%]", rot: "-rotate-1" },
] as const;

/**
 * Resq-inspired centered Hero with volumetric diagonal beam, peeking Telemetry Dashboard,
 * and dark constellation problem-statement banner.
 */
export function HeroSection({
  onOpenResume,
  onSelectProject,
  onSelectSkill,
}: HeroSectionProps) {
  const [consoleTab, setConsoleTab] = useState<ConsoleTab>("overview");
  const [velocityWindow, setVelocityWindow] = useState<VelocityWindow>("30d");

  const { scrollY } = useScroll();
  const beamY = useTransform(scrollY, [0, 600], [0, 56]);
  const consoleY = useTransform(scrollY, [0, 600], [0, 18]);

  const { personal, projects, certifications } = portfolioData;

  const jumpToProjectsWithSkill = (skill: string) => {
    onSelectSkill(skill);
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  const chartSeries =
    velocityWindow === "12m"
      ? {
          indigo: "M 12 108 C 58 92, 92 52, 148 56 C 202 60, 238 22, 292 28 C 335 32, 362 18, 392 12",
          magenta: "M 12 118 C 66 105, 112 88, 168 92 C 224 96, 256 64, 308 58 C 344 54, 372 44, 392 38",
          tooltipDate: "Sept 2026",
          tooltipCount: "14 builds & certs",
        }
      : velocityWindow === "7d"
        ? {
            indigo: "M 12 96 C 64 82, 108 42, 162 48 C 214 54, 248 24, 304 30 C 344 34, 368 20, 392 16",
            magenta: "M 12 112 C 62 98, 108 78, 162 84 C 216 90, 254 58, 306 54 C 342 50, 370 46, 392 42",
            tooltipDate: "This Week",
            tooltipCount: "Daily DSA & UI",
          }
        : {
            indigo: "M 12 104 C 54 114, 92 36, 148 48 C 202 60, 242 18, 296 34 C 338 46, 366 22, 392 18",
            magenta: "M 12 122 C 62 110, 116 68, 168 74 C 220 80, 252 46, 304 52 C 342 56, 368 48, 392 44",
            tooltipDate: "Sept 2026",
            tooltipCount: "6 credentials verified",
          };

  return (
    <section
      id="overview"
      className="relative scroll-mt-24 overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24"
    >
      {/* Volumetric diagonal top-left beam + cosmic specks */}
      <motion.div
        style={{ y: beamY }}
        aria-hidden="true"
        className="resq-hero-beam pointer-events-none absolute inset-x-0 top-0 h-[620px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        {/* Top Centered Editorial Hero Copy */}
        <div className="mx-auto max-w-3xl text-center">
          <MotionReveal delay={0.04}>
            <h1 className="text-4xl font-semibold tracking-[-0.03em] text-[var(--text-primary)] sm:text-6xl sm:leading-[1.06]">
              <span className="text-[var(--accent-secondary)]">Ship fast</span>{" "}
              <span>when</span>
              <span className="block">systems scale</span>
            </h1>
          </MotionReveal>

          <MotionReveal delay={0.1}>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
              {personal.tagline} Complete end-to-end engineering across Python,
              Java, Spring Boot, AI workflows, and cloud automation.
            </p>
          </MotionReveal>

          {/* Dual Pill CTA Row with Cosmic Sparkles on Primary Button */}
          <MotionReveal delay={0.16}>
            <div className="relative mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <MagneticWrap strength={0.22}>
                <a
                  href="#projects"
                  className="btn-resq-primary relative inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
                >
                  <Sparkles className="h-3.5 w-3.5 text-white/90" />
                  <span>Explore Projects</span>
                </a>
              </MagneticWrap>

              <MagneticWrap strength={0.2}>
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="btn-resq-glass inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
                >
                  <FileText className="h-3.5 w-3.5 text-[var(--accent-secondary)]" />
                  <span>View Resume PDF</span>
                </button>
              </MagneticWrap>
            </div>
          </MotionReveal>
        </div>

        {/* Centerpiece Peeking Telemetry Dashboard Frame */}
        <MotionReveal delay={0.22} className="mt-14">
          <motion.div
            style={{ y: consoleY }}
            className="relative mx-auto max-w-5xl rounded-2xl border border-[var(--border-glass-hover)] bg-[#0B0D14] p-3 shadow-[0_32px_90px_-20px_rgba(0,0,0,0.95),0_0_55px_-16px_rgba(var(--accent-primary-rgb),0.45)] sm:p-5"
          >
            {/* Top-left bright specular corner rim flare */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-px left-6 h-[2px] w-44 bg-gradient-to-r from-white/90 via-[var(--accent-secondary)] to-transparent blur-[0.5px]"
            />

            {/* Dashboard Inner Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] pb-3.5">
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold tracking-tight text-white">
                  manoj<span className="text-[var(--accent-secondary)]">.io</span>
                </span>
                <span className="hidden rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[10px] text-[var(--text-muted)] sm:inline-block">
                  {personal.availability}
                </span>
              </div>

              {/* Segmented View Nav */}
              <div className="flex items-center gap-1 rounded-full border border-white/[0.07] bg-white/[0.03] p-1 text-[11px]">
                {(
                  [
                    { id: "overview", label: "Overview" },
                    { id: "systems", label: "Systems" },
                    { id: "terminal", label: "Interactive Shell" },
                  ] as const
                ).map((tab) => {
                  const active = consoleTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setConsoleTab(tab.id)}
                      className={[
                        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-medium transition-colors",
                        active
                          ? "bg-[#191E31] text-white shadow-sm"
                          : "text-[var(--text-muted)] hover:text-white",
                      ].join(" ")}
                    >
                      {tab.id === "terminal" && <Terminal className="h-3 w-3" />}
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Utility Icons + Avatar */}
              <div className="hidden items-center gap-2 sm:flex">
                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.03] text-[var(--text-muted)]">
                  <Search className="h-3.5 w-3.5" />
                </span>
                <span className="relative flex h-7 w-7 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.03] text-[var(--text-muted)]">
                  <Bell className="h-3.5 w-3.5" />
                  <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-emerald-400" />
                </span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 to-orange-500 text-[10px] font-bold text-[#090B16]">
                  {personal.initials}
                </span>
              </div>
            </div>

            {consoleTab === "terminal" ? (
              <div className="pt-4">
                <DeveloperTerminal
                  onOpenResume={onOpenResume}
                  onSelectProject={onSelectProject}
                  onSelectSkill={onSelectSkill}
                />
              </div>
            ) : consoleTab === "systems" ? (
              <div className="grid grid-cols-1 gap-3 pt-4 md:grid-cols-3">
                {projects.slice(0, 3).map((project) => (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="group rounded-xl border border-white/[0.08] bg-[#121521] p-4 text-left transition-colors hover:border-[rgba(var(--accent-secondary-rgb),0.45)] hover:bg-[#161B2E]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-400">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        {project.status}
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                    </div>
                    <p className="mt-2.5 text-sm font-semibold text-white">
                      {project.shortTitle}
                    </p>
                    <p className="mt-1 line-clamp-2 text-xs text-[var(--text-muted)]">
                      {project.summary}
                    </p>
                  </button>
                ))}
              </div>
            ) : (
              <div className="pt-4">
                {/* Greeting + Capsule Progress Meters + Right KPIs */}
                <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                  <div className="flex-1">
                    <p className="text-lg font-medium tracking-tight text-white sm:text-xl">
                      Welcome in,{" "}
                      <span className="text-[var(--text-muted)]">
                        {personal.displayName}
                      </span>
                    </p>

                    {/* 4 Horizontal Capsule Meters */}
                    <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                      {CONSOLE_CAPSULES.map((item) => (
                        <div key={item.label} className="space-y-1.5">
                          <div className="flex items-center justify-between text-[10px] text-[var(--text-muted)]">
                            <span className="truncate">{item.label}</span>
                            <span>{item.pct}%</span>
                          </div>
                          <div
                            className={`flex h-6 items-center rounded-full px-2.5 text-[10px] font-semibold ${item.tone}`}
                          >
                            <span>{item.pct}%</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 3 Tabular KPI Metrics */}
                  <div className="grid grid-cols-3 gap-4 border-t border-white/[0.06] pt-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
                    <div>
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-2xl font-medium tracking-tight tabular-nums text-white sm:text-3xl">
                          {projects.length}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-medium text-emerald-400">
                          <span className="h-1 w-1 rounded-full bg-emerald-400" />
                          +100%
                        </span>
                      </div>
                      <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                        Shipped builds
                      </p>
                    </div>

                    <div>
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-2xl font-medium tracking-tight tabular-nums text-white sm:text-3xl">
                          {certifications.length}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-medium text-emerald-400">
                          <span className="h-1 w-1 rounded-full bg-emerald-400" />
                          Verified
                        </span>
                      </div>
                      <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                        Certificates
                      </p>
                    </div>

                    <div>
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-2xl font-medium tracking-tight tabular-nums text-white sm:text-3xl">
                          5th
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/15 px-1.5 py-0.5 text-[10px] font-medium text-rose-400">
                          <span className="h-1 w-1 rounded-full bg-rose-400" />
                          BIT
                        </span>
                      </div>
                      <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                        Sem · B.E. ISE
                      </p>
                    </div>
                  </div>
                </div>

                {/* Bottom 3-Column Telemetry Bento Inside Console */}
                <div className="mt-5 grid grid-cols-1 gap-3.5 lg:grid-cols-12">
                  {/* Left: Summary Status Rows */}
                  <div className="rounded-xl border border-white/[0.07] bg-[#121521] p-4 lg:col-span-3">
                    <p className="text-xs font-medium text-white">Summary</p>
                    <div className="mt-3 space-y-2">
                      <button
                        type="button"
                        onClick={() => jumpToProjectsWithSkill("Python")}
                        className="flex w-full items-center justify-between rounded-lg border border-white/[0.06] bg-white/[0.03] px-3 py-2 text-xs transition-colors hover:border-[rgba(var(--accent-secondary-rgb),0.4)]"
                      >
                        <span className="flex items-center gap-2 text-[var(--text-secondary)]">
                          <span className="h-2 w-2 rounded-full bg-[var(--accent-primary)]" />
                          Python &amp; AI
                        </span>
                        <span className="font-mono text-[11px] text-white">2</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => jumpToProjectsWithSkill("Java")}
                        className="flex w-full items-center justify-between rounded-lg border border-white/[0.06] bg-white/[0.03] px-3 py-2 text-xs transition-colors hover:border-emerald-400/40"
                      >
                        <span className="flex items-center gap-2 text-[var(--text-secondary)]">
                          <span className="h-2 w-2 rounded-full bg-emerald-400" />
                          Java &amp; Spring
                        </span>
                        <span className="font-mono text-[11px] text-white">2</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          document
                            .getElementById("experience")
                            ?.scrollIntoView({ behavior: "smooth" });
                        }}
                        className="flex w-full items-center justify-between rounded-lg border border-white/[0.06] bg-white/[0.03] px-3 py-2 text-xs transition-colors hover:border-[rgba(var(--accent-tertiary-rgb),0.45)]"
                      >
                        <span className="flex items-center gap-2 text-[var(--text-secondary)]">
                          <span className="h-2 w-2 rounded-full bg-[var(--accent-tertiary)]" />
                          Verified Certs
                        </span>
                        <span className="font-mono text-[11px] text-white">
                          {certifications.length}
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* Center: Dual-Spline Engineering Velocity SVG Chart */}
                  <div className="rounded-xl border border-white/[0.07] bg-[#121521] p-4 lg:col-span-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-xs font-medium text-white">
                        Engineering velocity
                      </p>
                      <div className="flex items-center gap-1 text-[10px]">
                        {(
                          [
                            { id: "12m", label: "12 months" },
                            { id: "30d", label: "30 days" },
                            { id: "7d", label: "1 week" },
                          ] as const
                        ).map((w) => (
                          <button
                            key={w.id}
                            type="button"
                            onClick={() => setVelocityWindow(w.id)}
                            className={[
                              "rounded-full px-2.5 py-0.5 transition-colors",
                              velocityWindow === w.id
                                ? "bg-white/15 font-semibold text-white"
                                : "text-[var(--text-muted)] hover:text-white",
                            ].join(" ")}
                          >
                            {w.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="relative mt-3 h-36 w-full">
                      <svg
                        viewBox="0 0 404 136"
                        className="h-full w-full overflow-visible"
                        aria-hidden="true"
                      >
                        <defs>
                          <filter id="resqGlow" x="-20%" y="-20%" width="140%" height="140%">
                            <feGaussianBlur stdDeviation="3" result="blur" />
                            <feComposite in="SourceGraphic" in2="blur" operator="over" />
                          </filter>
                        </defs>
                        {/* Horizontal subtle grid lines */}
                        {[24, 54, 84, 114].map((y) => (
                          <line
                            key={y}
                            x1="8"
                            y1={y}
                            x2="396"
                            y2={y}
                            stroke="rgba(255,255,255,0.06)"
                            strokeWidth="1"
                          />
                        ))}
                        {/* Magenta telemetry spline */}
                        <path
                          d={chartSeries.magenta}
                          fill="none"
                          stroke="#E82E6F"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                        />
                        {/* Electric Indigo primary spline */}
                        <path
                          d={chartSeries.indigo}
                          fill="none"
                          stroke="#4A56FF"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          filter="url(#resqGlow)"
                        />
                        {/* Glowing focal point */}
                        <circle
                          cx="248"
                          cy="30"
                          r="4.5"
                          fill="#FFFFFF"
                          stroke="#4A56FF"
                          strokeWidth="2.5"
                        />
                      </svg>

                      {/* Floating Resq-style graph tooltip */}
                      <div className="pointer-events-none absolute top-1 left-[48%] rounded-lg border border-white/15 bg-[#181D31]/95 px-2.5 py-1 shadow-xl">
                        <p className="text-[10px] font-semibold text-white">
                          {chartSeries.tooltipDate}
                        </p>
                        <p className="text-[10px] text-[var(--accent-secondary)]">
                          {chartSeries.tooltipCount}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Right: Featured Electric-Indigo Core Track Card */}
                  <div className="resq-indigo-panel relative flex flex-col justify-between overflow-hidden rounded-xl border border-white/20 p-4 lg:col-span-3">
                    <div>
                      <p className="text-xs font-semibold text-white">
                        Focus Stack
                      </p>
                      <p className="mt-1 text-[11px] leading-relaxed text-indigo-100/85">
                        Click a live stack tag below to isolate matching builds.
                      </p>
                    </div>

                    <div className="relative mt-4 flex flex-col gap-2">
                      <button
                        type="button"
                        onClick={() => jumpToProjectsWithSkill("Flask")}
                        className="flex w-fit -rotate-2 items-center gap-2 rounded-lg bg-white px-3 py-1.5 text-[11px] font-semibold text-[#11131A] shadow-lg transition-transform hover:scale-105"
                      >
                        <span className="h-2 w-2 rounded-full bg-[var(--accent-primary)]" />
                        <span>Priority · AI &amp; Flask</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => jumpToProjectsWithSkill("Spring Boot")}
                        className="flex w-fit rotate-1 self-end items-center gap-2 rounded-lg bg-white/95 px-3 py-1.5 text-[11px] font-semibold text-[#11131A] shadow-lg transition-transform hover:scale-105"
                      >
                        <span className="h-2 w-2 rounded-full bg-emerald-500" />
                        <span>Backend · Spring Boot</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </MotionReveal>

        {/* Problem Statement Banner with Vertical Network Constellation */}
        <MotionReveal delay={0.28} className="mt-8">
          <div className="resq-surface-card relative overflow-hidden rounded-3xl border border-[var(--border-glass)] px-6 py-8 sm:px-10 sm:py-10">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  Complexity scales every day.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                  Modern applications demand clean architecture from database
                  queries to cloud deployments. {personal.summary.split("—")[0]}.
                </p>
              </div>

              {/* Right: Glowing Network Tether Lines + Floating Tilted Status Pills */}
              <div className="relative min-h-[190px] lg:col-span-7">
                {/* Ambient vertical tether lines */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 flex justify-around opacity-40"
                >
                  {[0, 1, 2, 3].map((col) => (
                    <div
                      key={col}
                      className="h-full w-px bg-gradient-to-b from-transparent via-[var(--accent-secondary)] to-transparent"
                    />
                  ))}
                </div>

                {CONSTELLATION_PILLS.map((pill) => (
                  <div
                    key={pill.label}
                    className={`absolute ${pill.x} ${pill.y} ${pill.rot}`}
                  >
                    <div
                      className={[
                        "inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium shadow-xl backdrop-blur-md",
                        pill.accent
                          ? "bg-[var(--accent-primary)] text-white shadow-[0_8px_24px_-4px_rgba(var(--accent-primary-rgb),0.75)]"
                          : "border border-white/15 bg-[#111424]/90 text-[var(--text-secondary)]",
                      ].join(" ")}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          pill.accent ? "bg-white" : "bg-[var(--accent-secondary)]"
                        }`}
                      />
                      <span className="whitespace-nowrap">{pill.label}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
