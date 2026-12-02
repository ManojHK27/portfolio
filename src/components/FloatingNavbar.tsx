"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Command, FileText, Menu, Palette, X } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { PORTFOLIO_THEMES, type ThemeId } from "@/data/themes";
import { MagneticWrap } from "./MagneticButton";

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
  activeTheme: ThemeId;
  onChangeTheme: (theme: ThemeId) => void;
  onOpenCommandMenu: () => void;
  onOpenResume: () => void;
}

/**
 * Floating glassmorphic navbar with active-section indicator pill,
 * live Theme Vibe Switcher, and quick Command Menu / Resume controls.
 */
export function FloatingNavbar({
  activeTheme,
  onChangeTheme,
  onOpenCommandMenu,
  onOpenResume,
}: FloatingNavbarProps) {
  const [activeSection, setActiveSection] = useState<string>("overview");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const themeMenuRef = useRef<HTMLDivElement>(null);

  const currentThemeObj =
    PORTFOLIO_THEMES.find((t) => t.id === activeTheme) ?? PORTFOLIO_THEMES[0];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!themeMenuOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (
        themeMenuRef.current &&
        !themeMenuRef.current.contains(e.target as Node)
      ) {
        setThemeMenuOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setThemeMenuOpen(false);
    };
    window.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleEscape);
    return () => {
      window.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleEscape);
    };
  }, [themeMenuOpen]);

  useEffect(() => {
    let rafId = 0;

    const updateActiveFromScroll = () => {
      rafId = 0;
      const probeY = window.scrollY + window.innerHeight * 0.32;

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        setActiveSection(NAV_ITEMS[NAV_ITEMS.length - 1].id);
        return;
      }

      let currentId = NAV_ITEMS[0].id;
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (probeY >= top) {
          currentId = item.id;
        }
      }
      setActiveSection(currentId);
    };

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateActiveFromScroll);
      }
    };

    updateActiveFromScroll();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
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
    <header className="no-print fixed top-4 right-0 left-0 z-40 px-4">
      <nav
        aria-label="Primary navigation"
        className={[
          "mx-auto flex max-w-6xl items-center justify-between gap-2 rounded-2xl border px-3 py-2 backdrop-blur-xl transition-all duration-300",
          scrolled
            ? "border-[var(--border-glass-hover)] bg-[var(--bg-surface)]/90 shadow-[0_14px_42px_-12px_rgba(0,0,0,0.85)]"
            : "border-[var(--border-glass)] bg-[var(--bg-surface)]/75",
        ].join(" ")}
      >
        {/* Brand monogram */}
        <button
          type="button"
          onClick={() => scrollToSection("overview")}
          className="group flex items-center gap-2.5 rounded-xl px-2 py-1 text-left transition-colors hover:bg-white/[0.04]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[rgba(var(--accent-primary-rgb),0.4)] bg-[linear-gradient(135deg,rgba(var(--accent-primary-rgb),0.22),rgba(var(--accent-tertiary-rgb),0.16))] font-mono text-xs font-bold text-[var(--text-primary)]">
            {portfolioData.personal.initials}
          </span>
          <div className="hidden sm:block">
            <p className="text-xs font-semibold tracking-wide text-[var(--text-primary)]">
              {portfolioData.personal.displayName}
            </p>
            <p className="font-mono text-[10px] text-[var(--text-muted)]">
              ISE · BIT &apos;28
            </p>
          </div>
        </button>

        {/* Desktop navigation links with animated active indicator pill */}
        <div className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={[
                  "relative rounded-xl px-3 py-1.5 text-xs font-medium transition-colors",
                  isActive
                    ? "text-[var(--text-primary)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)]",
                ].join(" ")}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-nav-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-xl border border-[rgba(var(--accent-primary-rgb),0.35)] bg-[linear-gradient(90deg,rgba(var(--accent-primary-rgb),0.18),rgba(var(--accent-secondary-rgb),0.14))]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Right actions: Theme Vibe Switcher + Resume + Command Menu */}
        <div className="flex items-center gap-2">
          {/* Live Theme Vibe Switcher */}
          <div ref={themeMenuRef} className="relative">
            <MagneticWrap strength={0.22}>
              <button
                type="button"
                onClick={() => setThemeMenuOpen((prev) => !prev)}
                aria-expanded={themeMenuOpen}
                aria-label="Switch portfolio color theme"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-glass)] bg-black/30 px-2.5 py-1.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[rgba(var(--accent-primary-rgb),0.45)]"
              >
                <Palette className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                <span className="hidden font-mono text-[11px] sm:inline">
                  {currentThemeObj.shortName}
                </span>
                <span className="flex items-center -space-x-1">
                  {currentThemeObj.swatches.map((hex) => (
                    <span
                      key={hex}
                      className="h-2.5 w-2.5 rounded-full ring-1 ring-black/60"
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </span>
              </button>
            </MagneticWrap>

            <AnimatePresence>
              {themeMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.96 }}
                  transition={{ duration: 0.16 }}
                  className="absolute right-0 mt-2 w-72 overflow-hidden rounded-2xl border border-[var(--border-glass-hover)] bg-[var(--bg-surface)]/95 p-2 shadow-2xl backdrop-blur-xl"
                >
                  <p className="px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                    Theme Vibe Switcher
                  </p>
                  <div className="space-y-1">
                    {PORTFOLIO_THEMES.map((theme) => {
                      const selected = theme.id === activeTheme;
                      return (
                        <button
                          key={theme.id}
                          type="button"
                          onClick={() => {
                            onChangeTheme(theme.id);
                            setThemeMenuOpen(false);
                          }}
                          className={[
                            "flex w-full items-center justify-between gap-3 rounded-xl px-2.5 py-2 text-left transition-colors",
                            selected
                              ? "border border-[rgba(var(--accent-primary-rgb),0.4)] bg-[rgba(var(--accent-primary-rgb),0.12)]"
                              : "border border-transparent hover:bg-white/[0.04]",
                          ].join(" ")}
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-semibold text-[var(--text-primary)]">
                                {theme.name}
                              </span>
                              {selected && (
                                <Check className="h-3.5 w-3.5 text-[var(--accent-tertiary)]" />
                              )}
                            </div>
                            <p className="truncate font-mono text-[10px] text-[var(--text-muted)]">
                              {theme.description}
                            </p>
                          </div>

                          <span className="flex shrink-0 items-center gap-1">
                            {theme.swatches.map((hex) => (
                              <span
                                key={hex}
                                className="h-3 w-3 rounded-full ring-1 ring-white/20"
                                style={{ backgroundColor: hex }}
                              />
                            ))}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <MagneticWrap strength={0.2}>
            <button
              type="button"
              onClick={onOpenResume}
              className="hidden items-center gap-1.5 rounded-xl border border-[var(--border-glass)] bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[rgba(var(--accent-tertiary-rgb),0.45)] hover:bg-[rgba(var(--accent-tertiary-rgb),0.1)] sm:inline-flex"
            >
              <FileText className="h-3.5 w-3.5 text-[var(--accent-tertiary)]" />
              <span>Resume</span>
            </button>
          </MagneticWrap>

          <button
            type="button"
            onClick={onOpenCommandMenu}
            className="inline-flex items-center gap-2 rounded-xl border border-[rgba(var(--accent-primary-rgb),0.38)] bg-[linear-gradient(90deg,rgba(var(--accent-primary-rgb),0.16),rgba(var(--accent-secondary-rgb),0.12))] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] transition-all hover:border-[rgba(var(--accent-primary-rgb),0.65)]"
          >
            <Command className="h-3.5 w-3.5 text-[var(--accent-secondary)]" />
            <span className="hidden xl:inline">Command Menu / Resume</span>
            <span className="xl:hidden">Menu</span>
            <kbd className="hidden rounded border border-white/15 bg-black/40 px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-secondary)] sm:inline-block">
              Ctrl K
            </kbd>
          </button>

          {/* Mobile menu toggle */}
          <button
            type="button"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-[var(--border-glass)] bg-white/[0.03] text-[var(--text-secondary)] lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile / Tablet Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-2 max-w-6xl rounded-2xl border border-[var(--border-glass-hover)] bg-[var(--bg-surface)]/95 p-3 shadow-2xl backdrop-blur-xl lg:hidden"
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
                        ? "border border-[rgba(var(--accent-primary-rgb),0.35)] bg-[rgba(var(--accent-primary-rgb),0.12)] text-[var(--text-primary)]"
                        : "text-[var(--text-muted)] hover:bg-white/[0.04]",
                    ].join(" ")}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]" />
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
                className="mt-1 flex items-center gap-2 rounded-xl border border-[var(--border-glass)] bg-white/[0.03] px-3 py-2.5 text-left text-sm font-medium text-[var(--text-primary)]"
              >
                <FileText className="h-4 w-4 text-[var(--accent-tertiary)]" />
                <span>Open Interactive Resume &amp; PDF</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
