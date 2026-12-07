"use client";

import React, { useEffect, useRef } from "react";
import { siteConfig } from "@/content/site";
import { useMotionPreferences } from "@/components/providers/MotionPreferences";
import { useSectionTheme } from "@/components/providers/SectionThemeProvider";

const POOL_SIZE = siteConfig.animation.maxVisiblePawPrints;
const STEP_DISTANCE_PX = 64;

export function PawTrail() {
  const { customCursorEnabled, isTabActive } = useMotionPreferences();
  const { activeTheme } = useSectionTheme();
  const pawRefs = useRef<(HTMLDivElement | null)[]>([]);
  const activeThemeRef = useRef(activeTheme);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const nextIndexRef = useRef(0);
  const stepSideRef = useRef(1);
  const fadeTimersRef = useRef<(number | null)[]>(
    Array(POOL_SIZE).fill(null)
  );

  useEffect(() => {
    activeThemeRef.current = activeTheme;
  }, [activeTheme]);

  useEffect(() => {
    if (
      !customCursorEnabled ||
      !siteConfig.animation.enablePawTrailByDefault ||
      !isTabActive
    ) {
      return;
    }

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;

      const target = e.target as HTMLElement | null;
      // Avoid cluttering form fields or heavy reading paragraphs
      if (
        target?.closest(
          'input, textarea, select, [contenteditable="true"], [data-no-paws="true"]'
        )
      ) {
        return;
      }

      const last = lastPointRef.current;
      if (!last) {
        lastPointRef.current = { x: e.clientX, y: e.clientY };
        return;
      }

      const dx = e.clientX - last.x;
      const dy = e.clientY - last.y;
      const distance = Math.hypot(dx, dy);

      if (distance < STEP_DISTANCE_PX) return;

      const angleRad = Math.atan2(dy, dx);
      const angleDeg = (angleRad * 180) / Math.PI + 90;

      // Alternate left/right paw slightly perpendicular to movement direction
      const side = stepSideRef.current;
      stepSideRef.current = side * -1;
      const perpX = -Math.sin(angleRad) * 8 * side;
      const perpY = Math.cos(angleRad) * 8 * side;

      const slotIndex = nextIndexRef.current;
      nextIndexRef.current = (slotIndex + 1) % POOL_SIZE;

      const el = pawRefs.current[slotIndex];
      if (el) {
        const theme = activeThemeRef.current;
        const color =
          theme === "charcoal"
            ? slotIndex % 2 === 0
              ? "#FF7A30"
              : "#E8DCCB"
            : theme === "orange"
              ? "#202020"
              : slotIndex % 2 === 0
                ? "#FF7A30"
                : "#8C6F56";

        el.style.color = color;
        el.style.transition = "none";
        el.style.opacity = "0.42";
        el.style.transform = `translate3d(${e.clientX + perpX - 9}px, ${
          e.clientY + perpY - 9
        }px, 0) rotate(${angleDeg.toFixed(1)}deg) scale(1)`;

        // Force style commit, then fade out over 820ms
        void el.offsetWidth;
        el.style.transition =
          "opacity 820ms cubic-bezier(0.22, 1, 0.36, 1), transform 820ms ease-out";
        el.style.opacity = "0";
        el.style.transform = `translate3d(${e.clientX + perpX - 9}px, ${
          e.clientY + perpY - 9
        }px, 0) rotate(${angleDeg.toFixed(1)}deg) scale(0.75)`;

        const existingTimer = fadeTimersRef.current[slotIndex];
        if (existingTimer !== null) {
          window.clearTimeout(existingTimer);
        }
        fadeTimersRef.current[slotIndex] = window.setTimeout(() => {
          if (el) el.style.opacity = "0";
        }, 840);
      }

      lastPointRef.current = { x: e.clientX, y: e.clientY };
    };

    const timers = fadeTimersRef.current;
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      timers.forEach((timer) => {
        if (timer !== null) window.clearTimeout(timer);
      });
    };
  }, [customCursorEnabled, isTabActive]);

  if (!customCursorEnabled || !siteConfig.animation.enablePawTrailByDefault) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[40] overflow-hidden"
    >
      {Array.from({ length: POOL_SIZE }).map((_, index) => (
        <div
          key={index}
          ref={(node) => {
            pawRefs.current[index] = node;
          }}
          className="fixed left-0 top-0 h-[18px] w-[18px] opacity-0 will-change-transform"
        >
          <svg viewBox="0 0 24 24" className="h-full w-full" fill="currentColor">
            <ellipse cx="12" cy="15.5" rx="4.2" ry="3.4" />
            <circle cx="7" cy="9.6" r="1.75" />
            <circle cx="10.4" cy="7.2" r="1.75" />
            <circle cx="14.2" cy="7.2" r="1.75" />
            <circle cx="17.2" cy="9.6" r="1.75" />
          </svg>
        </div>
      ))}
    </div>
  );
}
