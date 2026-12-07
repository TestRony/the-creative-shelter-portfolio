"use client";

import React from "react";
import { motion } from "motion/react";
import { careServices, creativeTools } from "@/content/services";
import { CareStationIllustration } from "@/components/animals/CareStationIllustration";
import { useMotionPreferences } from "@/components/providers/MotionPreferences";

export function ServicesSection() {
  const { effectiveReducedMotion } = useMotionPreferences();

  return (
    <section
      id="services"
      data-section-theme="charcoal"
      className="relative bg-charcoal px-5 pb-28 pt-24 text-warm-cream sm:px-8 md:px-12 lg:pt-32"
    >
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-warm-cream/10 pb-10 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="font-hand text-xl font-semibold text-shelter-orange">
              03 · The Care Centre
            </span>
            <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-warm-cream sm:text-5xl md:text-6xl lg:text-7xl">
              Good ideas need a little care.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-warm-grey sm:text-lg">
              Nine dedicated care stations where brands, packaging, editorial
              layouts, and illustrations are nurtured from rough sketch to final
              production.
            </p>
          </div>

          <span
            aria-hidden="true"
            className="font-display text-6xl font-bold leading-none text-outline-cream opacity-25 sm:text-8xl"
          >
            03
          </span>
        </div>

        {/* Animated Editorial Grid of Care Stations */}
        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-warm-cream/12 bg-warm-cream/10 sm:grid-cols-2 lg:grid-cols-3">
          {careServices.map((service, index) => (
            <motion.div
              key={service.id}
              initial={
                effectiveReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 18 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.45,
                delay: effectiveReducedMotion ? 0 : (index % 3) * 0.06,
              }}
              className="group relative flex flex-col justify-between bg-charcoal p-6 transition-colors duration-300 hover:bg-soft-black sm:p-7"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <span className="font-display text-xs font-bold tracking-[0.2em] text-shelter-orange">
                    STATION {service.stationNumber}
                  </span>
                  <div className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110">
                    <CareStationIllustration
                      metaphor={service.metaphor}
                      className="h-16 w-16"
                    />
                  </div>
                </div>

                <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-warm-cream transition-colors group-hover:text-shelter-orange">
                  {service.name}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-warm-grey">
                  {service.description}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-1.5 border-t border-warm-cream/10 pt-4">
                {service.deliverables.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-warm-cream/12 bg-soft-black px-2.5 py-1 text-[11px] font-medium text-warm-cream/85"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Software and Tools (No Arbitrary Skill Bars) */}
        <div className="mt-16 rounded-2xl border border-warm-cream/12 bg-soft-black p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-warm-cream/10 pb-5 sm:flex-row sm:items-end">
            <div>
              <span className="font-hand text-lg text-shelter-orange">
                The Shelter Toolkit
              </span>
              <h3 className="mt-1 font-display text-2xl font-bold text-warm-cream">
                Software &amp; Creative Tools
              </h3>
            </div>
            <p className="text-xs text-warm-grey">
              Editable in{" "}
              <code className="rounded bg-charcoal px-1.5 py-0.5 text-warm-cream">
                src/content/services.ts
              </code>
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {creativeTools.map((tool) => (
              <div
                key={tool.name}
                className="flex items-center gap-4 rounded-xl border border-warm-cream/10 bg-charcoal px-4 py-3.5 transition-colors hover:border-shelter-orange/60"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-shelter-orange font-display text-sm font-bold text-charcoal">
                  {tool.shortCode}
                </span>
                <div>
                  <p className="font-display text-sm font-bold text-warm-cream">
                    {tool.name}
                  </p>
                  <p className="text-xs text-warm-grey">{tool.category}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Organic Boundary Curve into Warm Cream Experience Section */}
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
            d="M0,18 C320,70 680,10 1040,48 C1240,66 1360,30 1440,22 L1440,72 L0,72 Z"
            fill="#FFF5E6"
          />
        </svg>
      </div>
    </section>
  );
}
