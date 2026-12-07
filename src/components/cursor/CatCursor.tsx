"use client";

import React, { useEffect, useRef, useState } from "react";
import { useCursorState } from "./CursorStateManager";
import { useMotionPreferences } from "@/components/providers/MotionPreferences";
import { useSectionTheme } from "@/components/providers/SectionThemeProvider";

export function CatCursor() {
  const { customCursorEnabled } = useMotionPreferences();
  const { activeTheme } = useSectionTheme();
  const { mood, isVisible, isTextField, positionRef, clickBursts } =
    useCursorState();

  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const currentPosRef = useRef({ x: -100, y: -100 });
  const [isBlinking, setIsBlinking] = useState(false);

  // Subtle natural blink interval when cat is awake in normal mood
  useEffect(() => {
    if (!customCursorEnabled || mood !== "normal") {
      return;
    }

    let timeoutId: number;
    let blinkEndId: number;
    const scheduleBlink = () => {
      const delay = 2800 + Math.random() * 2200;
      timeoutId = window.setTimeout(() => {
        setIsBlinking(true);
        blinkEndId = window.setTimeout(() => {
          setIsBlinking(false);
          scheduleBlink();
        }, 140);
      }, delay);
    };
    scheduleBlink();

    return () => {
      window.clearTimeout(timeoutId);
      window.clearTimeout(blinkEndId);
    };
  }, [customCursorEnabled, mood]);

  const effectiveBlinking = isBlinking && customCursorEnabled && mood === "normal";

  // Smooth rAF position sync with zero perceptual lag
  useEffect(() => {
    if (!customCursorEnabled) return;

    let rafId: number;
    const renderFrame = () => {
      const target = positionRef.current;
      const cur = currentPosRef.current;
      // High responsiveness lerp (0.55) keeps pointer crisp and accurate
      cur.x += (target.x - cur.x) * 0.55;
      cur.y += (target.y - cur.y) * 0.55;

      if (wrapperRef.current) {
        wrapperRef.current.style.transform = `translate3d(${cur.x - 20}px, ${cur.y - 20}px, 0)`;
      }
      rafId = window.requestAnimationFrame(renderFrame);
    };

    rafId = window.requestAnimationFrame(renderFrame);
    return () => window.cancelAnimationFrame(rafId);
  }, [customCursorEnabled, positionRef]);

  if (!customCursorEnabled) {
    return null;
  }

  const showCursor = isVisible && !isTextField;
  const strokeColor = activeTheme === "charcoal" ? "#FFF5E6" : "#202020";
  const faceFill = activeTheme === "charcoal" ? "#202020" : "#FFF5E6";
  const earInnerFill = activeTheme === "orange" ? "#202020" : "#FF7A30";

  const scaleClass =
    mood === "happy"
      ? "scale-[1.13]"
      : mood === "excited"
        ? "scale-[1.18] -translate-y-1"
        : mood === "sleeping"
          ? "scale-[0.96]"
          : "scale-100";

  return (
    <>
      {/* Main Cat Face Cursor (~40px) */}
      <div
        ref={wrapperRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9999] will-change-transform"
        style={{
          opacity: showCursor ? 1 : 0,
          transition: "opacity 150ms ease",
        }}
      >
        <div
          className={`relative h-10 w-10 transition-transform duration-[180ms] ease-out ${scaleClass} ${
            mood === "sleeping" ? "animate-breathe" : ""
          }`}
        >
          {/* Floating Heart in Happy mood */}
          {mood === "happy" && (
            <svg
              viewBox="0 0 16 16"
              className="animate-float-heart absolute -right-1 -top-2 h-3.5 w-3.5"
            >
              <path
                d="M8 14s-5.5-3.4-5.5-7.4A3.1 3.1 0 0 1 8 4.4a3.1 3.1 0 0 1 5.5 2.2C13.5 10.6 8 14 8 14z"
                fill="#FF7A30"
              />
            </svg>
          )}

          {/* Floating Zzz symbols when sleeping */}
          {mood === "sleeping" && (
            <div className="pointer-events-none absolute -right-3 -top-3 select-none font-hand text-xs font-bold leading-none text-shelter-orange">
              <span className="animate-zzz-1 inline-block">z</span>
              <span className="animate-zzz-2 ml-0.5 inline-block text-[10px]">
                Z
              </span>
            </div>
          )}

          {/* Minimalist Original SVG Cat Face */}
          <svg
            viewBox="0 0 40 40"
            className="h-10 w-10 overflow-visible drop-shadow-[0_2px_6px_rgba(20,20,20,0.16)]"
            fill="none"
          >
            {/* Left & Right Ears */}
            <path
              d={
                mood === "happy" || mood === "excited"
                  ? "M9 17 L7 5.5 L16.5 11.5"
                  : "M9.5 17.5 L8 7 L16.5 12"
              }
              fill={faceFill}
              stroke={strokeColor}
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="transition-all duration-[180ms]"
            />
            <path
              d={
                mood === "happy" || mood === "excited"
                  ? "M31 17 L33 5.5 L23.5 11.5"
                  : "M30.5 17.5 L32 7 L23.5 12"
              }
              fill={faceFill}
              stroke={strokeColor}
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="transition-all duration-[180ms]"
            />

            {/* Ear inner accents */}
            <path d="M10.5 14 L10 9.5 L14 12" fill={earInnerFill} opacity="0.85" />
            <path d="M29.5 14 L30 9.5 L26 12" fill={earInnerFill} opacity="0.85" />

            {/* Head silhouette */}
            <ellipse
              cx="20"
              cy="23"
              rx="13"
              ry="11"
              fill={faceFill}
              stroke={strokeColor}
              strokeWidth="2.1"
            />

            {/* Forehead stripes */}
            <path
              d="M20 12.5 V15.2 M17.5 13 L18 15.2 M22.5 13 L22 15.2"
              stroke="#FF7A30"
              strokeWidth="1.5"
              strokeLinecap="round"
            />

            {/* Eyes by Mood State */}
            {mood === "normal" &&
              (effectiveBlinking ? (
                <>
                  <path
                    d="M13 21.5 H16.5"
                    stroke={strokeColor}
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M23.5 21.5 H27"
                    stroke={strokeColor}
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </>
              ) : (
                <>
                  <circle cx="14.8" cy="21.2" r="1.7" fill={strokeColor} />
                  <circle cx="25.2" cy="21.2" r="1.7" fill={strokeColor} />
                  <circle cx="15.3" cy="20.6" r="0.55" fill={faceFill} />
                  <circle cx="25.7" cy="20.6" r="0.55" fill={faceFill} />
                </>
              ))}

            {mood === "happy" && (
              <>
                <path
                  d="M12.5 21.8 Q14.8 18.8 17.1 21.8"
                  stroke={strokeColor}
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M22.9 21.8 Q25.2 18.8 27.5 21.8"
                  stroke={strokeColor}
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </>
            )}

            {mood === "excited" && (
              <>
                {/* Star-like excited eyes */}
                <path
                  d="M14.8 18.8 L15.5 20.5 L17.3 21.2 L15.5 21.9 L14.8 23.6 L14.1 21.9 L12.3 21.2 L14.1 20.5 Z"
                  fill="#FF7A30"
                />
                <path
                  d="M25.2 18.8 L25.9 20.5 L27.7 21.2 L25.9 21.9 L25.2 23.6 L24.5 21.9 L22.7 21.2 L24.5 20.5 Z"
                  fill="#FF7A30"
                />
              </>
            )}

            {mood === "sleeping" && (
              <>
                <path
                  d="M12.6 21.5 Q14.8 23.5 17 21.5"
                  stroke={strokeColor}
                  strokeWidth="1.9"
                  strokeLinecap="round"
                />
                <path
                  d="M23 21.5 Q25.2 23.5 27.4 21.5"
                  stroke={strokeColor}
                  strokeWidth="1.9"
                  strokeLinecap="round"
                />
              </>
            )}

            {/* Nose */}
            <path d="M18.6 24.4 H21.4 L20 26 Z" fill="#FF7A30" />

            {/* Mouth by Mood State */}
            {mood === "normal" && (
              <path
                d="M17.6 27.2 Q19 28.4 20 26.8 Q21 28.4 22.4 27.2"
                stroke={strokeColor}
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            )}
            {mood === "happy" && (
              <path
                d="M16.8 27 Q18.8 29.6 20 27.1 Q21.2 29.6 23.2 27"
                stroke={strokeColor}
                strokeWidth="1.7"
                strokeLinecap="round"
              />
            )}
            {mood === "excited" && (
              <ellipse
                cx="20"
                cy="28.3"
                rx="2.3"
                ry="2.2"
                fill="#FF7A30"
                stroke={strokeColor}
                strokeWidth="1.4"
              />
            )}
            {mood === "sleeping" && (
              <path
                d="M18.5 27.5 Q20 28.3 21.5 27.5"
                stroke={strokeColor}
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            )}

            {/* Whiskers */}
            <path
              d="M10.5 23.8 L5.5 23 M10.5 26 L5.5 26.8 M29.5 23.8 L34.5 23 M29.5 26 L34.5 26.8"
              stroke={strokeColor}
              strokeWidth="1.4"
              strokeLinecap="round"
              opacity="0.78"
            />
          </svg>
        </div>
      </div>

      {/* Click Celebration Micro-Bursts (tiny paw print or heart) */}
      {clickBursts.map((burst) => (
        <div
          key={burst.id}
          aria-hidden="true"
          className="animate-float-heart pointer-events-none fixed z-[9998]"
          style={{
            left: burst.x - 9,
            top: burst.y - 18,
          }}
        >
          {burst.variant === "heart" ? (
            <svg viewBox="0 0 18 18" className="h-4 w-4">
              <path
                d="M9 15.5S2.5 11.4 2.5 6.8A3.6 3.6 0 0 1 9 4.5a3.6 3.6 0 0 1 6.5 2.3C15.5 11.4 9 15.5 9 15.5z"
                fill="#FF7A30"
              />
            </svg>
          ) : (
            <svg viewBox="0 0 20 20" className="h-4 w-4">
              <ellipse cx="10" cy="13" rx="3.4" ry="2.8" fill="#FF7A30" />
              <circle cx="6.2" cy="8.2" r="1.4" fill="#FF7A30" />
              <circle cx="10" cy="6.8" r="1.45" fill="#FF7A30" />
              <circle cx="13.8" cy="8.2" r="1.4" fill="#FF7A30" />
            </svg>
          )}
        </div>
      ))}
    </>
  );
}
