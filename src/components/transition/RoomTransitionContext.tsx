"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useState,
} from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useMotionPreferences } from "@/components/providers/MotionPreferences";

interface TransitionState {
  isActive: boolean;
  roomNumber?: string;
  roomName?: string;
}

interface RoomTransitionContextValue {
  navigateWithRoomTransition: (
    href: string,
    meta?: { roomNumber?: string; roomName?: string }
  ) => void;
}

const RoomTransitionContext = createContext<RoomTransitionContextValue | null>(
  null
);

export function RoomTransitionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const { effectiveReducedMotion } = useMotionPreferences();
  const [transitionState, setTransitionState] = useState<TransitionState>({
    isActive: false,
  });

  const navigateWithRoomTransition = useCallback(
    (href: string, meta?: { roomNumber?: string; roomName?: string }) => {
      if (effectiveReducedMotion) {
        router.push(href);
        return;
      }

      setTransitionState({
        isActive: true,
        roomNumber: meta?.roomNumber,
        roomName: meta?.roomName,
      });

      // Brief 480ms doorway reveal before route push, then clear smoothly
      window.setTimeout(() => {
        router.push(href);
        window.setTimeout(() => {
          setTransitionState({ isActive: false });
        }, 280);
      }, 360);
    },
    [effectiveReducedMotion, router]
  );

  return (
    <RoomTransitionContext.Provider value={{ navigateWithRoomTransition }}>
      {children}

      <AnimatePresence>
        {transitionState.isActive && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="pointer-events-none fixed inset-0 z-[9000] flex items-center justify-center overflow-hidden"
          >
            {/* Twin shelter door sweep */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              exit={{ scaleX: 0 }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: "left center" }}
              className="absolute inset-y-0 left-0 w-1/2 bg-shelter-orange"
            />
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              exit={{ scaleX: 0 }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: "right center" }}
              className="absolute inset-y-0 right-0 w-1/2 bg-shelter-orange"
            />

            {/* Room doorway emblem */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.04 }}
              transition={{ duration: 0.22 }}
              className="relative z-10 flex flex-col items-center text-center text-charcoal"
            >
              {transitionState.roomNumber && (
                <span className="font-hand text-2xl font-bold">
                  Opening Room {transitionState.roomNumber}
                </span>
              )}
              {transitionState.roomName && (
                <span className="mt-1 font-display text-2xl font-bold tracking-tight sm:text-4xl">
                  {transitionState.roomName}
                </span>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </RoomTransitionContext.Provider>
  );
}

export function useRoomTransition() {
  const ctx = useContext(RoomTransitionContext);
  if (!ctx) {
    throw new Error(
      "useRoomTransition must be used within RoomTransitionProvider"
    );
  }
  return ctx;
}
