"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import type { AnimalSpecies } from "@/content/projects";
import { AnimalCharacter, type SurfaceTone } from "./AnimalCharacter";
import { useMotionPreferences } from "@/components/providers/MotionPreferences";

interface WalkingAnimalProps {
  species: AnimalSpecies;
  tone?: SurfaceTone;
  durationSeconds?: number;
  className?: string;
}

/**
 * Contained horizontal stroll zone for decorative animals.
 * Pauses off-screen, on inactive browser tabs, and disables in reduced-motion mode.
 */
export function WalkingAnimal({
  species,
  tone = "cream",
  durationSeconds = 18,
  className = "",
}: WalkingAnimalProps) {
  const { effectiveReducedMotion, isTabActive } = useMotionPreferences();
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = trackRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => setInView(entries[0]?.isIntersecting ?? false),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const shouldAnimate = inView && isTabActive && !effectiveReducedMotion;

  return (
    <div
      ref={trackRef}
      aria-hidden="true"
      className={`pointer-events-none relative h-14 w-full overflow-hidden ${className}`}
    >
      {/* Subtle ground line */}
      <div
        className={`absolute bottom-2 left-0 right-0 h-px ${
          tone === "charcoal" ? "bg-muted-cream/15" : "bg-charcoal/15"
        }`}
      />
      {shouldAnimate ? (
        <motion.div
          className="absolute bottom-1 left-0"
          initial={{ x: "-10%" }}
          animate={{ x: "108%" }}
          transition={{
            duration: durationSeconds,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <AnimalCharacter
            species={species}
            behavior="walking"
            tone={tone}
            lookDirection="right"
            className="h-14 w-16"
          />
        </motion.div>
      ) : (
        <div className="absolute bottom-1 left-6">
          <AnimalCharacter
            species={species}
            behavior="curious"
            tone={tone}
            lookDirection="right"
            className="h-14 w-16"
          />
        </div>
      )}
    </div>
  );
}
