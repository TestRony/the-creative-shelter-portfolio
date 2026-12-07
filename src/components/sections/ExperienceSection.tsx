"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { experienceEntries } from "@/content/experience";
import { AnimalCharacter } from "@/components/animals/AnimalCharacter";
import { useMotionPreferences } from "@/components/providers/MotionPreferences";

const PAW_COUNT = 14;

export function ExperienceSection() {
  const { effectiveReducedMotion } = useMotionPreferences();
  const timelineRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 70%"],
  });

  const walkerTop = useTransform(scrollYProgress, [0, 1], ["4%", "92%"]);

  return (
    <section
      id="experience"
      data-section-theme="cream"
      className="relative bg-warm-cream px-5 pb-28 pt-24 text-charcoal sm:px-8 md:px-12 lg:pt-32"
    >
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-charcoal/12 pb-10 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="font-hand text-xl font-semibold text-shelter-orange">
              04 · The Shelter&apos;s Story
            </span>
            <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-charcoal sm:text-5xl md:text-6xl lg:text-7xl">
              The journey so far.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-charcoal/80 sm:text-lg">
              Every step along the path taught a new craft — from print
              production desks to building entire brand worlds.
            </p>
          </div>

          <span
            aria-hidden="true"
            className="font-display text-6xl font-bold leading-none text-outline-charcoal opacity-25 sm:text-8xl"
          >
            04
          </span>
        </div>

        {/* Editable Placeholder Note */}
        <div className="mt-8 rounded-xl border border-charcoal/15 bg-muted-cream/45 px-4 py-3 text-xs leading-relaxed text-charcoal/80">
          <strong className="font-semibold text-charcoal">
            Editable Placeholder History:
          </strong>{" "}
          The sample entries below illustrate the timeline layout. Replace them
          with your verified employment history in{" "}
          <code className="rounded bg-warm-cream px-1.5 py-0.5 text-charcoal">
            src/content/experience.ts
          </code>
          .
        </div>

        {/* Paw-Print Trail Timeline */}
        <div ref={timelineRef} className="relative mt-14">
          {/* Vertical Paw-Print Track (left rail on mobile, centered-left rail on desktop) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 left-4 top-4 w-8 md:left-10"
          >
            {/* Dashed path guide */}
            <div className="absolute bottom-0 left-1/2 top-0 w-px -translate-x-1/2 border-l border-dashed border-charcoal/20" />

            {/* Sequential Paw Prints along the path */}
            <div className="flex h-full flex-col justify-between py-2">
              {Array.from({ length: PAW_COUNT }).map((_, i) => (
                <motion.div
                  key={i}
                  initial={
                    effectiveReducedMotion ? { opacity: 0.7 } : { opacity: 0.15 }
                  }
                  whileInView={{ opacity: 0.85 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.35, delay: 0.05 }}
                  className={`flex justify-center ${
                    i % 2 === 0 ? "-translate-x-1.5 -rotate-12" : "translate-x-1.5 rotate-12"
                  }`}
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4 text-shelter-orange"
                    fill="currentColor"
                  >
                    <ellipse cx="12" cy="15.5" rx="4.2" ry="3.4" />
                    <circle cx="7" cy="9.6" r="1.75" />
                    <circle cx="10.4" cy="7.2" r="1.75" />
                    <circle cx="14.2" cy="7.2" r="1.75" />
                    <circle cx="17.2" cy="9.6" r="1.75" />
                  </svg>
                </motion.div>
              ))}
            </div>

            {/* Small Illustrated Animal Following the Trail */}
            {!effectiveReducedMotion && (
              <motion.div
                style={{ top: walkerTop }}
                className="absolute -left-3 z-10 hidden md:block"
              >
                <AnimalCharacter
                  species="dog"
                  behavior="walking"
                  tone="cream"
                  className="h-12 w-14 drop-shadow-sm"
                />
              </motion.div>
            )}
          </div>

          {/* Experience Entries */}
          <div className="space-y-10 pl-14 md:pl-28">
            {experienceEntries.map((entry, idx) => (
              <motion.article
                key={entry.id}
                initial={
                  effectiveReducedMotion
                    ? { opacity: 1 }
                    : { opacity: 0, y: 22 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                className={`relative rounded-2xl border p-6 transition-colors sm:p-8 ${
                  entry.isMilestone
                    ? "border-shelter-orange/45 bg-pure-white shadow-[0_14px_40px_rgba(255,122,48,0.08)]"
                    : "border-charcoal/12 bg-pure-white/70"
                }`}
              >
                {/* Orange Milestone Marker Dot */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[46px] top-8 h-3.5 w-3.5 rounded-full border-2 border-warm-cream md:-left-[78px] ${
                    entry.isMilestone ? "bg-shelter-orange scale-125" : "bg-charcoal"
                  }`}
                />

                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-charcoal/10 pb-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-charcoal px-3 py-0.5 text-xs font-semibold text-warm-cream">
                        {entry.period}
                      </span>
                      <span className="text-xs font-medium text-charcoal/60">
                        {entry.location}
                      </span>
                      {entry.isMilestone && (
                        <span className="rounded-full bg-shelter-orange/20 px-2.5 py-0.5 font-hand text-sm font-bold text-charcoal">
                          Milestone
                        </span>
                      )}
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-bold text-charcoal">
                      {entry.designation}
                    </h3>
                    <p className="mt-0.5 font-medium text-shelter-orange">
                      {entry.company}
                    </p>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-charcoal/55">
                      Responsibilities
                    </h4>
                    <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-charcoal/80">
                      {entry.responsibilities.map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-charcoal/40" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-charcoal/55">
                      Selected Highlights
                    </h4>
                    <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-charcoal/80">
                      {entry.highlights.map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-shelter-orange" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {entry.relatedProjectSlug && entry.relatedProjectLabel && (
                      <Link
                        href={`/rooms/${entry.relatedProjectSlug}`}
                        className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-charcoal underline decoration-shelter-orange decoration-2 underline-offset-4 transition-colors hover:text-shelter-orange"
                      >
                        <span>{entry.relatedProjectLabel}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>

      {/* Organic Boundary Curve into Dark Charcoal Contact Section */}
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
            d="M0,40 C300,8 650,68 980,22 C1210,0 1350,36 1440,26 L1440,72 L0,72 Z"
            fill="#202020"
          />
        </svg>
      </div>
    </section>
  );
}
