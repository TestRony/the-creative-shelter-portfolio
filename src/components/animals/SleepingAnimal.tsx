"use client";

import React, { useEffect, useRef, useState } from "react";
import type { AnimalSpecies } from "@/content/projects";
import { AnimalCharacter, type SurfaceTone } from "./AnimalCharacter";
import { useMotionPreferences } from "@/components/providers/MotionPreferences";

interface SleepingAnimalProps {
  species: AnimalSpecies;
  tone?: SurfaceTone;
  className?: string;
  wakeNote?: string;
  stretchNote?: string;
}

export function SleepingAnimal({
  species,
  tone = "cream",
  className = "w-28 h-24",
  wakeNote = "Woke up!",
  stretchNote = "Big stretch!",
}: SleepingAnimalProps) {
  const { effectiveReducedMotion, isTabActive } = useMotionPreferences();
  const containerRef = useRef<HTMLButtonElement | null>(null);
  const [inView, setInView] = useState(true);
  const [state, setState] = useState<"sleeping" | "waking" | "celebrating">(
    "sleeping"
  );
  const [caption, setCaption] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        setInView(entries[0]?.isIntersecting ?? true);
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleWake = () => {
    setState("waking");
    setCaption(wakeNote);
  };

  const handleSleep = () => {
    setState("sleeping");
    setCaption(null);
  };

  const handleClickStretch = () => {
    setState("celebrating");
    setCaption(stretchNote);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setState("waking");
      setCaption(null);
    }, 1500);
  };

  const pauseAnimations = !inView || !isTabActive || effectiveReducedMotion;

  return (
    <button
      ref={containerRef}
      type="button"
      onMouseEnter={handleWake}
      onMouseLeave={handleSleep}
      onFocus={handleWake}
      onBlur={handleSleep}
      onClick={handleClickStretch}
      aria-label={`Interactive sleeping ${species}. Activate to wake or stretch it.`}
      className={`group relative inline-flex flex-col items-center rounded-2xl p-1 transition-transform duration-300 focus-visible:outline-none ${
        state === "celebrating" ? "-translate-y-1.5 scale-105" : ""
      } ${pauseAnimations ? "animations-paused" : ""}`}
    >
      {/* Floating Zzz while sleeping */}
      {state === "sleeping" && !effectiveReducedMotion && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-2 right-2 font-hand text-sm font-bold text-shelter-orange"
        >
          <span className="animate-zzz-1 inline-block">z</span>
          <span className="animate-zzz-2 ml-0.5 inline-block text-xs">Z</span>
        </span>
      )}

      {/* Playful whisper on wake / stretch */}
      {caption && (
        <span
          aria-live="polite"
          className="pointer-events-none absolute -top-6 whitespace-nowrap rounded-full bg-shelter-orange px-2.5 py-0.5 font-hand text-sm font-semibold text-charcoal shadow-sm"
        >
          {caption}
        </span>
      )}

      <AnimalCharacter
        species={species}
        behavior={state}
        tone={tone}
        className={className}
      />
    </button>
  );
}
