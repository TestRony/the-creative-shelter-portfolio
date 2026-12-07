"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
} from "react";
import { siteConfig } from "@/content/site";

interface MotionPreferencesContextValue {
  prefersReducedMotion: boolean;
  userReducedMotion: boolean;
  effectiveReducedMotion: boolean;
  customCursorEnabled: boolean;
  isTouchDevice: boolean;
  isTabActive: boolean;
  toggleReducedMotion: () => void;
  toggleCustomCursor: () => void;
}

const MotionPreferencesContext =
  createContext<MotionPreferencesContextValue | null>(null);

const CURSOR_STORAGE_KEY = "shelter-custom-cursor";
const MOTION_STORAGE_KEY = "shelter-reduced-motion";
const STORAGE_CHANGE_EVENT = "shelter-preferences-change";

function subscribeMedia(callback: () => void) {
  const motionMedia = window.matchMedia("(prefers-reduced-motion: reduce)");
  const coarseMedia = window.matchMedia("(pointer: coarse)");
  const fineMedia = window.matchMedia("(hover: hover) and (pointer: fine)");

  motionMedia.addEventListener("change", callback);
  coarseMedia.addEventListener("change", callback);
  fineMedia.addEventListener("change", callback);
  window.addEventListener("touchstart", callback, { passive: true, once: true });
  document.addEventListener("visibilitychange", callback);
  window.addEventListener("storage", callback);
  window.addEventListener(STORAGE_CHANGE_EVENT, callback);

  return () => {
    motionMedia.removeEventListener("change", callback);
    coarseMedia.removeEventListener("change", callback);
    fineMedia.removeEventListener("change", callback);
    window.removeEventListener("touchstart", callback);
    document.removeEventListener("visibilitychange", callback);
    window.removeEventListener("storage", callback);
    window.removeEventListener(STORAGE_CHANGE_EVENT, callback);
  };
}

function getPrefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getIsTouchDevice(): boolean {
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  return coarse || !fine;
}

function getIsTabActive(): boolean {
  return document.visibilityState === "visible";
}

function getStoredBoolean(key: string, fallback: boolean): boolean {
  try {
    const val = window.localStorage.getItem(key);
    return val === null ? fallback : val === "true";
  } catch {
    return fallback;
  }
}

export function MotionPreferencesProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const prefersReducedMotion = useSyncExternalStore(
    subscribeMedia,
    getPrefersReducedMotion,
    () => false
  );
  const isTouchDevice = useSyncExternalStore(
    subscribeMedia,
    getIsTouchDevice,
    () => false
  );
  const isTabActive = useSyncExternalStore(
    subscribeMedia,
    getIsTabActive,
    () => true
  );
  const userReducedMotion = useSyncExternalStore(
    subscribeMedia,
    () => getStoredBoolean(MOTION_STORAGE_KEY, false),
    () => false
  );
  const customCursorPreference = useSyncExternalStore(
    subscribeMedia,
    () =>
      getStoredBoolean(
        CURSOR_STORAGE_KEY,
        siteConfig.animation.enableCustomCursorByDefault
      ),
    () => siteConfig.animation.enableCustomCursorByDefault
  );

  const effectiveReducedMotion = prefersReducedMotion || userReducedMotion;
  const customCursorEnabled =
    customCursorPreference && !isTouchDevice && !effectiveReducedMotion;

  useEffect(() => {
    const root = document.documentElement;
    if (customCursorEnabled) {
      root.classList.add("cat-cursor-active");
    } else {
      root.classList.remove("cat-cursor-active");
    }
    if (effectiveReducedMotion) {
      root.classList.add("reduced-motion");
    } else {
      root.classList.remove("reduced-motion");
    }
  }, [customCursorEnabled, effectiveReducedMotion]);

  const toggleCustomCursor = useCallback(() => {
    const current = getStoredBoolean(
      CURSOR_STORAGE_KEY,
      siteConfig.animation.enableCustomCursorByDefault
    );
    try {
      window.localStorage.setItem(CURSOR_STORAGE_KEY, String(!current));
      window.dispatchEvent(new Event(STORAGE_CHANGE_EVENT));
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const toggleReducedMotion = useCallback(() => {
    const current = getStoredBoolean(MOTION_STORAGE_KEY, false);
    try {
      window.localStorage.setItem(MOTION_STORAGE_KEY, String(!current));
      window.dispatchEvent(new Event(STORAGE_CHANGE_EVENT));
    } catch {
      // Ignore storage access errors
    }
  }, []);

  return (
    <MotionPreferencesContext.Provider
      value={{
        prefersReducedMotion,
        userReducedMotion,
        effectiveReducedMotion,
        customCursorEnabled,
        isTouchDevice,
        isTabActive,
        toggleReducedMotion,
        toggleCustomCursor,
      }}
    >
      {children}
    </MotionPreferencesContext.Provider>
  );
}

export function useMotionPreferences() {
  const ctx = useContext(MotionPreferencesContext);
  if (!ctx) {
    throw new Error(
      "useMotionPreferences must be used within MotionPreferencesProvider"
    );
  }
  return ctx;
}
