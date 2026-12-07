"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { siteConfig } from "@/content/site";
import { ShelterLogoMark } from "@/components/animals/ShelterHouseIllustration";
import { AnimalCharacter } from "@/components/animals/AnimalCharacter";
import { useMotionPreferences } from "@/components/providers/MotionPreferences";

interface NavLinkItem {
  id: string;
  label: string;
  ariaLabel: string;
  href: string;
}

interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
  navItems: NavLinkItem[];
  activeSection: string;
  onNavigate: (item: NavLinkItem) => void;
}

export function MobileNavigation({
  isOpen,
  onClose,
  navItems,
  activeSection,
  onNavigate,
}: MobileNavigationProps) {
  const { effectiveReducedMotion } = useMotionPreferences();

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Shelter navigation menu"
          className="fixed inset-0 z-[80] flex flex-col justify-between overflow-y-auto md:hidden"
        >
          {/* Twin Shelter Doors Opening Effect */}
          <motion.div
            aria-hidden="true"
            initial={effectiveReducedMotion ? { x: 0 } : { x: "-100%" }}
            animate={{ x: 0 }}
            exit={effectiveReducedMotion ? { opacity: 0 } : { x: "-100%" }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-y-0 left-0 w-1/2 border-r border-warm-cream/10 bg-charcoal"
          />
          <motion.div
            aria-hidden="true"
            initial={effectiveReducedMotion ? { x: 0 } : { x: "100%" }}
            animate={{ x: 0 }}
            exit={effectiveReducedMotion ? { opacity: 0 } : { x: "100%" }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-y-0 right-0 w-1/2 bg-charcoal"
          />

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, delay: effectiveReducedMotion ? 0 : 0.14 }}
            className="relative z-10 flex min-h-full flex-col justify-between px-6 pb-8 pt-6 text-warm-cream"
          >
            {/* Header row */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShelterLogoMark className="h-8 w-8 text-warm-cream" />
                <span className="font-display text-lg font-bold tracking-tight">
                  {siteConfig.siteName}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-warm-cream/25 bg-soft-black text-warm-cream transition-colors hover:border-shelter-orange hover:text-shelter-orange"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Large Doorway Links */}
            <nav aria-label="Mobile sections" className="my-8 flex flex-col gap-3">
              {navItems.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={item.ariaLabel}
                    onClick={() => {
                      onNavigate(item);
                      onClose();
                    }}
                    className={`group flex items-baseline justify-between border-b border-warm-cream/10 py-3 text-left transition-colors ${
                      isActive ? "text-shelter-orange" : "text-warm-cream"
                    }`}
                  >
                    <span className="font-display text-3xl font-bold tracking-tight">
                      {item.label}
                    </span>
                    <span className="font-hand text-lg text-warm-grey">
                      0{idx + 1}
                    </span>
                  </button>
                );
              })}
            </nav>

            {/* Footer CTA + Resident Cat */}
            <div className="flex items-end justify-between gap-4 border-t border-warm-cream/15 pt-5">
              <div>
                <p className="font-hand text-lg text-shelter-orange">
                  {siteConfig.tagline}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onNavigate({
                      id: "contact",
                      label: "Let's Talk",
                      ariaLabel: "Jump to contact section",
                      href: "/#contact",
                    });
                    onClose();
                  }}
                  className="mt-3 inline-flex items-center gap-2 rounded-full bg-shelter-orange px-6 py-3 font-display text-sm font-bold text-charcoal transition-transform active:scale-95"
                >
                  Let&apos;s Talk
                </button>
              </div>
              <AnimalCharacter
                species="cat"
                behavior="peeking"
                tone="charcoal"
                className="h-20 w-20 shrink-0"
              />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
