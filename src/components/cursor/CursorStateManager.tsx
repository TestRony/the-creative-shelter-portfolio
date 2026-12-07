"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { siteConfig } from "@/content/site";
import { useMotionPreferences } from "@/components/providers/MotionPreferences";

export type CatMood = "normal" | "happy" | "excited" | "sleeping";

interface ClickBurst {
  id: number;
  x: number;
  y: number;
  variant: "heart" | "paw";
}

interface CursorContextValue {
  mood: CatMood;
  isVisible: boolean;
  isTextField: boolean;
  positionRef: React.MutableRefObject<{ x: number; y: number }>;
  clickBursts: ClickBurst[];
}

const CursorContext = createContext<CursorContextValue | null>(null);

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], summary, [data-cursor="happy"], label[for]';
const TEXT_FIELD_SELECTOR =
  'input:not([type="checkbox"]):not([type="radio"]):not([type="submit"]):not([type="button"]):not([type="range"]), textarea, select, [contenteditable="true"]';

export function CursorStateManager({
  children,
}: {
  children: React.ReactNode;
}) {
  const { customCursorEnabled, isTabActive } = useMotionPreferences();
  const [mood, setMood] = useState<CatMood>("normal");
  const [isVisible, setIsVisible] = useState(false);
  const [isTextField, setIsTextField] = useState(false);
  const [clickBursts, setClickBursts] = useState<ClickBurst[]>([]);

  const positionRef = useRef({ x: -100, y: -100 });
  const isHoveredInteractiveRef = useRef(false);
  const sleepTimerRef = useRef<number | null>(null);
  const excitedTimerRef = useRef<number | null>(null);
  const burstIdRef = useRef(0);

  useEffect(() => {
    if (!customCursorEnabled || !isTabActive) {
      return;
    }

    const scheduleSleep = () => {
      if (sleepTimerRef.current !== null) {
        window.clearTimeout(sleepTimerRef.current);
      }
      sleepTimerRef.current = window.setTimeout(() => {
        if (!isHoveredInteractiveRef.current) {
          setMood("sleeping");
        }
      }, siteConfig.animation.sleepTimeoutMs);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;

      positionRef.current.x = e.clientX;
      positionRef.current.y = e.clientY;
      setIsVisible(true);

      const target = e.target as HTMLElement | null;
      const inTextField = Boolean(target?.closest(TEXT_FIELD_SELECTOR));
      setIsTextField(inTextField);

      const overInteractive = Boolean(target?.closest(INTERACTIVE_SELECTOR));
      isHoveredInteractiveRef.current = overInteractive && !inTextField;

      setMood((current) => {
        if (current === "excited") return current;
        return isHoveredInteractiveRef.current ? "happy" : "normal";
      });

      scheduleSleep();
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const target = e.target as HTMLElement | null;
      if (target?.closest(TEXT_FIELD_SELECTOR)) return;

      setMood("excited");

      // Spawn a lightweight click burst (re-cleaned automatically)
      const id = ++burstIdRef.current;
      const burst: ClickBurst = {
        id,
        x: e.clientX,
        y: e.clientY,
        variant: id % 2 === 0 ? "paw" : "heart",
      };
      setClickBursts((prev) => [...prev.slice(-3), burst]);
      window.setTimeout(() => {
        setClickBursts((prev) => prev.filter((item) => item.id !== id));
      }, 720);

      if (excitedTimerRef.current !== null) {
        window.clearTimeout(excitedTimerRef.current);
      }
      excitedTimerRef.current = window.setTimeout(() => {
        setMood(isHoveredInteractiveRef.current ? "happy" : "normal");
      }, 360);

      scheduleSleep();
    };

    const onDocumentLeave = () => {
      setIsVisible(false);
    };

    const onDocumentEnter = () => {
      setIsVisible(true);
      scheduleSleep();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    document.documentElement.addEventListener("mouseleave", onDocumentLeave);
    document.documentElement.addEventListener("mouseenter", onDocumentEnter);

    scheduleSleep();

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      document.documentElement.removeEventListener(
        "mouseleave",
        onDocumentLeave
      );
      document.documentElement.removeEventListener(
        "mouseenter",
        onDocumentEnter
      );
      if (sleepTimerRef.current !== null) {
        window.clearTimeout(sleepTimerRef.current);
      }
      if (excitedTimerRef.current !== null) {
        window.clearTimeout(excitedTimerRef.current);
      }
    };
  }, [customCursorEnabled, isTabActive]);

  const effectiveMood: CatMood =
    customCursorEnabled && isTabActive ? mood : "normal";
  const effectiveVisible = customCursorEnabled && isTabActive && isVisible;

  return (
    <CursorContext.Provider
      value={{
        mood: effectiveMood,
        isVisible: effectiveVisible,
        isTextField,
        positionRef,
        clickBursts,
      }}
    >
      {children}
    </CursorContext.Provider>
  );
}

export function useCursorState() {
  const ctx = useContext(CursorContext);
  if (!ctx) {
    throw new Error("useCursorState must be used within CursorStateManager");
  }
  return ctx;
}
