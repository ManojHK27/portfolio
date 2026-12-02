"use client";

import React, { useEffect, useRef, useState } from "react";
import { CornerDownLeft, Sparkles, Terminal } from "lucide-react";
import { portfolioData, type ProjectItem } from "@/data/portfolio";
import { SpotlightCard } from "./SpotlightCard";

interface DeveloperTerminalProps {
  onOpenResume: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onSelectSkill: (skill: string) => void;
}

type TerminalCommand =
  | "whoami"
  | "skills"
  | "projects"
  | "resume"
  | "contact"
  | "help";

interface TerminalEntry {
  id: number;
  command: string;
  kind: TerminalCommand | "unknown";
}

const QUICK_COMMANDS: TerminalCommand[] = [
  "whoami",
  "skills",
  "projects",
  "resume",
  "contact",
];

/**
 * Interactive developer terminal widget with clickable command pills and live CLI input.
 */
export function DeveloperTerminal({
  onOpenResume,
  onSelectProject,
  onSelectSkill,
}: DeveloperTerminalProps) {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<TerminalEntry[]>([
    { id: 1, command: "whoami", kind: "whoami" },
  ]);
  const outputRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [history]);

  const executeCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === "clear" || cmd === "cls") {
      setHistory([]);
      setInput("");
      return;
    }

    const validCommands: TerminalCommand[] = [
      "whoami",
      "skills",
      "projects",
      "resume",
      "contact",
      "help",
    ];
    const kind: TerminalEntry["kind"] = validCommands.includes(
      cmd as TerminalCommand
    )
      ? (cmd as TerminalCommand)
      : "unknown";

    setHistory((prev) => [
      ...prev.slice(-6),
      { id: Date.now() + Math.random(), command: cmd, kind },
    ]);
    setInput("");

    if (cmd === "contact") {
      setTimeout(() => {
        document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
      }, 220);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeCommand(input);
  };

  const renderOutput = (entry: TerminalEntry) => {
    const { personal, education, skillGroups, projects } = portfolioData;

    switch (entry.kind) {
      case "whoami":
        return (
          <div className="space-y-2 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-semibold text-[var(--accent-primary)]">
                {personal.displayName}
              </span>
              <span className="rounded border border-[rgba(var(--accent-secondary-rgb),0.35)] bg-[rgba(var(--accent-secondary-rgb),0.12)] px-1.5 py-0.5 text-[10px] text-[var(--accent-secondary)]">
                {personal.role}
              </span>
            </div>
            <p className="text-[var(--text-secondary)]">
              {education[0].institution} · {education[0].scoreOrDetail} ·{" "}
              <span className="text-[var(--accent-tertiary)]">
                {education[0].periodOrStatus}
              </span>
            </p>
            <div className="flex flex-wrap gap-1.5 pt-0.5">
              <span className="rounded border border-[var(--border-glass)] bg-white/[0.03] px-2 py-0.5 text-[10px] text-[var(--text-muted)]">
                {personal.location}
              </span>
              <span className="rounded border border-[rgba(var(--accent-tertiary-rgb),0.3)] bg-[rgba(var(--accent-tertiary-rgb),0.1)] px-2 py-0.5 text-[10px] text-[var(--accent-tertiary)]">
                LeetCode DSA Practice
              </span>
            </div>
          </div>
        );

      case "skills":
        return (
          <div className="space-y-2 text-xs">
            {skillGroups.slice(0, 3).map((group) => (
              <div key={group.id}>
                <span className="text-[11px] font-semibold text-[var(--accent-secondary)]">
                  {group.title}:
                </span>
                <div className="mt-1 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <button
                      key={item.name}
                      type="button"
                      onClick={() => {
                        onSelectSkill(item.name);
                        document
                          .getElementById("projects")
                          ?.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="rounded border border-[rgba(var(--accent-tertiary-rgb),0.3)] bg-[rgba(var(--accent-tertiary-rgb),0.1)] px-2 py-0.5 text-[10px] text-[var(--accent-tertiary)] transition-colors hover:border-[rgba(var(--accent-primary-rgb),0.6)] hover:bg-[rgba(var(--accent-primary-rgb),0.15)] hover:text-[var(--text-primary)]"
                    >
                      {item.name}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        );

      case "projects":
        return (
          <div className="space-y-1.5 text-xs">
            <p className="text-[11px] text-[var(--text-muted)]">
              Click any project to inspect its architecture drawer:
            </p>
            {projects.map((project, idx) => (
              <button
                key={project.id}
                type="button"
                onClick={() => onSelectProject(project)}
                className="flex w-full items-center justify-between gap-2 rounded-lg border border-[var(--border-glass)] bg-white/[0.02] px-2.5 py-1.5 text-left transition-colors hover:border-[rgba(var(--accent-primary-rgb),0.45)] hover:bg-[rgba(var(--accent-primary-rgb),0.1)]"
              >
                <span className="truncate text-[var(--text-primary)]">
                  <span className="text-[var(--accent-primary)]">
                    0{idx + 1}.
                  </span>{" "}
                  {project.shortTitle}
                </span>
                <span className="shrink-0 rounded border border-[rgba(var(--accent-secondary-rgb),0.3)] bg-[rgba(var(--accent-secondary-rgb),0.1)] px-1.5 py-0.5 text-[10px] text-[var(--accent-secondary)]">
                  {project.techStack.slice(0, 2).join(" · ")}
                </span>
              </button>
            ))}
          </div>
        );

      case "resume":
        return (
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-[var(--text-secondary)]">
              Structured single-page resume &amp; PDF export ready.
            </span>
            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[rgba(var(--accent-primary-rgb),0.45)] bg-[rgba(var(--accent-primary-rgb),0.15)] px-2.5 py-1 text-[11px] font-semibold text-[var(--text-primary)] hover:bg-[rgba(var(--accent-primary-rgb),0.25)]"
            >
              <Sparkles className="h-3 w-3 text-[var(--accent-secondary)]" />
              <span>Open Resume Modal</span>
            </button>
          </div>
        );

      case "contact":
        return (
          <div className="space-y-1 text-xs">
            <p className="text-[var(--text-secondary)]">
              Email:{" "}
              <a
                href={`mailto:${personal.email}`}
                className="text-[var(--accent-secondary)] underline decoration-[rgba(var(--accent-secondary-rgb),0.45)] underline-offset-2"
              >
                {personal.email}
              </a>
            </p>
            <p className="text-[var(--text-secondary)]">
              Phone:{" "}
              <span className="text-[var(--text-primary)]">
                {personal.phone}
              </span>
            </p>
            <p className="text-[11px] text-[var(--accent-tertiary)]">
              ↳ Scrolled to #contact section
            </p>
          </div>
        );

      case "help":
        return (
          <p className="text-xs text-[var(--text-secondary)]">
            Available commands:{" "}
            <span className="text-[var(--accent-tertiary)]">
              whoami, skills, projects, resume, contact, clear
            </span>
          </p>
        );

      default:
        return (
          <p className="text-xs text-rose-300">
            Command not recognized: <code>{entry.command}</code>. Try{" "}
            <span className="text-[var(--accent-tertiary)]">whoami</span>,{" "}
            <span className="text-[var(--accent-tertiary)]">skills</span>,{" "}
            <span className="text-[var(--accent-tertiary)]">projects</span>,{" "}
            <span className="text-[var(--accent-tertiary)]">resume</span>, or{" "}
            <span className="text-[var(--accent-tertiary)]">contact</span>.
          </p>
        );
    }
  };

  return (
    <SpotlightCard
      className="p-0"
      tiltMaxDeg={3}
      onClick={() => inputRef.current?.focus()}
    >
      {/* Window Header */}
      <div className="flex items-center justify-between border-b border-[var(--border-glass)] bg-black/40 px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent-primary)]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent-secondary)]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent-tertiary)]" />
          </div>
          <span className="ml-2 inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--text-secondary)]">
            <Terminal className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
            manoj@bit-ise:~
          </span>
        </div>
        <span className="rounded-full border border-[rgba(var(--accent-tertiary-rgb),0.3)] bg-[rgba(var(--accent-tertiary-rgb),0.1)] px-2 py-0.5 font-mono text-[10px] text-[var(--accent-tertiary)]">
          interactive
        </span>
      </div>

      {/* Quick Command Pills */}
      <div className="flex flex-wrap items-center gap-1.5 border-b border-[var(--border-glass)] bg-black/25 px-4 py-2.5">
        <span className="mr-1 font-mono text-[10px] uppercase tracking-wider text-[var(--text-subtle)]">
          run:
        </span>
        {QUICK_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              executeCommand(cmd);
            }}
            className="rounded-md border border-[var(--border-glass)] bg-[var(--bg-surface-elevated)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)] transition-colors hover:border-[rgba(var(--accent-primary-rgb),0.5)] hover:bg-[rgba(var(--accent-primary-rgb),0.15)] hover:text-[var(--text-primary)]"
          >
            {cmd}
          </button>
        ))}
      </div>

      {/* Terminal Output Stream */}
      <div
        ref={outputRef}
        className="h-60 space-y-3 overflow-y-auto px-4 py-3.5 font-mono"
      >
        {history.length === 0 && (
          <p className="text-xs text-[var(--text-muted)]">
            Terminal cleared. Click a quick command or type{" "}
            <span className="text-[var(--accent-tertiary)]">help</span>.
          </p>
        )}
        {history.map((entry) => (
          <div key={entry.id} className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs">
              <span className="text-[var(--accent-tertiary)]">❯</span>
              <span className="text-[var(--text-primary)]">
                {entry.command}
              </span>
            </div>
            <div className="border-l border-[var(--border-glass-hover)] pl-3">
              {renderOutput(entry)}
            </div>
          </div>
        ))}
      </div>

      {/* Live CLI Input */}
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 border-t border-[var(--border-glass)] bg-black/45 px-4 py-2.5 font-mono"
      >
        <span className="text-xs text-[var(--accent-primary)]">$</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="type a command (whoami, skills, projects, resume, contact)..."
          aria-label="Interactive developer terminal command input"
          className="w-full bg-transparent text-xs text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] focus:outline-none"
        />
        <button
          type="submit"
          aria-label="Execute command"
          className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded border border-[var(--border-glass)] bg-white/[0.04] text-[var(--text-secondary)] hover:border-[rgba(var(--accent-primary-rgb),0.45)] hover:text-[var(--accent-primary)]"
        >
          <CornerDownLeft className="h-3 w-3" />
        </button>
      </form>
    </SpotlightCard>
  );
}
