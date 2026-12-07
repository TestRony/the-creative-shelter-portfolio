"use client";

import React, { useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  Send,
  ArrowUpRight,
} from "lucide-react";
import { siteConfig } from "@/content/site";
import {
  AnimalCharacter,
  type AnimalBehavior,
} from "@/components/animals/AnimalCharacter";

type CatCompanionState = "sleeping" | "awake" | "typing" | "excited" | "celebrating";

interface FormStatus {
  type: "idle" | "submitting" | "success" | "error" | "not_configured";
  message?: string;
}

export function ContactSection() {
  const { contact, socials } = siteConfig;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState(contact.projectTypes[0]);
  const [budget, setBudget] = useState(contact.budgetRanges[0]);
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const [catState, setCatState] = useState<CatCompanionState>("sleeping");
  const [status, setStatus] = useState<FormStatus>({ type: "idle" });

  const catBehavior: AnimalBehavior =
    catState === "sleeping"
      ? "sleeping"
      : catState === "awake"
        ? "waking"
        : catState === "typing"
          ? "curious"
          : "celebrating";

  const catHint =
    catState === "sleeping"
      ? "Asleep beside the inbox..."
      : catState === "awake"
        ? "Oh! Someone's at the door."
        : catState === "typing"
          ? "Reading along curiously..."
          : catState === "excited"
            ? "Ready to deliver!"
            : "Message delivered safely!";

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `[The Creative Shelter] ${projectType} inquiry from ${name || "Visitor"}`
    );
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nProject Type: ${projectType}\nBudget: ${budget}\n\n${message}`
    );
    return `mailto:${contact.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus({
        type: "error",
        message: "Please fill in your name, email address, and a short message.",
      });
      return;
    }

    setStatus({ type: "submitting" });
    setCatState("excited");

    const publicEndpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;
    const isStaticExport = process.env.NEXT_PUBLIC_STATIC_EXPORT === "true";

    if (isStaticExport && !publicEndpoint) {
      setStatus({
        type: "not_configured",
        message:
          "This site is hosted as a static GitHub Pages portfolio. Use the email button below to send your message directly, or configure NEXT_PUBLIC_CONTACT_ENDPOINT (e.g., Formspree) in GitHub Secrets.",
      });
      setCatState("awake");
      return;
    }

    try {
      const response = await fetch(publicEndpoint || "/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          projectType,
          budget,
          message: message.trim(),
          website: honeypot,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        code?: string;
        message?: string;
      };

      if (response.ok && data.ok !== false) {
        setStatus({
          type: "success",
          message: contact.successMessage,
        });
        setCatState("celebrating");
        setName("");
        setEmail("");
        setMessage("");
        return;
      }

      if (response.status === 503 && data.code === "NOT_CONFIGURED") {
        setStatus({
          type: "not_configured",
          message:
            data.message ||
            "Direct form delivery is not configured on this server yet. Use the email fallback below to send your note right away.",
        });
        setCatState("awake");
        return;
      }

      setStatus({
        type: "error",
        message:
          data.message ||
          "Something went wrong sending your note. Please try again or email directly.",
      });
      setCatState("awake");
    } catch {
      setStatus({
        type: "error",
        message:
          "Network error while sending your message. Please try again or use the direct email link.",
      });
      setCatState("awake");
    }
  };

  return (
    <section
      id="contact"
      data-section-theme="charcoal"
      className="relative bg-charcoal px-5 pb-28 pt-24 text-warm-cream sm:px-8 md:px-12 lg:pt-32"
    >
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-warm-cream/10 pb-10 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <span className="font-hand text-xl font-semibold text-shelter-orange">
              05 · Say Hello
            </span>
            <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-warm-cream sm:text-5xl md:text-6xl lg:text-7xl">
              {contact.headline}
            </h2>
          </div>
          <span
            aria-hidden="true"
            className="font-display text-6xl font-bold leading-none text-outline-cream opacity-25 sm:text-8xl"
          >
            05
          </span>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Supporting Copy, Interactive Cat Companion & Socials */}
          <div className="flex flex-col justify-between gap-10 lg:col-span-5">
            <div>
              <h3 className="font-display text-2xl font-bold text-shelter-orange">
                {contact.supportingHeadline}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-warm-cream/85 sm:text-lg">
                {contact.supportingCopy}
              </p>

              {/* Interactive Sleeping Cat Companion beside Form */}
              <div className="mt-8 flex items-center gap-4 rounded-2xl border border-warm-cream/12 bg-soft-black p-5">
                <div className="relative shrink-0">
                  {catState === "sleeping" && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-2 right-2 font-hand text-sm font-bold text-shelter-orange"
                    >
                      <span className="animate-zzz-1 inline-block">z</span>
                      <span className="animate-zzz-2 ml-0.5 inline-block text-xs">
                        Z
                      </span>
                    </span>
                  )}
                  <AnimalCharacter
                    species="cat"
                    behavior={catBehavior}
                    tone="charcoal"
                    lookDirection={catState === "typing" ? "right" : "center"}
                    className="h-24 w-28"
                  />
                </div>
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-warm-grey">
                    Inbox Companion
                  </span>
                  <p className="mt-1 font-hand text-xl text-shelter-orange">
                    {catHint}
                  </p>
                </div>
              </div>
            </div>

            {/* Direct Contact & Social Links */}
            <div className="space-y-4 border-t border-warm-cream/10 pt-6">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-warm-grey">
                  Direct Email
                </span>
                <a
                  href={`mailto:${contact.email}`}
                  className="mt-1.5 flex items-center gap-2 font-display text-lg font-bold text-warm-cream transition-colors hover:text-shelter-orange"
                >
                  <Mail className="h-4 w-4 text-shelter-orange" />
                  <span>{contact.email}</span>
                </a>
              </div>

              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-warm-grey">
                  Elsewhere
                </span>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {socials
                    .filter((s) => s.platform !== "mail")
                    .map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-warm-cream/20 bg-soft-black px-4 py-2 text-xs font-semibold text-warm-cream transition-colors hover:border-shelter-orange hover:text-shelter-orange"
                      >
                        <span>{social.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-warm-cream/12 bg-soft-black p-6 sm:p-8"
            >
              {/* Honeypot anti-spam trap (hidden from real users) */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="shelter-website">Website</label>
                <input
                  id="shelter-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-warm-grey"
                  >
                    Your Name <span className="text-shelter-orange">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onFocus={() => setCatState("awake")}
                    onChange={(e) => {
                      setName(e.target.value);
                      setCatState("typing");
                    }}
                    onBlur={() => {
                      if (!name && !email && !message) setCatState("sleeping");
                    }}
                    placeholder="Alex Rivera"
                    className="mt-2 w-full rounded-xl border border-warm-cream/15 bg-charcoal px-4 py-3 text-sm text-warm-cream placeholder:text-warm-grey/50 focus:border-shelter-orange focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-warm-grey"
                  >
                    Email Address <span className="text-shelter-orange">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onFocus={() => setCatState("awake")}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setCatState("typing");
                    }}
                    placeholder="you@studio.com"
                    className="mt-2 w-full rounded-xl border border-warm-cream/15 bg-charcoal px-4 py-3 text-sm text-warm-cream placeholder:text-warm-grey/50 focus:border-shelter-orange focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-project-type"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-warm-grey"
                  >
                    Project Type
                  </label>
                  <select
                    id="contact-project-type"
                    name="projectType"
                    value={projectType}
                    onFocus={() => setCatState("awake")}
                    onChange={(e) => {
                      setProjectType(e.target.value);
                      setCatState("typing");
                    }}
                    className="mt-2 w-full rounded-xl border border-warm-cream/15 bg-charcoal px-4 py-3 text-sm text-warm-cream focus:border-shelter-orange focus:outline-none"
                  >
                    {contact.projectTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-budget"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-warm-grey"
                  >
                    Budget Range (Optional)
                  </label>
                  <select
                    id="contact-budget"
                    name="budget"
                    value={budget}
                    onFocus={() => setCatState("awake")}
                    onChange={(e) => setBudget(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-warm-cream/15 bg-charcoal px-4 py-3 text-sm text-warm-cream focus:border-shelter-orange focus:outline-none"
                  >
                    {contact.budgetRanges.map((range) => (
                      <option key={range} value={range}>
                        {range}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold uppercase tracking-[0.14em] text-warm-grey"
                >
                  Your Message <span className="text-shelter-orange">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={5}
                  value={message}
                  onFocus={() => setCatState("awake")}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    setCatState("typing");
                  }}
                  placeholder="Tell me a bit about your idea, timeline, or project..."
                  className="mt-2 w-full resize-y rounded-xl border border-warm-cream/15 bg-charcoal px-4 py-3 text-sm text-warm-cream placeholder:text-warm-grey/50 focus:border-shelter-orange focus:outline-none"
                />
              </div>

              {/* Feedback Banners */}
              {status.type === "success" && (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-3 rounded-xl border border-shelter-orange/50 bg-shelter-orange/15 p-4 text-sm text-warm-cream"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-shelter-orange" />
                  <div>
                    <p className="font-display font-bold">{status.message}</p>
                    <p className="mt-0.5 text-xs text-warm-cream/80">
                      Thank you for reaching out — the shelter team will respond
                      soon.
                    </p>
                  </div>
                </div>
              )}

              {status.type === "error" && (
                <div
                  role="alert"
                  className="mt-5 flex items-start gap-3 rounded-xl border border-red-400/50 bg-red-950/40 p-4 text-sm text-warm-cream"
                >
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-400" />
                  <p>{status.message}</p>
                </div>
              )}

              {status.type === "not_configured" && (
                <div
                  role="status"
                  className="mt-5 space-y-3 rounded-xl border border-shelter-orange/45 bg-charcoal p-4 text-sm text-warm-cream"
                >
                  <div className="flex items-start gap-3">
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-shelter-orange" />
                    <div>
                      <p className="font-display font-bold text-shelter-orange">
                        Email delivery service not configured yet
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-warm-grey">
                        {status.message}
                      </p>
                    </div>
                  </div>
                  <a
                    href={buildMailtoHref()}
                    className="inline-flex items-center gap-2 rounded-full bg-shelter-orange px-4 py-2 font-display text-xs font-bold text-charcoal transition-transform hover:scale-[1.02]"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>Send via Your Email App Instead</span>
                  </a>
                </div>
              )}

              {/* Submit Button */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={status.type === "submitting"}
                  onMouseEnter={() => {
                    if (status.type !== "submitting") setCatState("excited");
                  }}
                  onMouseLeave={() => {
                    if (status.type !== "submitting" && status.type !== "success")
                      setCatState("awake");
                  }}
                  className="inline-flex items-center gap-2.5 rounded-full bg-shelter-orange px-7 py-3.5 font-display text-sm font-bold text-charcoal transition-transform hover:scale-[1.03] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {status.type === "submitting" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Walking to the mailbox...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="h-4 w-4" />
                    </>
                  )}
                </button>

                <a
                  href={`mailto:${contact.email}`}
                  className="text-xs font-medium text-warm-grey underline decoration-warm-grey/40 underline-offset-4 hover:text-shelter-orange"
                >
                  Or open email directly
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Organic Boundary Curve into Shelter Orange Footer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-px left-0 right-0 w-full overflow-hidden leading-none"
      >
        <svg
          viewBox="0 0 1440 72"
          preserveAspectRatio="none"
          className="h-10 w-full sm:h-14"
        >
          <path
            d="M0,26 C360,68 720,4 1080,44 C1260,64 1360,34 1440,22 L1440,72 L0,72 Z"
            fill="#FF7A30"
          />
        </svg>
      </div>
    </section>
  );
}
