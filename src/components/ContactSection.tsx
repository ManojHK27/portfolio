"use client";

import React, { useState } from "react";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { MagneticWrap } from "./MagneticButton";
import { MotionReveal } from "./MotionReveal";
import { SpotlightCard } from "./SpotlightCard";

interface ContactSectionProps {
  onShowToast: (message: string, variant?: "success" | "error") => void;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

type SubmitState =
  | { status: "idle" }
  | { status: "success"; text: string }
  | { status: "error"; text: string; mailtoHref: string };

const FORMSPREE_ENDPOINT = "https://formspree.io/f/xppdvbar";

/**
 * Contact section with one-click email copy, clickable mailto link,
 * and Formspree-backed validated contact form.
 */
export function ContactSection({ onShowToast }: ContactSectionProps) {
  const { personal } = portfolioData;

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<SubmitState>({
    status: "idle",
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopiedEmail(true);
      onShowToast(`Copied ${personal.email} to clipboard`);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      onShowToast(`Email: ${personal.email}`, "success");
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = "Please enter your name (at least 2 characters).";
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (message.trim().length < 10) {
      next.message = "Please enter a message (at least 10 characters).";
    }
    return next;
  };

  const buildMailtoHref = () => {
    const encodedSubject = encodeURIComponent(
      subject.trim() || `Portfolio Inquiry from ${name.trim() || "Visitor"}`
    );
    const encodedBody = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    return `mailto:${personal.email}?subject=${encodedSubject}&body=${encodedBody}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      onShowToast("Please fix the highlighted form fields.", "error");
      return;
    }

    setIsSubmitting(true);
    setSubmitState({ status: "idle" });

    const payloadMessage = subject.trim()
      ? `Subject: ${subject.trim()}\n\n${message.trim()}`
      : message.trim();

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: payloadMessage,
        }),
      });

      if (response.ok) {
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
        setSubmitState({
          status: "success",
          text: "Message sent! I'll get back to you soon.",
        });
        onShowToast("Message sent! I'll get back to you soon.");
      } else {
        const mailtoHref = buildMailtoHref();
        setSubmitState({
          status: "error",
          text: "Unable to send via form right now. Please email me directly:",
          mailtoHref,
        });
        onShowToast(
          "Could not submit form. You can use the direct email link.",
          "error"
        );
      }
    } catch {
      const mailtoHref = buildMailtoHref();
      setSubmitState({
        status: "error",
        text: "Network error while sending. Please email me directly:",
        mailtoHref,
      });
      onShowToast(
        "Network error. Fallback email link is ready below.",
        "error"
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="nexus-divider mb-14" />

        <div className="nexus-glass-card relative overflow-hidden rounded-3xl border border-[var(--border-glass)] p-6 sm:p-10 lg:p-14">
          {/* Subtle Ambient Cyan & Violet Spotlight Orbs */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -left-16 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(var(--accent-primary-rgb),0.16),transparent_70%)] blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -bottom-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(var(--accent-secondary-rgb),0.16),transparent_70%)] blur-3xl"
          />

          <MotionReveal>
            <div className="relative z-10 mb-10 text-center">
              <p className="font-mono text-xs tracking-[0.22em] uppercase text-[var(--accent-primary)]">
                06 // Direct Link
              </p>
              <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
                Let&apos;s Build Something Impactful
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                Open to software engineering internships, hackathon teams, and
                full-stack or AI engineering collaborations.
              </p>
            </div>
          </MotionReveal>

          <div className="relative z-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Direct Contact Info + One-Click Copy Email */}
          <MotionReveal className="lg:col-span-5" delay={0.05}>
            <SpotlightCard className="flex h-full flex-col justify-between p-6 sm:p-7">
              <div>
                <h3 className="text-lg font-semibold text-[var(--text-primary)]">
                  Direct Channels
                </h3>
                <p className="mt-1.5 text-sm text-[var(--text-muted)]">
                  Reach out directly via email, phone, or developer profiles.
                </p>

                {/* Clickable Mailto + One-Click Copy Email Card */}
                <div className="mt-6 rounded-xl border border-[rgba(var(--accent-primary-rgb),0.3)] bg-[linear-gradient(135deg,rgba(var(--accent-primary-rgb),0.12),rgba(var(--accent-secondary-rgb),0.06))] p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--accent-secondary)]">
                      <Mail className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                      Primary Email
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className={[
                        "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-[11px] font-medium transition-all",
                        copiedEmail
                          ? "border-emerald-400/55 bg-emerald-400/20 text-emerald-300"
                          : "border-[rgba(var(--accent-primary-rgb),0.4)] bg-black/40 text-[var(--text-primary)] hover:bg-[rgba(var(--accent-primary-rgb),0.18)]",
                      ].join(" ")}
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3 w-3" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy Email</span>
                        </>
                      )}
                    </button>
                  </div>
                  <a
                    href={`mailto:${personal.email}`}
                    className="mt-2 inline-block break-all font-mono text-sm font-medium text-[var(--text-primary)] underline decoration-[rgba(var(--accent-secondary-rgb),0.45)] underline-offset-4 transition-colors hover:text-[var(--accent-secondary)]"
                  >
                    {personal.email}
                  </a>
                </div>

                {/* Other contact details */}
                <div className="mt-4 space-y-3">
                  <a
                    href={`tel:${personal.phone.replace(/\s+/g, "")}`}
                    className="flex items-center gap-3 rounded-xl border border-[var(--border-glass)] bg-black/30 p-3.5 text-sm text-[var(--text-secondary)] transition-colors hover:border-[var(--border-glass-hover)] hover:text-[var(--text-primary)]"
                  >
                    <Phone className="h-4 w-4 text-[var(--accent-secondary)]" />
                    <span className="font-mono text-xs sm:text-sm">
                      {personal.phone}
                    </span>
                  </a>

                  <div className="flex items-center gap-3 rounded-xl border border-[var(--border-glass)] bg-black/30 p-3.5 text-sm text-[var(--text-secondary)]">
                    <MapPin className="h-4 w-4 text-[var(--accent-tertiary)]" />
                    <span>{personal.location}</span>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-6 grid grid-cols-2 gap-3 border-t border-[var(--border-glass)] pt-5">
                <MagneticWrap className="w-full" strength={0.22}>
                  <a
                    href={personal.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--border-glass)] bg-white/[0.03] px-3 py-2.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[rgba(var(--accent-primary-rgb),0.45)] hover:text-[var(--accent-secondary)]"
                  >
                    <GithubIcon className="h-4 w-4 text-[var(--accent-primary)]" />
                    <span>GitHub</span>
                  </a>
                </MagneticWrap>
                <MagneticWrap className="w-full" strength={0.22}>
                  <a
                    href={personal.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--border-glass)] bg-white/[0.03] px-3 py-2.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[rgba(var(--accent-tertiary-rgb),0.45)] hover:text-[var(--accent-tertiary)]"
                  >
                    <LinkedinIcon className="h-4 w-4 text-[var(--accent-tertiary)]" />
                    <span>LinkedIn</span>
                  </a>
                </MagneticWrap>
              </div>
            </SpotlightCard>
          </MotionReveal>

          {/* Interactive Formspree Contact Form */}
          <MotionReveal className="lg:col-span-7" delay={0.1}>
            <SpotlightCard className="p-6 sm:p-7">
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block font-mono text-xs text-[var(--text-secondary)]"
                    >
                      Name *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={name}
                      disabled={isSubmitting}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors({ ...errors, name: undefined });
                      }}
                      placeholder="Your name"
                      className={[
                        "w-full rounded-xl border bg-black/40 px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] focus:outline-none focus:ring-2 disabled:opacity-60",
                        errors.name
                          ? "border-rose-400/60 focus:ring-rose-400/30"
                          : "border-[var(--border-glass)] focus:border-[rgba(var(--accent-primary-rgb),0.55)] focus:ring-[rgba(var(--accent-primary-rgb),0.2)]",
                      ].join(" ")}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-rose-400">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block font-mono text-xs text-[var(--text-secondary)]"
                    >
                      Email *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={email}
                      disabled={isSubmitting}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors({ ...errors, email: undefined });
                      }}
                      placeholder="you@example.com"
                      className={[
                        "w-full rounded-xl border bg-black/40 px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] focus:outline-none focus:ring-2 disabled:opacity-60",
                        errors.email
                          ? "border-rose-400/60 focus:ring-rose-400/30"
                          : "border-[var(--border-glass)] focus:border-[rgba(var(--accent-primary-rgb),0.55)] focus:ring-[rgba(var(--accent-primary-rgb),0.2)]",
                      ].join(" ")}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-rose-400">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block font-mono text-xs text-[var(--text-secondary)]"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={subject}
                    disabled={isSubmitting}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Internship opportunity / Project collaboration"
                    className="w-full rounded-xl border border-[var(--border-glass)] bg-black/40 px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] focus:border-[rgba(var(--accent-primary-rgb),0.55)] focus:outline-none focus:ring-2 focus:ring-[rgba(var(--accent-primary-rgb),0.2)] disabled:opacity-60"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block font-mono text-xs text-[var(--text-secondary)]"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={message}
                    disabled={isSubmitting}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message)
                        setErrors({ ...errors, message: undefined });
                    }}
                    placeholder="Tell me about the role, project, or hackathon..."
                    className={[
                      "w-full resize-none rounded-xl border bg-black/40 px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] focus:outline-none focus:ring-2 disabled:opacity-60",
                      errors.message
                        ? "border-rose-400/60 focus:ring-rose-400/30"
                        : "border-[var(--border-glass)] focus:border-[rgba(var(--accent-primary-rgb),0.55)] focus:ring-[rgba(var(--accent-primary-rgb),0.2)]",
                    ].join(" ")}
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-rose-400">{errors.message}</p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <MagneticWrap strength={0.22}>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-nexus-primary inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-75"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <Send className="h-3.5 w-3.5" />
                          <span>Send Message</span>
                        </>
                      )}
                    </button>
                  </MagneticWrap>

                  <span className="font-mono text-[11px] text-[var(--text-subtle)]">
                    Direct delivery to {personal.email}
                  </span>
                </div>

                {submitState.status === "success" && (
                  <div
                    role="status"
                    className="mt-3 flex items-center gap-2.5 rounded-xl border border-emerald-400/45 bg-emerald-500/15 p-3.5 text-xs font-medium text-emerald-300"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{submitState.text}</span>
                  </div>
                )}

                {submitState.status === "error" && (
                  <div
                    role="alert"
                    className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-rose-400/45 bg-rose-500/12 p-3.5 text-xs text-rose-200"
                  >
                    <div className="flex items-center gap-2">
                      <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
                      <span>{submitState.text}</span>
                    </div>
                    <a
                      href={submitState.mailtoHref}
                      className="rounded-lg border border-rose-400/40 bg-rose-500/20 px-3 py-1.5 font-mono text-[11px] font-semibold text-rose-100 underline underline-offset-2 hover:bg-rose-500/30"
                    >
                      {personal.email} →
                    </a>
                  </div>
                )}
              </form>
            </SpotlightCard>
          </MotionReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
