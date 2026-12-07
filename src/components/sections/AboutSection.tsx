"use client";

import React from "react";
import { motion } from "motion/react";
import { Download } from "lucide-react";
import { siteConfig } from "@/content/site";
import { SleepingAnimal } from "@/components/animals/SleepingAnimal";
import { PeekingAnimal } from "@/components/animals/PeekingAnimal";
import { WalkingAnimal } from "@/components/animals/WalkingAnimal";
import { useMotionPreferences } from "@/components/providers/MotionPreferences";
import { withBasePath } from "@/lib/assets";

export function AboutSection() {
  const { effectiveReducedMotion } = useMotionPreferences();
  const { designer } = siteConfig;

  return (
    <section
      id="about"
      data-section-theme="charcoal"
      className="relative bg-charcoal px-5 pb-28 pt-24 text-warm-cream sm:px-8 md:px-12 lg:pt-32"
    >
      <div className="mx-auto max-w-6xl">
        {/* Top Row: Oversized Numeral + Editorial Heading */}
        <div className="flex flex-col justify-between gap-6 border-b border-warm-cream/10 pb-10 md:flex-row md:items-end">
          <div>
            <span className="font-hand text-xl text-shelter-orange">
              01 · Meet the Human
            </span>
            <h2 className="mt-2 max-w-3xl font-display text-4xl font-bold tracking-tight text-warm-cream sm:text-5xl md:text-6xl lg:text-7xl">
              {designer.aboutHeading}
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <span
              aria-hidden="true"
              className="font-display text-6xl font-bold leading-none text-outline-cream opacity-25 sm:text-8xl"
            >
              01
            </span>
          </div>
        </div>

        {/* Asymmetrical Editorial Grid */}
        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Portrait Frame with Animated Mask + Peeking Cat */}
          <div className="relative lg:col-span-5">
            {/* Minimalist Cat Peeking from Behind Portrait */}
            <div className="absolute -right-4 -top-10 z-20 sm:-right-6">
              <PeekingAnimal
                species="cat"
                tone="charcoal"
                side="right"
                note="Supervisor on duty"
                className="h-20 w-24"
              />
            </div>

            <motion.div
              initial={
                effectiveReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, clipPath: "inset(14% 0% 0% 0%)" }
              }
              whileInView={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="relative overflow-hidden rounded-2xl border border-warm-cream/15 bg-soft-black"
            >
              {designer.portraitImage ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={withBasePath(designer.portraitImage)}
                  alt={designer.portraitAlt}
                  className="aspect-[4/5] w-full object-cover"
                  loading="lazy"
                />
              ) : (
                /* Editorial Placeholder Portrait Illustration */
                <div className="relative flex aspect-[4/5] w-full flex-col justify-between p-7">
                  <div className="flex items-center justify-between text-xs uppercase tracking-widest text-warm-grey">
                    <span>Portrait Frame</span>
                    <span className="rounded-full border border-shelter-orange/50 px-2.5 py-0.5 text-[10px] text-shelter-orange">
                      Editable Placeholder
                    </span>
                  </div>

                  {/* Minimalist Editorial Studio Silhouette */}
                  <svg
                    viewBox="0 0 260 280"
                    className="mx-auto w-full max-w-[230px]"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle
                      cx="130"
                      cy="120"
                      r="86"
                      stroke="#E8DCCB"
                      strokeOpacity="0.2"
                      strokeWidth="1.5"
                      strokeDasharray="5 5"
                    />
                    {/* Shoulders */}
                    <path
                      d="M52 256 C56 202, 90 184, 130 184 C170 184, 204 202, 208 256"
                      fill="#202020"
                      stroke="#FFF5E6"
                      strokeWidth="2.4"
                    />
                    {/* Sketchbook collar */}
                    <path
                      d="M108 186 L130 208 L152 186"
                      stroke="#FF7A30"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    {/* Head */}
                    <ellipse
                      cx="130"
                      cy="122"
                      rx="42"
                      ry="50"
                      fill="#202020"
                      stroke="#FFF5E6"
                      strokeWidth="2.4"
                    />
                    {/* Glasses */}
                    <rect
                      x="97"
                      y="112"
                      width="28"
                      height="20"
                      rx="6"
                      stroke="#FF7A30"
                      strokeWidth="2.2"
                    />
                    <rect
                      x="135"
                      y="112"
                      width="28"
                      height="20"
                      rx="6"
                      stroke="#FF7A30"
                      strokeWidth="2.2"
                    />
                    <path d="M125 121 H135" stroke="#FF7A30" strokeWidth="2.2" />
                    {/* Warm smile */}
                    <path
                      d="M118 144 Q130 153 142 144"
                      stroke="#FFF5E6"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                    {/* Pencil behind ear */}
                    <path
                      d="M168 92 L190 70"
                      stroke="#FF7A30"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>

                  <div className="border-t border-warm-cream/10 pt-4">
                    <p className="font-display text-lg font-bold text-warm-cream">
                      [{designer.name}]
                    </p>
                    <p className="text-xs text-warm-grey">{designer.role}</p>
                  </div>
                </div>
              )}
            </motion.div>

            {/* Handwritten Note Below Portrait */}
            <div className="mt-4 flex items-center justify-between gap-4">
              <p className="font-hand text-lg text-shelter-orange">
                &ldquo;{designer.supervisionNote}&rdquo;
              </p>
              <SleepingAnimal
                species="hamster"
                tone="charcoal"
                className="h-14 w-16 shrink-0"
                wakeNote="Pip says hi!"
                stretchNote="Tiny stretch!"
              />
            </div>
          </div>

          {/* Right: Editorial Bio, Philosophy, Specialisations & Traits */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-7">
            {designer.isPlaceholderProfile && (
              <div className="rounded-xl border border-shelter-orange/35 bg-soft-black px-4 py-3 text-xs leading-relaxed text-warm-grey">
                <strong className="font-semibold text-shelter-orange">
                  Editable Profile Placeholders:
                </strong>{" "}
                Update designer name, portrait, bio, and résumé link centrally
                in{" "}
                <code className="rounded bg-charcoal px-1.5 py-0.5 text-warm-cream">
                  src/content/site.ts
                </code>
                .
              </div>
            )}

            <div className="space-y-5 text-base leading-relaxed text-warm-cream/90 sm:text-lg">
              {designer.bioParagraphs.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            {/* Design Philosophy Callout */}
            <blockquote className="border-l-2 border-shelter-orange pl-5">
              <span className="font-hand text-lg text-shelter-orange">
                Design Philosophy
              </span>
              <p className="mt-1 font-display text-xl font-medium leading-snug text-warm-cream sm:text-2xl">
                &ldquo;{designer.philosophy}&rdquo;
              </p>
            </blockquote>

            {/* Meta Grid: Specialisations, Interests, Traits & Experience */}
            <div className="grid grid-cols-1 gap-6 border-t border-warm-cream/10 pt-7 sm:grid-cols-2">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-warm-grey">
                  Specialisations
                </h3>
                <ul className="mt-3 space-y-1.5 text-sm text-warm-cream">
                  {designer.specializations.map((spec) => (
                    <li key={spec} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-shelter-orange" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-warm-grey">
                  Creative Interests
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {designer.interests.map((interest) => (
                    <span
                      key={interest}
                      className="rounded-full border border-warm-cream/15 bg-soft-black px-3 py-1 text-xs text-warm-cream/90"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-warm-grey">
                  Personality Traits
                </h3>
                <p className="mt-2 font-hand text-xl text-shelter-orange">
                  {designer.traits.join(" · ")}
                </p>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-warm-grey">
                  Years of Experience
                </h3>
                <p className="mt-2 font-display text-base font-semibold text-warm-cream">
                  {designer.yearsOfExperience}
                </p>
              </div>
            </div>

            {/* Download Résumé Action */}
            <div className="pt-2">
              <a
                href={withBasePath(designer.resumeUrl)}
                download
                className="inline-flex items-center gap-3 rounded-full bg-shelter-orange px-6 py-3.5 font-display text-sm font-bold text-charcoal transition-transform hover:scale-[1.03] active:scale-[0.98]"
              >
                <Download className="h-4 w-4" />
                <span>Download Résumé</span>
              </a>
            </div>
          </div>
        </div>

        {/* Contained Decorative Walking Animal Zone */}
        <WalkingAnimal
          species="cat"
          tone="charcoal"
          durationSeconds={22}
          className="mt-14"
        />
      </div>

      {/* Organic Boundary Curve into Warm Cream Featured Rooms Section */}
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
            d="M0,22 C310,74 620,6 980,42 C1190,62 1340,34 1440,18 L1440,72 L0,72 Z"
            fill="#FFF5E6"
          />
        </svg>
      </div>
    </section>
  );
}
