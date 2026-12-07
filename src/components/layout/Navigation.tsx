"use client";

import React, { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Eye, Menu, MousePointer, Sparkles } from "lucide-react";
import { siteConfig } from "@/content/site";
import { ShelterLogoMark } from "@/components/animals/ShelterHouseIllustration";
import { AnimalCharacter } from "@/components/animals/AnimalCharacter";
import { useSectionTheme } from "@/components/providers/SectionThemeProvider";
import { useMotionPreferences } from "@/components/providers/MotionPreferences";
import { MobileNavigation } from "./MobileNavigation";

export interface NavItem {
  id: string;
  label: string;
  ariaLabel: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: "hero", label: "Home", ariaLabel: "Go to Home section", href: "/#hero" },
  {
    id: "about",
    label: "About",
    ariaLabel: "Go to About Me section",
    href: "/#about",
  },
  {
    id: "rooms",
    label: "The Rooms",
    ariaLabel: "Go to Featured Projects and Shelter Rooms",
    href: "/#rooms",
  },
  {
    id: "services",
    label: "Services",
    ariaLabel: "Go to Skills and Services section",
    href: "/#services",
  },
  {
    id: "experience",
    label: "Experience",
    ariaLabel: "Go to Work Experience timeline",
    href: "/#experience",
  },
  {
    id: "contact",
    label: "Contact",
    ariaLabel: "Go to Contact section",
    href: "/#contact",
  },
];

export function Navigation() {
  const pathname = usePathname();
  const router = useRouter();
  const { activeSection, activeTheme } = useSectionTheme();
  const {
    customCursorEnabled,
    effectiveReducedMotion,
    isTouchDevice,
    toggleCustomCursor,
    toggleReducedMotion,
  } = useMotionPreferences();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoPeeking, setLogoPeeking] = useState(false);
  const [a11yOpen, setA11yOpen] = useState(false);

  const handleNavigate = (item: NavItem) => {
    if (pathname === "/") {
      const target = document.getElementById(item.id);
      if (target) {
        target.scrollIntoView({
          behavior: effectiveReducedMotion ? "auto" : "smooth",
        });
        return;
      }
    }
    router.push(item.href);
  };

  const handleLogoClick = () => {
    setLogoPeeking((prev) => !prev);
    if (pathname !== "/") {
      router.push("/");
    } else {
      window.scrollTo({
        top: 0,
        behavior: effectiveReducedMotion ? "auto" : "smooth",
      });
    }
  };

  const isDarkSurface = activeTheme === "charcoal";
  const isOrangeSurface = activeTheme === "orange";

  const pillClasses = isDarkSurface
    ? "bg-soft-black/90 text-warm-cream border-warm-cream/15"
    : isOrangeSurface
      ? "bg-warm-cream/95 text-charcoal border-charcoal/15"
      : "bg-warm-cream/90 text-charcoal border-charcoal/12";

  return (
    <>
      {/* WCAG Skip Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-full focus:bg-shelter-orange focus:px-4 focus:py-2 focus:font-display focus:text-sm focus:font-bold focus:text-charcoal"
      >
        Skip to main content
      </a>

      <header className="pointer-events-none fixed inset-x-0 top-4 z-[70] flex justify-center px-4 sm:top-5">
        <div
          className={`pointer-events-auto relative flex w-full max-w-6xl items-center justify-between rounded-full border px-3 py-2 shadow-[0_10px_30px_rgba(20,20,20,0.08)] backdrop-blur-md transition-colors duration-300 sm:px-5 ${pillClasses}`}
        >
          {/* Illustrated Shelter Logo + Hidden Cat Peek Easter Egg */}
          <button
            type="button"
            onClick={handleLogoClick}
            aria-label={`${siteConfig.siteName} — Return to top (Easter egg: click to peek)`}
            className="group relative flex items-center gap-2.5 rounded-full py-0.5 pr-2 text-left transition-transform hover:scale-[1.02]"
          >
            <ShelterLogoMark className="h-8 w-8 shrink-0 transition-transform duration-300 group-hover:-rotate-3" />
            <div className="flex flex-col leading-none">
              <span className="font-display text-sm font-bold tracking-tight sm:text-base">
                {siteConfig.siteName}
              </span>
              <span className="hidden font-hand text-xs text-shelter-orange sm:inline">
                {siteConfig.tagline}
              </span>
            </div>

            {logoPeeking && (
              <span
                aria-live="polite"
                className="absolute -bottom-11 left-2 z-20 flex items-center gap-1.5 whitespace-nowrap rounded-full border border-charcoal/15 bg-warm-cream px-3 py-1 font-hand text-sm font-semibold text-charcoal shadow-md"
              >
                <AnimalCharacter
                  species="cat"
                  behavior="peeking"
                  tone="cream"
                  className="h-6 w-6"
                />
                Meow! Welcome inside.
              </span>
            )}
          </button>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 md:flex lg:gap-2"
          >
            {NAV_ITEMS.map((item) => {
              const isActive =
                pathname === "/"
                  ? activeSection === item.id
                  : item.id === "rooms" && pathname.startsWith("/rooms");

              return (
                <button
                  key={item.id}
                  type="button"
                  aria-label={item.ariaLabel}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => handleNavigate(item)}
                  className={`group relative px-3 py-1.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "text-shelter-orange font-semibold"
                      : isDarkSurface
                        ? "text-warm-cream/85 hover:text-warm-cream"
                        : "text-charcoal/80 hover:text-charcoal"
                  }`}
                >
                  <span>{item.label}</span>

                  {/* Subtle tail-like curved underline on hover */}
                  <svg
                    viewBox="0 0 60 8"
                    aria-hidden="true"
                    className={`pointer-events-none absolute -bottom-0.5 left-1/2 h-2 w-10 -translate-x-1/2 transition-all duration-200 ${
                      isActive
                        ? "opacity-0"
                        : "scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-100"
                    }`}
                    fill="none"
                  >
                    <path
                      d="M2 5 Q18 1 32 4.5 T58 3"
                      stroke="#FF7A30"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>

                  {/* Tiny paw print beneath active navigation item */}
                  {isActive && (
                    <svg
                      viewBox="0 0 20 16"
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-1.5 left-1/2 h-3 w-3.5 -translate-x-1/2 text-shelter-orange"
                      fill="currentColor"
                    >
                      <ellipse cx="10" cy="11" rx="3.2" ry="2.5" />
                      <circle cx="6.2" cy="6.6" r="1.3" />
                      <circle cx="10" cy="5.4" r="1.35" />
                      <circle cx="13.8" cy="6.6" r="1.3" />
                    </svg>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right controls: Discreet Motion/Cursor Toggle + Let's Talk CTA + Mobile Menu */}
          <div className="flex items-center gap-2">
            {/* Discreet Comfort & Cursor Controls */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setA11yOpen((o) => !o)}
                aria-expanded={a11yOpen}
                aria-label="Cursor and motion accessibility settings"
                title="Cursor & Motion Settings"
                className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
                  isDarkSurface
                    ? "border-warm-cream/20 text-warm-cream/80 hover:border-shelter-orange hover:text-shelter-orange"
                    : "border-charcoal/15 text-charcoal/80 hover:border-shelter-orange hover:text-shelter-orange"
                }`}
              >
                <Sparkles className="h-4 w-4" />
              </button>

              {a11yOpen && (
                <div
                  role="region"
                  aria-label="Comfort preferences"
                  className="absolute right-0 top-12 w-64 rounded-2xl border border-charcoal/15 bg-warm-cream p-3 text-charcoal shadow-xl"
                >
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-charcoal/60">
                    Comfort Settings
                  </p>
                  <div className="flex flex-col gap-2">
                    {!isTouchDevice && (
                      <button
                        type="button"
                        onClick={toggleCustomCursor}
                        className="flex items-center justify-between rounded-xl border border-charcoal/10 bg-pure-white px-3 py-2 text-xs font-medium text-charcoal transition-colors hover:border-shelter-orange"
                      >
                        <span className="flex items-center gap-2">
                          <MousePointer className="h-3.5 w-3.5 text-shelter-orange" />
                          Cat Cursor
                        </span>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                            customCursorEnabled
                              ? "bg-shelter-orange text-charcoal"
                              : "bg-muted-cream text-charcoal/70"
                          }`}
                        >
                          {customCursorEnabled ? "On" : "Off"}
                        </span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={toggleReducedMotion}
                      className="flex items-center justify-between rounded-xl border border-charcoal/10 bg-pure-white px-3 py-2 text-xs font-medium text-charcoal transition-colors hover:border-shelter-orange"
                    >
                      <span className="flex items-center gap-2">
                        <Eye className="h-3.5 w-3.5 text-shelter-orange" />
                        Reduced Motion
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                          effectiveReducedMotion
                            ? "bg-shelter-orange text-charcoal"
                            : "bg-muted-cream text-charcoal/70"
                        }`}
                      >
                        {effectiveReducedMotion ? "On" : "Off"}
                      </span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() =>
                handleNavigate({
                  id: "contact",
                  label: "Let's Talk",
                  ariaLabel: "Scroll to Contact section",
                  href: "/#contact",
                })
              }
              className="hidden rounded-full bg-shelter-orange px-4 py-2 font-display text-xs font-bold tracking-wide text-charcoal transition-transform hover:scale-[1.03] active:scale-[0.98] sm:inline-flex"
            >
              Let&apos;s Talk
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open shelter navigation doors"
              className={`inline-flex h-9 w-9 items-center justify-center rounded-full border md:hidden ${
                isDarkSurface
                  ? "border-warm-cream/25 text-warm-cream"
                  : "border-charcoal/20 text-charcoal"
              }`}
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      <MobileNavigation
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        navItems={NAV_ITEMS}
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />
    </>
  );
}
