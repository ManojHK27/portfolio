"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Command, FileText, Menu, X } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export interface NavItem {
  id: string;
  label: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: "overview", label: "Overview" },
  { id: "skills", label: "Skills & Bento" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Timeline" },
  { id: "contact", label: "Contact" },
];

interface FloatingNavbarProps {
  onOpenCommandMenu: () => void;
  onOpenResume: () => void;
}

/**
 * Floating glassmorphic navbar with active-section indicator pill and quick actions.
 */
export function FloatingNavbar({
  onOpenCommandMenu,
  onOpenResume,
}: FloatingNavbarProps) {
  const [activeSection, setActiveSection] = useState<string>("overview");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean
    ) as HTMLElement[];

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -50% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveSection(id);
    }
  };

  return (
    <header className="no-print fixed top-4 left-0 right-0 z-40 px-4">
      <nav
        aria-label="Primary navigation"
        className={[
          "mx-auto flex max-w-5xl items-center justify-between rounded-2xl border px-3 py-2 backdrop-blur-xl transition-all duration-300",
          scrolled
            ? "border-white/[0.12] bg-[#121215]/85 shadow-[0_12px_40px_-10px_rgba(0,0,0,0.8)]"
            : "border-white/[0.08] bg-[#121215]/70",
        ].join(" ")}
      >
        {/* Brand monogram */}
        <button
          type="button"
          onClick={() => scrollToSection("overview")}
          className="group flex items-center gap-2.5 rounded-xl px-2 py-1 text-left transition-colors hover:bg-white/[0.04]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-400/30 bg-gradient-to-br from-cyan-400/20 to-indigo-500/20 font-mono text-xs font-semibold text-cyan-300">
            {portfolioData.personal.initials}
          </span>
          <div className="hidden sm:block">
            <p className="text-xs font-semibold tracking-wide text-zinc-100">
              {portfolioData.personal.displayName}
            </p>
            <p className="font-mono text-[10px] text-zinc-400">ISE · BIT &apos;28</p>
          </div>
        </button>

        {/* Desktop navigation links with animated active indicator pill */}
        <div className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={[
                  "relative rounded-xl px-3.5 py-1.5 text-xs font-medium transition-colors",
                  isActive ? "text-zinc-50" : "text-zinc-400 hover:text-zinc-200",
                ].join(" ")}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-nav-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-xl border border-cyan-400/25 bg-gradient-to-r from-cyan-400/15 to-indigo-500/15"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenResume}
            className="hidden items-center gap-1.5 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-cyan-200 sm:inline-flex"
          >
            <FileText className="h-3.5 w-3.5 text-cyan-400" />
            <span>Resume</span>
          </button>

          <button
            type="button"
            onClick={onOpenCommandMenu}
            className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/30 bg-gradient-to-r from-cyan-500/15 to-indigo-500/15 px-3 py-1.5 text-xs font-medium text-cyan-200 transition-all hover:border-cyan-400/55 hover:from-cyan-500/25 hover:to-indigo-500/25"
          >
            <Command className="h-3.5 w-3.5 text-cyan-300" />
            <span className="hidden lg:inline">Command Menu / Resume</span>
            <span className="lg:hidden">Menu / Resume</span>
            <kbd className="hidden rounded border border-white/15 bg-black/40 px-1.5 py-0.5 font-mono text-[10px] text-zinc-300 sm:inline-block">
              Ctrl K
            </kbd>
          </button>

          {/* Mobile menu toggle */}
          <button
            type="button"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-zinc-300 md:hidden"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-2 max-w-5xl rounded-2xl border border-white/[0.1] bg-[#121215]/95 p-3 shadow-2xl backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className={[
                      "flex items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-colors",
                      isActive
                        ? "border border-cyan-400/25 bg-cyan-400/10 text-cyan-200"
                        : "text-zinc-300 hover:bg-white/[0.04]",
                    ].join(" ")}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                    )}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenResume();
                }}
                className="mt-1 flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-2.5 text-left text-sm font-medium text-zinc-200"
              >
                <FileText className="h-4 w-4 text-cyan-400" />
                <span>Open Interactive Resume &amp; PDF</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
