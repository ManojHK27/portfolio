"use client";

import React, { useState } from "react";
import { Check, Copy, Mail, MapPin, Phone, Send } from "lucide-react";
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

/**
 * Contact section with one-click email copy and validated client-side contact form.
 */
export function ContactSection({ onShowToast }: ContactSectionProps) {
  const { personal } = portfolioData;

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedPreview, setSubmittedPreview] = useState<{
    name: string;
    mailtoHref: string;
  } | null>(null);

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      onShowToast("Please fix the highlighted form fields.", "error");
      return;
    }

    const encodedSubject = encodeURIComponent(
      subject.trim() || `Portfolio Inquiry from ${name.trim()}`
    );
    const encodedBody = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    const mailtoHref = `mailto:${personal.email}?subject=${encodedSubject}&body=${encodedBody}`;

    setSubmittedPreview({
      name: name.trim(),
      mailtoHref,
    });

    onShowToast("Message validated! Ready to send via your email client.");
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
  };

  return (
    <section id="contact" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <MotionReveal>
          <div className="mb-10">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-primary)]">
              04 / Get In Touch
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Let&apos;s Connect
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[var(--text-muted)]">
              Open to software engineering internships, hackathon teams, and
              open-source collaboration.
            </p>
          </div>
        </MotionReveal>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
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

                {/* One-click Copy Email Card */}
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
                          ? "border-[rgba(var(--accent-tertiary-rgb),0.55)] bg-[rgba(var(--accent-tertiary-rgb),0.2)] text-[var(--accent-tertiary)]"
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
                    className="mt-2 block break-all font-mono text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent-secondary)]"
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

          {/* Interactive Contact Form */}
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
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors({ ...errors, name: undefined });
                      }}
                      placeholder="Your name"
                      className={[
                        "w-full rounded-xl border bg-black/40 px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] focus:outline-none focus:ring-2",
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
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors({ ...errors, email: undefined });
                      }}
                      placeholder="you@example.com"
                      className={[
                        "w-full rounded-xl border bg-black/40 px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] focus:outline-none focus:ring-2",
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
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Internship opportunity / Project collaboration"
                    className="w-full rounded-xl border border-[var(--border-glass)] bg-black/40 px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] focus:border-[rgba(var(--accent-primary-rgb),0.55)] focus:outline-none focus:ring-2 focus:ring-[rgba(var(--accent-primary-rgb),0.2)]"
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
                    rows={4}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message)
                        setErrors({ ...errors, message: undefined });
                    }}
                    placeholder="Tell me about the role, project, or hackathon..."
                    className={[
                      "w-full resize-none rounded-xl border bg-black/40 px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] focus:outline-none focus:ring-2",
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
                  <button
                    type="submit"
                    className="animate-brand-gradient inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold text-[#0A090D] shadow-[0_0_24px_-4px_rgba(var(--accent-primary-rgb),0.5)] transition-transform hover:-translate-y-0.5"
                  >
                    <Send className="h-4 w-4" />
                    <span>Send Message</span>
                  </button>

                  <span className="font-mono text-[11px] text-[var(--text-subtle)]">
                    Client-side validated · No external API dependency
                  </span>
                </div>

                {submittedPreview && (
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[rgba(var(--accent-tertiary-rgb),0.4)] bg-[rgba(var(--accent-tertiary-rgb),0.1)] p-3.5 text-xs text-[var(--text-primary)]">
                    <span>
                      Thanks, <strong>{submittedPreview.name}</strong>! Your
                      message is formatted and ready.
                    </span>
                    <a
                      href={submittedPreview.mailtoHref}
                      className="rounded-lg border border-[rgba(var(--accent-tertiary-rgb),0.45)] bg-[rgba(var(--accent-tertiary-rgb),0.18)] px-3 py-1.5 font-mono text-[11px] font-semibold text-[var(--accent-tertiary)] hover:bg-[rgba(var(--accent-tertiary-rgb),0.28)]"
                    >
                      Open in Email App →
                    </a>
                  </div>
                )}
              </form>
            </SpotlightCard>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
