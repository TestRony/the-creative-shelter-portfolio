"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { usePathname } from "next/navigation";

export type SectionTheme = "cream" | "charcoal" | "orange";

export interface TrackedSection {
  id: string;
  theme: SectionTheme;
}

const DEFAULT_HOME_SECTIONS: TrackedSection[] = [
  { id: "hero", theme: "cream" },
  { id: "about", theme: "charcoal" },
  { id: "rooms", theme: "cream" },
  { id: "services", theme: "charcoal" },
  { id: "experience", theme: "cream" },
  { id: "contact", theme: "charcoal" },
  { id: "footer", theme: "orange" },
];

interface SectionThemeContextValue {
  activeSection: string;
  activeTheme: SectionTheme;
  setActiveSectionOverride: (id: string, theme: SectionTheme) => void;
}

const SectionThemeContext = createContext<SectionThemeContextValue | null>(
  null
);

export function SectionThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [activeTheme, setActiveTheme] = useState<SectionTheme>("cream");

  const setActiveSectionOverride = useCallback(
    (id: string, theme: SectionTheme) => {
      setActiveSection(id);
      setActiveTheme(theme);
    },
    []
  );

  useEffect(() => {
    const detectSection = () => {
      if (pathname !== "/") {
        setActiveSection("rooms");
        setActiveTheme("cream");
        return;
      }

      const probeY = Math.min(120, window.innerHeight * 0.25);
      const sectionElements = Array.from(
        document.querySelectorAll<HTMLElement>("[data-section-theme]")
      );

      if (sectionElements.length === 0) return;

      for (const el of sectionElements) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          const id = el.id || "hero";
          const theme =
            (el.dataset.sectionTheme as SectionTheme | undefined) || "cream";
          setActiveSection(id);
          setActiveTheme(theme);
          return;
        }
      }

      // Fallback to closest section above or first section
      const first = sectionElements[0];
      setActiveSection(first.id || "hero");
      setActiveTheme(
        (first.dataset.sectionTheme as SectionTheme | undefined) || "cream"
      );
    };

    const initRaf = window.requestAnimationFrame(detectSection);

    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          detectSection();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    // Also keep an eye on default order reference so unused warning is avoided
    void DEFAULT_HOME_SECTIONS;

    return () => {
      window.cancelAnimationFrame(initRaf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  return (
    <SectionThemeContext.Provider
      value={{
        activeSection,
        activeTheme,
        setActiveSectionOverride,
      }}
    >
      {children}
    </SectionThemeContext.Provider>
  );
}

export function useSectionTheme() {
  const ctx = useContext(SectionThemeContext);
  if (!ctx) {
    throw new Error("useSectionTheme must be used within SectionThemeProvider");
  }
  return ctx;
}
