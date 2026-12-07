"use client";

import React from "react";
import { shelterProjects } from "@/content/projects";
import { ShelterRoom } from "@/components/projects/ShelterRoom";
import { PeekingAnimal } from "@/components/animals/PeekingAnimal";

export function FeaturedRoomsSection() {
  return (
    <section
      id="rooms"
      data-section-theme="cream"
      className="relative bg-warm-cream px-5 pb-28 pt-24 text-charcoal sm:px-8 md:px-12 lg:pt-32"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-charcoal/12 pb-10 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="font-hand text-xl font-semibold text-shelter-orange">
                02 · The Shelter Rooms
              </span>
              <span className="rounded-full border border-charcoal/15 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-charcoal/65">
                {shelterProjects.length} Open Doors
              </span>
            </div>

            <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-charcoal sm:text-5xl md:text-6xl lg:text-7xl">
              Every idea deserves a home.
            </h2>

            <p className="mt-4 text-base leading-relaxed text-charcoal/80 sm:text-lg">
              Take a walk through the shelter. Behind every door is a different
              creative story.
            </p>
          </div>

          <div className="flex items-center gap-4 self-start md:self-end">
            <PeekingAnimal
              species="bird"
              tone="cream"
              side="left"
              note="Pick any door!"
              className="h-16 w-16"
            />
            <span
              aria-hidden="true"
              className="font-display text-6xl font-bold leading-none text-outline-charcoal opacity-25 sm:text-8xl"
            >
              02
            </span>
          </div>
        </div>

        {/* Corridor Grid of Shelter Rooms */}
        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-10">
          {shelterProjects.map((project, index) => (
            <ShelterRoom key={project.slug} project={project} index={index} />
          ))}
        </div>
      </div>

      {/* Organic Boundary Curve into Dark Charcoal Care Centre */}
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
            d="M0,44 C260,4 580,68 920,28 C1160,0 1320,40 1440,28 L1440,72 L0,72 Z"
            fill="#202020"
          />
        </svg>
      </div>
    </section>
  );
}
