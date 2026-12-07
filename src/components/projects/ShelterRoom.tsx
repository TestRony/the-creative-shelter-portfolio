"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { DoorStyle, ShelterProject } from "@/content/projects";
import { AnimalCharacter } from "@/components/animals/AnimalCharacter";
import { ProjectArtwork } from "@/components/projects/ProjectArtwork";
import { useRoomTransition } from "@/components/transition/RoomTransitionContext";

function RoomDoorSilhouette({ style }: { style: DoorStyle }) {
  switch (style) {
    case "arch":
      return (
        <svg viewBox="0 0 100 32" className="h-6 w-20 text-charcoal/25" fill="none">
          <path d="M8 30 V16 A42 42 0 0 1 92 16 V30" stroke="currentColor" strokeWidth="2" />
        </svg>
      );
    case "grid":
      return (
        <svg viewBox="0 0 100 32" className="h-6 w-20 text-charcoal/25" fill="none">
          <rect x="10" y="4" width="80" height="24" stroke="currentColor" strokeWidth="1.8" />
          <path d="M36 4 V28 M64 4 V28 M10 16 H90" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    case "capsule":
      return (
        <svg viewBox="0 0 100 32" className="h-6 w-20 text-charcoal/25" fill="none">
          <rect x="14" y="4" width="72" height="24" rx="12" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="50" cy="16" r="5" fill="#FF7A30" fillOpacity="0.6" />
        </svg>
      );
    case "gable":
      return (
        <svg viewBox="0 0 100 32" className="h-6 w-20 text-charcoal/25" fill="none">
          <path d="M8 28 L50 4 L92 28" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        </svg>
      );
    case "monolith":
      return (
        <svg viewBox="0 0 100 32" className="h-6 w-20 text-charcoal/25" fill="none">
          <path d="M16 28 V6 H84 V28" stroke="currentColor" strokeWidth="2.2" />
          <path d="M26 14 H74" stroke="#FF7A30" strokeWidth="2" />
        </svg>
      );
    case "skylight":
      return (
        <svg viewBox="0 0 100 32" className="h-6 w-20 text-charcoal/25" fill="none">
          <path d="M12 28 L24 6 H76 L88 28 Z" stroke="currentColor" strokeWidth="1.8" />
          <path d="M50 6 V28" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
  }
}

export function ShelterRoom({
  project,
  index,
}: {
  project: ShelterProject;
  index: number;
}) {
  const [isHovered, setIsHovered] = useState(false);
  const { navigateWithRoomTransition } = useRoomTransition();

  const href = `/rooms/${project.slug}`;

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // Allow cmd/ctrl/middle-click to open natively in new tab
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    navigateWithRoomTransition(href, {
      roomNumber: project.roomNumber,
      roomName: project.roomName,
    });
  };

  //Distinct architectural frame rounding by door style while preserving clean grid harmony
  const frameShapeClass =
    project.doorStyle === "arch"
      ? "rounded-t-[110px] rounded-b-2xl"
      : project.doorStyle === "capsule"
        ? "rounded-[40px]"
        : project.doorStyle === "gable"
          ? "rounded-t-[28px] rounded-b-xl"
          : "rounded-2xl";

  return (
    <article
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`group relative flex flex-col justify-between border border-charcoal/12 bg-pure-white/75 p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-charcoal/35 hover:bg-pure-white hover:shadow-[0_22px_50px_rgba(32,32,32,0.09)] sm:p-6 ${frameShapeClass}`}
    >
      {/* Top Room Header Plaque */}
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center rounded-full bg-charcoal px-2.5 py-0.5 font-display text-[11px] font-bold tracking-wider text-warm-cream">
              ROOM {project.roomNumber}
            </span>
            <span className="text-xs font-medium text-charcoal/60">
              {project.year}
            </span>
          </div>
          <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-charcoal transition-colors group-hover:text-shelter-orange">
            {project.roomName}
          </h3>
        </div>

        <RoomDoorSilhouette style={project.doorStyle} />
      </div>

      {/* Interactive Architectural Portal + Project Artwork */}
      <Link
        href={href}
        onClick={handleClick}
        onFocus={() => setIsHovered(true)}
        onBlur={() => setIsHovered(false)}
        aria-label={`Enter ${project.roomName}: ${project.title} (${project.category})`}
        className="relative block overflow-hidden rounded-xl border border-charcoal/15 bg-charcoal"
      >
        <div className="relative aspect-[16/11] w-full overflow-hidden">
          <div
            className={`h-full w-full transition-transform duration-500 ease-out ${
              isHovered ? "scale-[1.04]" : "scale-100"
            }`}
          >
            <ProjectArtwork project={project} variant="card" />
          </div>

          {/* Subtle Side Door Leaf that slides ajar on hover without obscuring artwork */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-y-0 left-0 flex w-8 items-center justify-end border-r border-charcoal/20 bg-shelter-orange/95 pr-1.5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isHovered ? "-translate-x-5" : "translate-x-0"
            }`}
          >
            {/* Interactive Door Handle */}
            <span className="h-4 w-1.5 rounded-full bg-charcoal" />
          </div>
        </div>

        {/* Hover Handwritten Curiosity Annotation */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute right-3 top-3 rounded-full border border-charcoal/15 bg-warm-cream px-3 py-0.5 font-hand text-sm font-bold text-charcoal shadow-sm transition-all duration-200 ${
            isHovered
              ? "translate-y-0 opacity-100"
              : "-translate-y-1 opacity-0"
          }`}
        >
          {project.curiousNote}
        </span>
      </Link>

      {/* Project Info & Resident Animal */}
      <div className="mt-5 flex flex-1 flex-col justify-between gap-5">
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="font-display text-lg font-bold text-charcoal">
              {project.title}
            </p>
            <span className="text-xs font-semibold uppercase tracking-wider text-shelter-orange">
              {project.category.split("&")[0].trim()}
            </span>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-charcoal/75">
            {project.shortDescription}
          </p>
        </div>

        {/* Bottom Row: Resident Animal Peeking + Enter Room CTA */}
        <div className="flex items-end justify-between border-t border-charcoal/10 pt-4">
          <div className="flex items-center gap-2.5">
            <div
              className={`transition-transform duration-300 ${
                isHovered ? "-translate-y-1 scale-105" : ""
              }`}
            >
              <AnimalCharacter
                species={project.animal}
                behavior={isHovered ? "celebrating" : "sleeping"}
                tone="cream"
                className="h-12 w-14"
              />
            </div>
            <div className="leading-tight">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-charcoal/50">
                Resident #{index + 1}
              </p>
              <p className="font-hand text-base font-semibold text-charcoal/85">
                {project.animalName}
              </p>
            </div>
          </div>

          <Link
            href={href}
            onClick={handleClick}
            className="inline-flex items-center gap-1.5 rounded-full border border-charcoal/20 bg-warm-cream px-4 py-2 font-display text-xs font-bold text-charcoal transition-colors group-hover:border-shelter-orange group-hover:bg-shelter-orange"
          >
            <span>View Project</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
