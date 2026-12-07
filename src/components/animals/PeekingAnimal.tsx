"use client";

import React, { useState } from "react";
import type { AnimalSpecies } from "@/content/projects";
import { AnimalCharacter, type SurfaceTone } from "./AnimalCharacter";

interface PeekingAnimalProps {
  species: AnimalSpecies;
  tone?: SurfaceTone;
  side?: "left" | "right" | "top";
  note?: string;
  className?: string;
}

export function PeekingAnimal({
  species,
  tone = "cream",
  side = "right",
  note,
  className = "w-20 h-20",
}: PeekingAnimalProps) {
  const [curious, setCurious] = useState(false);

  const rotation =
    side === "left"
      ? "rotate-12"
      : side === "right"
        ? "-rotate-12"
        : "rotate-0";

  return (
    <div
      onMouseEnter={() => setCurious(true)}
      onMouseLeave={() => setCurious(false)}
      className={`relative inline-flex items-center justify-center transition-transform duration-300 ease-out ${rotation} ${
        curious ? "scale-110 -translate-y-1" : ""
      }`}
      aria-hidden="true"
    >
      {curious && note && (
        <span className="pointer-events-none absolute -top-6 whitespace-nowrap rounded-full border border-shelter-orange/40 bg-warm-cream px-2.5 py-0.5 font-hand text-xs font-semibold text-charcoal shadow-sm">
          {note}
        </span>
      )}
      <AnimalCharacter
        species={species}
        behavior={curious ? "celebrating" : "peeking"}
        tone={tone}
        className={className}
      />
    </div>
  );
}
