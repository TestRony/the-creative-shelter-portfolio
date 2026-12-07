"use client";

import React from "react";
import type { AnimalSpecies } from "@/content/projects";

export type AnimalBehavior =
  | "sleeping"
  | "waking"
  | "peeking"
  | "walking"
  | "curious"
  | "celebrating";

export type SurfaceTone = "cream" | "charcoal" | "orange";

interface AnimalCharacterProps {
  species: AnimalSpecies;
  behavior?: AnimalBehavior;
  tone?: SurfaceTone;
  className?: string;
  lookDirection?: "left" | "right" | "center";
  decorative?: boolean;
}

export function AnimalCharacter({
  species,
  behavior = "curious",
  tone = "cream",
  className = "w-24 h-24",
  lookDirection = "center",
  decorative = true,
}: AnimalCharacterProps) {
  const stroke = tone === "charcoal" ? "#FFF5E6" : "#202020";
  const bodyFill =
    tone === "charcoal" ? "#141414" : tone === "orange" ? "#FFF5E6" : "#FFF5E6";
  const accent = tone === "orange" ? "#202020" : "#FF7A30";
  const eyeOffsetX =
    lookDirection === "left" ? -1.8 : lookDirection === "right" ? 1.8 : 0;

  const isSleeping = behavior === "sleeping";
  const isCelebrating = behavior === "celebrating";
  const isWaking = behavior === "waking";
  const isWalking = behavior === "walking";

  return (
    <svg
      viewBox="0 0 120 96"
      fill="none"
      className={className}
      aria-hidden={decorative ? "true" : undefined}
      role={decorative ? undefined : "img"}
    >
      {species === "cat" && (
        <g>
          {/* Tail */}
          <path
            d={
              isSleeping
                ? "M90 74 C105 74, 108 62, 97 58"
                : isCelebrating
                  ? "M88 68 C104 54, 106 32, 96 26"
                  : "M88 70 C102 64, 106 46, 98 38"
            }
            stroke={stroke}
            strokeWidth="2.4"
            strokeLinecap="round"
            className={isSleeping ? "" : "animate-tail"}
          />

          {/* Body */}
          {isSleeping ? (
            <ellipse
              cx="62"
              cy="68"
              rx="30"
              ry="16"
              fill={bodyFill}
              stroke={stroke}
              strokeWidth="2.3"
              className="animate-breathe"
            />
          ) : (
            <path
              d={
                isWaking
                  ? "M36 78 C36 52, 52 44, 68 46 C84 48, 90 60, 90 78 Z"
                  : "M38 80 C38 56, 52 48, 66 48 C80 48, 88 58, 88 80 Z"
              }
              fill={bodyFill}
              stroke={stroke}
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
          )}

          {/* Paws */}
          {!isSleeping && (
            <>
              <ellipse
                cx="47"
                cy={isWalking ? "82" : "80"}
                rx="5.5"
                ry="3.6"
                fill={bodyFill}
                stroke={stroke}
                strokeWidth="2.1"
              />
              <ellipse
                cx="76"
                cy={isWalking ? "78" : "80"}
                rx="5.5"
                ry="3.6"
                fill={bodyFill}
                stroke={stroke}
                strokeWidth="2.1"
              />
            </>
          )}

          {/* Head */}
          <g
            transform={
              isSleeping
                ? "translate(-12, 16)"
                : isWaking
                  ? "translate(0, -3)"
                  : "translate(0, 0)"
            }
          >
            {/* Ears */}
            <path
              d="M42 38 L39 20 L53 29"
              fill={bodyFill}
              stroke={stroke}
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            <path
              d="M78 38 L81 20 L67 29"
              fill={bodyFill}
              stroke={stroke}
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            <path d="M44 33 L42.5 24 L50 29" fill={accent} opacity="0.85" />
            <path d="M76 33 L77.5 24 L70 29" fill={accent} opacity="0.85" />

            {/* Head ellipse */}
            <ellipse
              cx="60"
              cy="42"
              rx="20"
              ry="16"
              fill={bodyFill}
              stroke={stroke}
              strokeWidth="2.3"
            />

            {/* Collar accent */}
            <path
              d="M46 56 Q60 61 74 56"
              stroke={accent}
              strokeWidth="3"
              strokeLinecap="round"
            />

            {/* Eyes */}
            {isSleeping ? (
              <>
                <path
                  d="M48 41 Q52 44.5 56 41"
                  stroke={stroke}
                  strokeWidth="2.1"
                  strokeLinecap="round"
                />
                <path
                  d="M64 41 Q68 44.5 72 41"
                  stroke={stroke}
                  strokeWidth="2.1"
                  strokeLinecap="round"
                />
              </>
            ) : isCelebrating ? (
              <>
                <path
                  d="M48 42 Q52 37.5 56 42"
                  stroke={stroke}
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <path
                  d="M64 42 Q68 37.5 72 42"
                  stroke={stroke}
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </>
            ) : (
              <>
                <circle
                  cx={52 + eyeOffsetX}
                  cy="41"
                  r="2.3"
                  fill={stroke}
                />
                <circle
                  cx={68 + eyeOffsetX}
                  cy="41"
                  r="2.3"
                  fill={stroke}
                />
                <circle
                  cx={52.7 + eyeOffsetX}
                  cy="40.2"
                  r="0.7"
                  fill={bodyFill}
                />
                <circle
                  cx={68.7 + eyeOffsetX}
                  cy="40.2"
                  r="0.7"
                  fill={bodyFill}
                />
              </>
            )}

            {/* Nose & Mouth */}
            <path d="M58 45.5 H62 L60 47.8 Z" fill={accent} />
            <path
              d={
                isCelebrating
                  ? "M55 49 Q57.5 52.5 60 49 Q62.5 52.5 65 49"
                  : "M56.5 49.5 Q58.3 51.2 60 49.2 Q61.7 51.2 63.5 49.5"
              }
              stroke={stroke}
              strokeWidth="1.8"
              strokeLinecap="round"
            />

            {/* Whiskers */}
            <path
              d="M42 44 L31 42 M42 47.5 L31 48.5 M78 44 L89 42 M78 47.5 L89 48.5"
              stroke={stroke}
              strokeWidth="1.6"
              strokeLinecap="round"
              opacity="0.78"
            />
          </g>
        </g>
      )}

      {species === "dog" && (
        <g>
          {/* Tail */}
          <path
            d={
              isSleeping
                ? "M89 72 Q100 68 103 60"
                : "M88 66 Q104 54 102 42"
            }
            stroke={stroke}
            strokeWidth="2.5"
            strokeLinecap="round"
            className={isSleeping ? "" : "animate-tail"}
          />

          {/* Body */}
          {isSleeping ? (
            <ellipse
              cx="60"
              cy="69"
              rx="32"
              ry="15.5"
              fill={bodyFill}
              stroke={stroke}
              strokeWidth="2.3"
              className="animate-breathe"
            />
          ) : (
            <path
              d="M34 80 C34 55, 50 48, 67 48 C83 48, 90 58, 90 80 Z"
              fill={bodyFill}
              stroke={stroke}
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
          )}

          {/* Head */}
          <g transform={isSleeping ? "translate(-10, 17)" : "translate(0, 0)"}>
            {/* Floppy Ears */}
            <path
              d="M41 34 C32 36, 30 50, 37 54 C42 54, 43 44, 44 39"
              fill={accent}
              stroke={stroke}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path
              d="M79 34 C88 36, 90 50, 83 54 C78 54, 77 44, 76 39"
              fill={accent}
              stroke={stroke}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />

            <ellipse
              cx="60"
              cy="41"
              rx="19"
              ry="16"
              fill={bodyFill}
              stroke={stroke}
              strokeWidth="2.3"
            />

            {/* Snout patch */}
            <ellipse cx="60" cy="46.5" rx="9" ry="6.5" fill="#E8DCCB" opacity="0.65" />

            {/* Eyes */}
            {isSleeping ? (
              <>
                <path
                  d="M48.5 39.5 Q52 42.5 55.5 39.5"
                  stroke={stroke}
                  strokeWidth="2.1"
                  strokeLinecap="round"
                />
                <path
                  d="M64.5 39.5 Q68 42.5 71.5 39.5"
                  stroke={stroke}
                  strokeWidth="2.1"
                  strokeLinecap="round"
                />
              </>
            ) : (
              <>
                <circle cx={52 + eyeOffsetX} cy="39" r="2.3" fill={stroke} />
                <circle cx={68 + eyeOffsetX} cy="39" r="2.3" fill={stroke} />
              </>
            )}

            {/* Nose & Friendly Smile */}
            <ellipse cx="60" cy="44.5" rx="3.4" ry="2.2" fill={stroke} />
            <path
              d="M56 49 Q60 52.5 64 49"
              stroke={stroke}
              strokeWidth="1.9"
              strokeLinecap="round"
            />
            {isCelebrating && (
              <path
                d="M58.5 51 Q60 56.5 61.5 51"
                fill={accent}
                stroke={stroke}
                strokeWidth="1.3"
              />
            )}
          </g>
        </g>
      )}

      {species === "rabbit" && (
        <g>
          {/* Fluffy Tail */}
          <circle
            cx="84"
            cy="72"
            r="6.5"
            fill={bodyFill}
            stroke={stroke}
            strokeWidth="2.2"
          />

          {/* Body */}
          <ellipse
            cx="60"
            cy="68"
            rx="22"
            ry="15"
            fill={bodyFill}
            stroke={stroke}
            strokeWidth="2.3"
            className={isSleeping ? "animate-breathe" : ""}
          />

          {/* Long Ears */}
          <ellipse
            cx="50"
            cy="20"
            rx="5.5"
            ry="15"
            transform="rotate(-8 50 20)"
            fill={bodyFill}
            stroke={stroke}
            strokeWidth="2.2"
          />
          <ellipse
            cx="70"
            cy="20"
            rx="5.5"
            ry="15"
            transform="rotate(8 70 20)"
            fill={bodyFill}
            stroke={stroke}
            strokeWidth="2.2"
          />
          <ellipse
            cx="50"
            cy="21"
            rx="2.3"
            ry="9.5"
            transform="rotate(-8 50 21)"
            fill={accent}
            opacity="0.85"
          />
          <ellipse
            cx="70"
            cy="21"
            rx="2.3"
            ry="9.5"
            transform="rotate(8 70 21)"
            fill={accent}
            opacity="0.85"
          />

          {/* Head */}
          <ellipse
            cx="60"
            cy="44"
            rx="17.5"
            ry="14.5"
            fill={bodyFill}
            stroke={stroke}
            strokeWidth="2.3"
          />

          {/* Eyes */}
          {isSleeping ? (
            <>
              <path
                d="M49 43 Q52.5 46 56 43"
                stroke={stroke}
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M64 43 Q67.5 46 71 43"
                stroke={stroke}
                strokeWidth="2"
                strokeLinecap="round"
              />
            </>
          ) : (
            <>
              <circle cx={52.5 + eyeOffsetX} cy="42.5" r="2.2" fill={stroke} />
              <circle cx={67.5 + eyeOffsetX} cy="42.5" r="2.2" fill={stroke} />
            </>
          )}

          {/* Nose & Cheeks */}
          <circle cx="46" cy="47" r="2.6" fill={accent} opacity="0.45" />
          <circle cx="74" cy="47" r="2.6" fill={accent} opacity="0.45" />
          <path d="M58.3 46.5 H61.7 L60 48.5 Z" fill={accent} />
          <path
            d="M57 50 Q60 52 63 50"
            stroke={stroke}
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </g>
      )}

      {species === "hamster" && (
        <g>
          {/* Round Chubby Body + Head silhouette */}
          <ellipse
            cx="60"
            cy="60"
            rx="26"
            ry="23"
            fill={bodyFill}
            stroke={stroke}
            strokeWidth="2.3"
            className={isSleeping ? "animate-breathe" : ""}
          />

          {/* Round Ears */}
          <circle
            cx="42"
            cy="41"
            r="6.5"
            fill={bodyFill}
            stroke={stroke}
            strokeWidth="2.2"
          />
          <circle
            cx="78"
            cy="41"
            r="6.5"
            fill={bodyFill}
            stroke={stroke}
            strokeWidth="2.2"
          />
          <circle cx="42" cy="41" r="3" fill={accent} opacity="0.85" />
          <circle cx="78" cy="41" r="3" fill={accent} opacity="0.85" />

          {/* Belly Patch */}
          <ellipse cx="60" cy="70" rx="14" ry="11" fill="#E8DCCB" opacity="0.55" />

          {/* Rosy Cheeks */}
          <circle cx="45.5" cy="56" r="4" fill={accent} opacity="0.45" />
          <circle cx="74.5" cy="56" r="4" fill={accent} opacity="0.45" />

          {/* Eyes */}
          {isSleeping ? (
            <>
              <path
                d="M48 51 Q51.5 54 55 51"
                stroke={stroke}
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M65 51 Q68.5 54 72 51"
                stroke={stroke}
                strokeWidth="2"
                strokeLinecap="round"
              />
            </>
          ) : (
            <>
              <circle cx={51.5 + eyeOffsetX} cy="50.5" r="2.2" fill={stroke} />
              <circle cx={68.5 + eyeOffsetX} cy="50.5" r="2.2" fill={stroke} />
            </>
          )}

          {/* Tiny Nose & Paws */}
          <circle cx="60" cy="54" r="1.9" fill={accent} />
          <path
            d="M57 57.5 Q60 59.8 63 57.5"
            stroke={stroke}
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <ellipse
            cx="50"
            cy="81"
            rx="4.8"
            ry="2.8"
            fill={bodyFill}
            stroke={stroke}
            strokeWidth="2"
          />
          <ellipse
            cx="70"
            cy="81"
            rx="4.8"
            ry="2.8"
            fill={bodyFill}
            stroke={stroke}
            strokeWidth="2"
          />
        </g>
      )}

      {species === "bird" && (
        <g>
          {/* Legs */}
          <path
            d="M54 72 V83 M51 83 H57 M66 72 V83 M63 83 H69"
            stroke={stroke}
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Tail Feathers */}
          <path
            d="M36 56 L18 48 L24 58 L16 62 L35 64"
            fill={accent}
            stroke={stroke}
            strokeWidth="2.1"
            strokeLinejoin="round"
          />

          {/* Plump Body */}
          <ellipse
            cx="58"
            cy="55"
            rx="22"
            ry="18"
            fill={bodyFill}
            stroke={stroke}
            strokeWidth="2.3"
            className={isSleeping ? "animate-breathe" : ""}
          />

          {/* Wing */}
          <path
            d={
              isCelebrating
                ? "M46 50 C52 34, 68 38, 66 56 C58 58, 49 55, 46 50 Z"
                : "M46 54 C54 46, 70 49, 68 62 C59 64, 49 60, 46 54 Z"
            }
            fill={accent}
            opacity="0.9"
            stroke={stroke}
            strokeWidth="2"
          />

          {/* Crest */}
          <path
            d="M64 37 Q67 27 73 30 Q70 35 68 38"
            stroke={stroke}
            strokeWidth="2.1"
            strokeLinecap="round"
          />

          {/* Beak */}
          <path
            d="M78 47 L89 50 L78 54 Z"
            fill={accent}
            stroke={stroke}
            strokeWidth="2"
            strokeLinejoin="round"
          />

          {/* Eye */}
          {isSleeping ? (
            <path
              d="M67 46.5 Q70.5 49 74 46.5"
              stroke={stroke}
              strokeWidth="2"
              strokeLinecap="round"
            />
          ) : (
            <circle cx={70 + eyeOffsetX * 0.6} cy="46" r="2.2" fill={stroke} />
          )}
        </g>
      )}
    </svg>
  );
}
