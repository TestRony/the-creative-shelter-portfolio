"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import { siteConfig } from "@/content/site";
import { ShelterHouseIllustration } from "@/components/animals/ShelterHouseIllustration";
import { AnimalCharacter } from "@/components/animals/AnimalCharacter";
import { SleepingAnimal } from "@/components/animals/SleepingAnimal";
import { PeekingAnimal } from "@/components/animals/PeekingAnimal";
import { useMotionPreferences } from "@/components/providers/MotionPreferences";

const PAW_SECRETS = [
  "Psst: Try clicking any sleeping animal!",
  "Studio note: Typography first, treats second.",
  "Fun fact: Every room hides a curious resident.",
];

export function HeroSection() {
  const { effectiveReducedMotion } = useMotionPreferences();
  const [pawMessageIndex, setPawMessageIndex] = useState<number | null>(null);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({
        behavior: effectiveReducedMotion ? "auto" : "smooth",
      });
    }
  };

  const reveal = (delay: number) =>
    effectiveReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 0.6,
            delay,
            ease: [0.22, 1, 0.36, 1] as const,
          },
        };

  return (
    <section
      id="hero"
      data-section-theme="cream"
      className="relative flex min-h-screen flex-col justify-between overflow-x-clip bg-warm-cream px-5 pb-24 pt-28 text-charcoal sm:px-8 md:px-12 lg:pt-32"
    >
      {/* Subtle Decorative Editorial Grid Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-8 top-28 hidden h-48 w-48 rounded-full border border-dashed border-shelter-orange/30 lg:block"
      />

      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-between gap-10">
        {/* Top Tag & Handwritten Annotation */}
        <motion.div
          {...reveal(0.05)}
          className="flex flex-wrap items-center justify-between gap-4 border-b border-charcoal/10 pb-4"
        >
          <div className="flex items-center gap-3">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-shelter-orange" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-charcoal/70">
              {siteConfig.siteName} · Graphic Design Portfolio
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-hand text-xl font-semibold text-shelter-orange sm:text-2xl">
              {siteConfig.hero.handwrittenNote}
            </span>
            {/* Interactive Easter Egg Paw Print */}
            <button
              type="button"
              onClick={() =>
                setPawMessageIndex((prev) =>
                  prev === null ? 0 : (prev + 1) % PAW_SECRETS.length
                )
              }
              aria-label="Click decorative paw print for a playful shelter note"
              className="relative rounded-full p-1.5 text-charcoal/50 transition-colors hover:text-shelter-orange"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                <ellipse cx="12" cy="15.5" rx="4.2" ry="3.4" />
                <circle cx="7" cy="9.6" r="1.75" />
                <circle cx="10.4" cy="7.2" r="1.75" />
                <circle cx="14.2" cy="7.2" r="1.75" />
                <circle cx="17.2" cy="9.6" r="1.75" />
              </svg>
              {pawMessageIndex !== null && (
                <span
                  aria-live="polite"
                  className="absolute right-0 top-9 z-30 w-56 rounded-xl border border-charcoal/15 bg-pure-white px-3 py-2 text-left font-hand text-sm font-semibold text-charcoal shadow-lg"
                >
                  {PAW_SECRETS[pawMessageIndex]}
                </span>
              )}
            </button>
          </div>
        </motion.div>

        {/* Main Hero Composition: Oversized Typography + Shelter Illustration */}
        <div className="relative grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="relative z-10 lg:col-span-8">
            <div className="relative">
              {/* Small Animal Peeking from Behind the Top Letter */}
              <motion.div
                {...reveal(0.28)}
                className="pointer-events-auto absolute -top-9 left-3 z-20 hidden sm:block lg:-top-11"
              >
                <PeekingAnimal
                  species="rabbit"
                  tone="cream"
                  side="top"
                  note="Hi there!"
                  className="h-14 w-14 lg:h-16 lg:w-16"
                />
              </motion.div>

              <h1 className="font-display font-bold uppercase leading-[0.88] tracking-[-0.04em] text-charcoal [font-size:clamp(3.15rem,9.6vw,9.1rem)]">
                <motion.span {...reveal(0.1)} className="block">
                  {siteConfig.hero.headlineLine1}
                </motion.span>
                <motion.span
                  {...reveal(0.2)}
                  className="block text-outline-charcoal"
                >
                  {siteConfig.hero.headlineLine2}
                </motion.span>
              </h1>
            </div>

            <motion.p
              {...reveal(0.32)}
              className="mt-7 max-w-xl text-base leading-relaxed text-charcoal/85 sm:text-lg md:text-xl"
            >
              {siteConfig.designer.heroIntro}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              {...reveal(0.4)}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <button
                type="button"
                onClick={() => scrollToSection("rooms")}
                className="group inline-flex items-center gap-3 rounded-full bg-shelter-orange px-7 py-3.5 font-display text-sm font-bold tracking-wide text-charcoal transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] sm:text-base"
              >
                <span>{siteConfig.hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection("about")}
                className="inline-flex items-center gap-2 rounded-full border border-charcoal/25 bg-transparent px-6 py-3.5 font-display text-sm font-semibold text-charcoal transition-colors hover:border-charcoal hover:bg-charcoal hover:text-warm-cream sm:text-base"
              >
                <span>{siteConfig.hero.secondaryCta}</span>
                <ArrowDownRight className="h-4 w-4" />
              </button>
            </motion.div>
          </div>

          {/* Right Column: Original Shelter House + Sitting Cat */}
          <motion.div
            {...reveal(0.25)}
            className="relative flex flex-col items-center lg:col-span-4 lg:items-end"
          >
            <div className="relative w-full max-w-[320px]">
              {/* Handwritten shelter caption */}
              <span className="font-hand absolute -left-2 top-3 -rotate-6 text-lg font-semibold text-shelter-orange">
                door&apos;s open →
              </span>

              <ShelterHouseIllustration className="w-full" />

              {/* Playful cat sitting near the shelter steps */}
              <motion.div
                initial={
                  effectiveReducedMotion ? undefined : { opacity: 0, x: 28 }
                }
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.65, delay: 0.42, ease: "easeOut" }}
                className="absolute -bottom-3 -left-4 sm:-left-6"
              >
                <AnimalCharacter
                  species="cat"
                  behavior="curious"
                  tone="cream"
                  lookDirection="left"
                  className="h-20 w-24 sm:h-24 sm:w-28"
                />
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Row: Sleeping Dog + Dangling Tail / Paw Scroll Indicator */}
        <motion.div
          {...reveal(0.5)}
          className="mt-4 flex flex-wrap items-end justify-between gap-6 border-t border-charcoal/10 pt-5"
        >
          <div className="flex items-center gap-3">
            <SleepingAnimal
              species="dog"
              tone="cream"
              className="h-20 w-24"
              wakeNote="Ready to explore!"
              stretchNote="Tail wagging!"
            />
            <span className="font-hand text-base text-charcoal/70 sm:text-lg">
              Shh... hover or tap the dog to say hi.
            </span>
          </div>

          <button
            type="button"
            onClick={() => scrollToSection("about")}
            aria-label="Scroll down to About Me section"
            className="group flex items-center gap-3 text-left"
          >
            <div className="flex flex-col items-end">
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-charcoal/65">
                Scroll to enter
              </span>
              <span className="font-hand text-base text-shelter-orange">
                follow the paw prints
              </span>
            </div>
            <div className="relative flex h-12 w-8 items-center justify-center rounded-full border border-charcoal/25 transition-colors group-hover:border-shelter-orange">
              <motion.svg
                viewBox="0 0 20 28"
                className="h-6 w-4 text-charcoal group-hover:text-shelter-orange"
                animate={
                  effectiveReducedMotion ? undefined : { y: [0, 5, 0] }
                }
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                fill="currentColor"
              >
                {/* Minimal paw/tail drop */}
                <path
                  d="M10 3 V17"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  fill="none"
                />
                <circle cx="10" cy="22" r="2.6" />
                <circle cx="6.2" cy="19.5" r="1.2" />
                <circle cx="13.8" cy="19.5" r="1.2" />
              </motion.svg>
            </div>
          </button>
        </motion.div>
      </div>

      {/* Organic Boundary Curve into Dark Charcoal About Section */}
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
            d="M0,36 C280,78 520,2 840,38 C1100,68 1290,26 1440,12 L1440,72 L0,72 Z"
            fill="#202020"
          />
        </svg>
      </div>
    </section>
  );
}
