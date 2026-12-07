"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, Check, Copy } from "lucide-react";
import type { ShelterProject } from "@/content/projects";
import { ProjectArtwork } from "@/components/projects/ProjectArtwork";
import { AnimalCharacter } from "@/components/animals/AnimalCharacter";
import { useRoomTransition } from "@/components/transition/RoomTransitionContext";
import { useMotionPreferences } from "@/components/providers/MotionPreferences";

interface ProjectCaseStudyProps {
  project: ShelterProject;
  prevProject: ShelterProject;
  nextProject: ShelterProject;
}

export function ProjectCaseStudy({
  project,
  prevProject,
  nextProject,
}: ProjectCaseStudyProps) {
  const { effectiveReducedMotion } = useMotionPreferences();
  const { navigateWithRoomTransition } = useRoomTransition();
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [compareSplit, setCompareSplit] = useState(55);

  const handleCopySwatch = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      window.setTimeout(() => setCopiedHex(null), 1600);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleRoomNav = (
    e: React.MouseEvent<HTMLAnchorElement>,
    target: ShelterProject
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    navigateWithRoomTransition(`/rooms/${target.slug}`, {
      roomNumber: target.roomNumber,
      roomName: target.roomName,
    });
  };

  return (
    <article
      data-section-theme="cream"
      className="bg-warm-cream pb-24 pt-28 text-charcoal sm:pt-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 md:px-12">
        {/* Top Breadcrumb + Back to Shelter */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-charcoal/12 pb-6">
          <Link
            href="/#rooms"
            className="group inline-flex items-center gap-2 rounded-full border border-charcoal/20 bg-pure-white px-4 py-2 font-display text-xs font-bold text-charcoal transition-colors hover:border-shelter-orange hover:bg-shelter-orange"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
            <span>Back to Shelter</span>
          </Link>

          <div className="flex items-center gap-3">
            <span className="rounded-full bg-charcoal px-3 py-1 font-display text-xs font-bold tracking-wider text-warm-cream">
              ROOM {project.roomNumber} · {project.roomName.toUpperCase()}
            </span>
            <AnimalCharacter
              species={project.animal}
              behavior="curious"
              tone="cream"
              className="h-10 w-12"
            />
          </div>
        </div>

        {/* 1–5. Editorial Title & Project Metadata */}
        <header className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <span className="font-hand text-xl font-bold text-shelter-orange">
              {project.category}
            </span>
            <h1 className="mt-2 font-display text-4xl font-bold leading-[0.95] tracking-tight text-charcoal sm:text-6xl lg:text-7xl">
              {project.title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-charcoal/80">
              {project.overview}
            </p>
          </div>

          <dl className="grid grid-cols-2 gap-5 self-end rounded-2xl border border-charcoal/12 bg-pure-white/80 p-6 lg:col-span-4">
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-charcoal/55">
                Client / Brand
              </dt>
              <dd className="mt-1 font-display text-sm font-bold text-charcoal">
                {project.client}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-charcoal/55">
                Year
              </dt>
              <dd className="mt-1 font-display text-sm font-bold text-charcoal">
                {project.year}
              </dd>
            </div>
            <div className="col-span-2 border-t border-charcoal/10 pt-4">
              <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-charcoal/55">
                Designer&apos;s Role
              </dt>
              <dd className="mt-1 font-display text-sm font-bold text-charcoal">
                {project.role}
              </dd>
            </div>
          </dl>
        </header>

        {/* 14. Full-Width Hero Project Artwork */}
        <motion.div
          initial={effectiveReducedMotion ? undefined : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="mt-12 overflow-hidden rounded-2xl border border-charcoal/15 bg-charcoal shadow-[0_24px_60px_rgba(32,32,32,0.1)]"
        >
          <div className="aspect-[16/9] w-full">
            <ProjectArtwork project={project} variant="hero" />
          </div>
        </motion.div>

        {/* 7–9. Brief, Challenge & Creative Concept */}
        <section className="mt-16 grid grid-cols-1 gap-8 border-b border-charcoal/12 pb-16 md:grid-cols-3">
          <div className="rounded-2xl border border-charcoal/10 bg-pure-white/75 p-6">
            <span className="font-hand text-lg font-bold text-shelter-orange">
              01 · Creative Brief
            </span>
            <h2 className="mt-1 font-display text-xl font-bold text-charcoal">
              The Assignment
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-charcoal/80">
              {project.brief}
            </p>
          </div>

          <div className="rounded-2xl border border-charcoal/10 bg-pure-white/75 p-6">
            <span className="font-hand text-lg font-bold text-shelter-orange">
              02 · Design Challenge
            </span>
            <h2 className="mt-1 font-display text-xl font-bold text-charcoal">
              The Tension
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-charcoal/80">
              {project.challenge}
            </p>
          </div>

          <div className="rounded-2xl border border-shelter-orange/35 bg-pure-white p-6">
            <span className="font-hand text-lg font-bold text-shelter-orange">
              03 · Creative Concept
            </span>
            <h2 className="mt-1 font-display text-xl font-bold text-charcoal">
              The Big Idea
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-charcoal/85">
              {project.concept}
            </p>
          </div>
        </section>

        {/* 10. Design Process */}
        <section className="mt-16 border-b border-charcoal/12 pb-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-hand text-xl font-bold text-shelter-orange">
                Step by Step
              </span>
              <h2 className="mt-1 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Design Process
              </h2>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {project.process.map((step) => (
              <div
                key={step.phase}
                className="rounded-2xl border border-charcoal/12 bg-pure-white/80 p-6"
              >
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-shelter-orange">
                  {step.phase}
                </span>
                <h3 className="mt-2 font-display text-xl font-bold text-charcoal">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-charcoal/80">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 11 & 12. Moodboard + Typography & Colour Exploration */}
        <section className="mt-16 grid grid-cols-1 gap-10 border-b border-charcoal/12 pb-16 lg:grid-cols-12">
          {/* Moodboard */}
          <div className="rounded-2xl border border-charcoal/12 bg-charcoal p-7 text-warm-cream lg:col-span-5">
            <span className="font-hand text-xl text-shelter-orange">
              Visual Compass
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold">Moodboard</h2>
            <p className="mt-2 text-xs leading-relaxed text-warm-grey">
              Tactile materials, historical cues, and visual references that
              shaped the room&apos;s atmosphere.
            </p>

            <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {project.moodboardNotes.map((note, idx) => (
                <li
                  key={note}
                  className="flex items-center gap-3 rounded-xl border border-warm-cream/10 bg-soft-black px-4 py-3 text-sm"
                >
                  <span className="font-display text-xs font-bold text-shelter-orange">
                    0{idx + 1}
                  </span>
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Typography & Color Swatches */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-7">
            <div className="rounded-2xl border border-charcoal/12 bg-pure-white p-7">
              <span className="font-hand text-xl font-bold text-shelter-orange">
                Typography Exploration
              </span>
              <div className="mt-3 flex flex-wrap items-baseline justify-between gap-4 border-b border-charcoal/10 pb-4">
                <p className="font-display text-2xl font-bold">
                  {project.typography.displayFont} +{" "}
                  {project.typography.bodyFont}
                </p>
                <span className="text-xs font-semibold uppercase tracking-wider text-charcoal/60">
                  Specimen
                </span>
              </div>
              <p className="mt-4 font-display text-2xl font-bold tracking-tight text-charcoal sm:text-3xl">
                {project.typography.specimenLine}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/75">
                {project.typography.rationale}
              </p>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-charcoal/60">
                Colour System (click a swatch to copy hex)
              </h3>
              <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {project.palette.map((swatch) => (
                  <button
                    key={swatch.hex}
                    type="button"
                    onClick={() => handleCopySwatch(swatch.hex)}
                    className="group flex flex-col overflow-hidden rounded-xl border border-charcoal/15 bg-pure-white text-left transition-transform hover:-translate-y-0.5"
                  >
                    <span
                      className="h-16 w-full border-b border-charcoal/10"
                      style={{ backgroundColor: swatch.hex }}
                    />
                    <span className="p-3">
                      <span className="flex items-center justify-between font-display text-xs font-bold text-charcoal">
                        <span>{swatch.hex}</span>
                        {copiedHex === swatch.hex ? (
                          <Check className="h-3.5 w-3.5 text-shelter-orange" />
                        ) : (
                          <Copy className="h-3 w-3 opacity-45 group-hover:opacity-100" />
                        )}
                      </span>
                      <span className="mt-0.5 block text-[11px] font-medium text-charcoal/70">
                        {swatch.name}
                      </span>
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 14b. Interactive Split Mockup Comparison (Concept Blueprint vs Finished Showcase) */}
        <section className="mt-16 border-b border-charcoal/12 pb-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-hand text-xl font-bold text-shelter-orange">
                Interactive Inspection
              </span>
              <h2 className="mt-1 font-display text-3xl font-bold tracking-tight">
                Grid Structure vs. Final Presentation
              </h2>
            </div>
            <label className="flex items-center gap-3 text-xs font-semibold uppercase tracking-wider text-charcoal/70">
              <span>Split ({compareSplit}%)</span>
              <input
                type="range"
                min={10}
                max={90}
                value={compareSplit}
                onChange={(e) => setCompareSplit(Number(e.target.value))}
                aria-label="Adjust comparison split between structural wireframe and finished artwork"
                className="accent-shelter-orange"
              />
            </label>
          </div>

          <div className="relative mt-6 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-charcoal/15 bg-soft-black">
            {/* Base layer: Finished artwork */}
            <div className="absolute inset-0">
              <ProjectArtwork project={project} variant="hero" />
            </div>

            {/* Clipped overlay: Swiss architectural wireframe blueprint */}
            <div
              className="absolute inset-0 bg-warm-cream"
              style={{ clipPath: `inset(0 ${100 - compareSplit}% 0 0)` }}
            >
              <div className="flex h-full w-full flex-col justify-between p-6 sm:p-10">
                <div className="flex items-center justify-between border-b border-dashed border-charcoal/30 pb-3 text-xs font-mono text-charcoal/70">
                  <span>GRID BLUEPRINT · {project.roomName.toUpperCase()}</span>
                  <span>12-COLUMN SWISS SYSTEM</span>
                </div>
                <div className="grid flex-1 grid-cols-6 gap-3 py-6">
                  {Array.from({ length: 6 }).map((_, col) => (
                    <div
                      key={col}
                      className="flex flex-col justify-end border border-dashed border-shelter-orange/45 bg-shelter-orange/5 p-2 font-mono text-[10px] text-charcoal/60"
                    >
                      COL 0{col + 1}
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-between border-t border-dashed border-charcoal/30 pt-3 text-xs font-mono text-charcoal/70">
                  <span>TYPOGRAPHY: {project.typography.displayFont}</span>
                  <span>MARGINS: 24PX / 48PX</span>
                </div>
              </div>
            </div>

            {/* Divider line */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 w-0.5 bg-shelter-orange"
              style={{ left: `${compareSplit}%` }}
            >
              <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-charcoal bg-shelter-orange px-2 py-0.5 text-[10px] font-bold text-charcoal">
                ⇄
              </span>
            </div>
          </div>
        </section>

        {/* 13 & 15. Final Deliverables & Outcome */}
        <section className="mt-16 grid grid-cols-1 gap-8 border-b border-charcoal/12 pb-16 md:grid-cols-2">
          <div className="rounded-2xl border border-charcoal/12 bg-pure-white/80 p-7">
            <span className="font-hand text-xl font-bold text-shelter-orange">
              Delivered Craft
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold">
              Final Deliverables
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-charcoal/85">
              {project.deliverables.map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <span className="h-2 w-2 rounded-full bg-shelter-orange" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-charcoal/12 bg-charcoal p-7 text-warm-cream">
            <span className="font-hand text-xl text-shelter-orange">
              Result &amp; Notes
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold">Outcome</h2>
            <p className="mt-4 text-sm leading-relaxed text-warm-cream/85">
              {project.outcome}
            </p>
            {project.isPlaceholder && (
              <p className="mt-4 rounded-xl border border-warm-cream/15 bg-soft-black px-3.5 py-2.5 text-xs text-warm-grey">
                Edit this room in{" "}
                <code className="text-warm-cream">src/content/projects.ts</code>{" "}
                and supply your real imagery to turn this placeholder room into
                a live client case study.
              </p>
            )}
          </div>
        </section>

        {/* 16 & 17. Previous / Next Shelter Rooms Navigation */}
        <nav
          aria-label="Adjacent shelter rooms"
          className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2"
        >
          <Link
            href={`/rooms/${prevProject.slug}`}
            onClick={(e) => handleRoomNav(e, prevProject)}
            className="group flex items-center justify-between rounded-2xl border border-charcoal/15 bg-pure-white/80 p-6 transition-all hover:-translate-y-0.5 hover:border-shelter-orange"
          >
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-charcoal/55">
                <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
                Previous Room ({prevProject.roomNumber})
              </span>
              <p className="mt-1 font-display text-xl font-bold text-charcoal group-hover:text-shelter-orange">
                {prevProject.roomName}
              </p>
              <p className="text-xs text-charcoal/70">{prevProject.title}</p>
            </div>
          </Link>

          <Link
            href={`/rooms/${nextProject.slug}`}
            onClick={(e) => handleRoomNav(e, nextProject)}
            className="group flex items-center justify-between rounded-2xl border border-charcoal/15 bg-pure-white/80 p-6 text-right transition-all hover:-translate-y-0.5 hover:border-shelter-orange"
          >
            <div className="ml-auto">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-charcoal/55">
                Next Room ({nextProject.roomNumber})
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </span>
              <p className="mt-1 font-display text-xl font-bold text-charcoal group-hover:text-shelter-orange">
                {nextProject.roomName}
              </p>
              <p className="text-xs text-charcoal/70">{nextProject.title}</p>
            </div>
          </Link>
        </nav>
      </div>
    </article>
  );
}
