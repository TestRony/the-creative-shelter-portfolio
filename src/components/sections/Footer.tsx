"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { ArrowUp } from "lucide-react";
import { siteConfig } from "@/content/site";
import { ShelterLogoMark } from "@/components/animals/ShelterHouseIllustration";
import { AnimalCharacter } from "@/components/animals/AnimalCharacter";
import { SleepingAnimal } from "@/components/animals/SleepingAnimal";
import { useMotionPreferences } from "@/components/providers/MotionPreferences";

export function Footer() {
  const { effectiveReducedMotion, isTabActive } = useMotionPreferences();
  const [watcherAwake, setWatcherAwake] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: effectiveReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <footer
      id="footer"
      data-section-theme="orange"
      className="relative overflow-hidden bg-shelter-orange px-5 pb-8 pt-20 text-charcoal sm:px-8 md:px-12"
    >
      {/* Occasional Bird Carrying a Heart Easter Egg */}
      {!effectiveReducedMotion && isTabActive && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-6 hidden items-center gap-1 md:flex"
          initial={{ x: "-10vw" }}
          animate={{ x: "110vw" }}
          transition={{
            duration: 24,
            repeat: Infinity,
            repeatDelay: 8,
            ease: "linear",
          }}
        >
          <AnimalCharacter
            species="bird"
            behavior="walking"
            tone="orange"
            className="h-10 w-12"
          />
          <svg viewBox="0 0 18 18" className="h-4 w-4 -ml-2 mt-1">
            <path
              d="M9 15.5S2.5 11.4 2.5 6.8A3.6 3.6 0 0 1 9 4.5a3.6 3.6 0 0 1 6.5 2.3C15.5 11.4 9 15.5 9 15.5z"
              fill="#FFF5E6"
              stroke="#202020"
              strokeWidth="1.4"
            />
          </svg>
        </motion.div>
      )}

      <div className="mx-auto max-w-6xl">
        {/* Top Row: Closing Headline & Back to Top */}
        <div className="flex flex-col justify-between gap-8 border-b border-charcoal/20 pb-10 md:flex-row md:items-end">
          <div>
            <span className="font-hand text-2xl font-bold text-charcoal">
              Shelter Closed for the Night
            </span>
            <div className="mt-3 flex items-center gap-3">
              <ShelterLogoMark className="h-10 w-10 text-charcoal" />
              <div>
                <p className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                  {siteConfig.siteName}
                </p>
                <p className="text-sm font-medium text-charcoal/85">
                  {siteConfig.tagline}
                </p>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top of the shelter"
            className="group inline-flex items-center gap-3 self-start rounded-full bg-charcoal px-6 py-3.5 font-display text-sm font-bold text-warm-cream transition-transform hover:scale-[1.03] active:scale-[0.98] md:self-auto"
          >
            {/* Tiny paw print icon */}
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="h-4 w-4 text-shelter-orange"
              fill="currentColor"
            >
              <ellipse cx="12" cy="15.5" rx="4.2" ry="3.4" />
              <circle cx="7" cy="9.6" r="1.75" />
              <circle cx="10.4" cy="7.2" r="1.75" />
              <circle cx="14.2" cy="7.2" r="1.75" />
              <circle cx="17.2" cy="9.6" r="1.75" />
            </svg>
            <span>Back to Top</span>
            <ArrowUp className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>

        {/* Middle Row: Personal Note + Socials */}
        <div className="mt-8 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <p className="font-hand text-xl font-semibold text-charcoal sm:text-2xl">
            {siteConfig.footer.note}
          </p>

          <nav aria-label="Footer social links" className="flex flex-wrap gap-3">
            {siteConfig.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.platform === "mail" ? undefined : "_blank"}
                rel={
                  social.platform === "mail" ? undefined : "noopener noreferrer"
                }
                className="rounded-full border border-charcoal/25 bg-warm-cream/85 px-4 py-1.5 text-xs font-bold text-charcoal transition-colors hover:bg-charcoal hover:text-warm-cream"
              >
                {social.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Sleeping Animals Resting Along Lower Boundary */}
        <div
          onMouseEnter={() => setWatcherAwake(true)}
          onMouseLeave={() => setWatcherAwake(false)}
          className="mt-10 flex flex-wrap items-end justify-between gap-4 border-b border-charcoal/20 pb-4"
        >
          <div className="flex flex-wrap items-end gap-2 sm:gap-5">
            <SleepingAnimal
              species="cat"
              tone="orange"
              className="h-16 w-20"
              wakeNote="Night watch!"
              stretchNote="Purring..."
            />
            <SleepingAnimal
              species="dog"
              tone="orange"
              className="h-16 w-20"
              wakeNote="Still awake!"
              stretchNote="Good boy!"
            />
            <div className="hidden sm:block">
              <SleepingAnimal
                species="rabbit"
                tone="orange"
                className="h-16 w-20"
                wakeNote="Twitch!"
                stretchNote="Cozy!"
              />
            </div>

            {/* One animal opens an eye when hovering nearby */}
            <div className="relative flex flex-col items-center">
              {watcherAwake && (
                <span className="pointer-events-none absolute -top-5 whitespace-nowrap rounded-full bg-charcoal px-2.5 py-0.5 font-hand text-xs font-bold text-warm-cream">
                  Peeking at you!
                </span>
              )}
              <AnimalCharacter
                species="hamster"
                behavior={watcherAwake ? "waking" : "sleeping"}
                tone="orange"
                className="h-14 w-16"
              />
            </div>
          </div>

          <p className="text-xs font-semibold text-charcoal/85">
            &copy; {new Date().getFullYear()} {siteConfig.footer.copyrightOwner}.
            All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
