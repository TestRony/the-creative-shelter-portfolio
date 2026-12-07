"use client";

import React from "react";
import type { ShelterProject } from "@/content/projects";
import { withBasePath } from "@/lib/assets";

/**
 * Renders either the user's supplied project image (when coverImage is provided)
 * or an intentional, Swiss-editorial SVG placeholder showcase clearly labeled
 * as sample portfolio artwork.
 */
export function ProjectArtwork({
  project,
  variant = "card",
  className = "",
}: {
  project: ShelterProject;
  variant?: "card" | "hero";
  className?: string;
}) {
  if (project.coverImage) {
    return (
      <div className={`relative h-full w-full overflow-hidden ${className}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={withBasePath(project.coverImage)}
          alt={`${project.title} — ${project.category}`}
          className="h-full w-full object-cover"
          loading={variant === "hero" ? "eager" : "lazy"}
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-charcoal text-warm-cream ${className}`}
    >
      {project.artworkVariant === "branding" && (
        <svg viewBox="0 0 480 340" className="h-full w-full" fill="none">
          <rect width="480" height="340" fill="#202020" />
          <rect x="28" y="28" width="210" height="284" rx="6" fill="#FFF5E6" />
          <circle cx="133" cy="138" r="52" stroke="#202020" strokeWidth="2.5" />
          <path d="M133 96 C152 118, 152 152, 133 176 C114 152, 114 118, 133 96 Z" fill="#FF7A30" />
          <path d="M96 226 H170 M112 242 H154" stroke="#202020" strokeWidth="3" strokeLinecap="round" />
          <rect x="258" y="28" width="194" height="132" rx="6" fill="#FF7A30" />
          <text x="278" y="88" fill="#202020" fontSize="26" fontWeight="700" fontFamily="sans-serif">
            KANSO
          </text>
          <text x="278" y="114" fill="#202020" fontSize="12" fontWeight="600" fontFamily="sans-serif" letterSpacing="3">
            BOTANICAL TEA
          </text>
          <rect x="258" y="178" width="194" height="134" rx="6" fill="#E8DCCB" />
          <circle cx="298" cy="245" r="18" fill="#202020" />
          <circle cx="348" cy="245" r="18" fill="#FF7A30" />
          <circle cx="398" cy="245" r="18" fill="#FFF5E6" stroke="#202020" strokeWidth="2" />
        </svg>
      )}

      {project.artworkVariant === "digital" && (
        <svg viewBox="0 0 480 340" className="h-full w-full" fill="none">
          <rect width="480" height="340" fill="#141414" />
          {/* Vinyl circles */}
          <circle cx="180" cy="170" r="118" fill="#202020" stroke="#E8DCCB" strokeWidth="1.5" />
          <circle cx="180" cy="170" r="88" stroke="#A5A19B" strokeWidth="1" strokeDasharray="6 6" />
          <circle cx="180" cy="170" r="46" fill="#FF7A30" />
          <circle cx="180" cy="170" r="9" fill="#141414" />
          {/* Editorial typography card overlay */}
          <rect x="258" y="54" width="190" height="232" rx="8" fill="#FFF5E6" />
          <text x="278" y="108" fill="#202020" fontSize="30" fontWeight="700" fontFamily="sans-serif">
            TEMPO
          </text>
          <text x="278" y="138" fill="#FF7A30" fontSize="22" fontWeight="700" fontFamily="sans-serif">
            SIDE A · 18
          </text>
          <path d="M278 168 H424 M278 186 H402 M278 204 H378" stroke="#202020" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="278" y="232" width="108" height="28" rx="14" fill="#202020" />
          <text x="298" y="250" fill="#FFF5E6" fontSize="11" fontWeight="600" fontFamily="sans-serif">
            PLAY SESSION
          </text>
        </svg>
      )}

      {project.artworkVariant === "packaging" && (
        <svg viewBox="0 0 480 340" className="h-full w-full" fill="none">
          <rect width="480" height="340" fill="#E8DCCB" />
          {/* Coffee Pouch */}
          <rect x="135" y="34" width="210" height="272" rx="12" fill="#FFF5E6" stroke="#202020" strokeWidth="3" />
          {/* Orange Belly Band */}
          <rect x="135" y="132" width="210" height="104" fill="#FF7A30" stroke="#202020" strokeWidth="3" />
          <text x="162" y="88" fill="#202020" fontSize="24" fontWeight="700" fontFamily="sans-serif">
            MORI
          </text>
          <text x="162" y="108" fill="#202020" fontSize="11" fontWeight="600" letterSpacing="2.5" fontFamily="sans-serif">
            SMALL BATCH ROAST
          </text>
          {/* Topographic contour lines on belly band */}
          <path d="M150 165 Q240 140 330 175" stroke="#202020" strokeWidth="1.8" fill="none" />
          <path d="M150 185 Q240 160 330 195" stroke="#202020" strokeWidth="1.8" fill="none" />
          <text x="162" y="220" fill="#202020" fontSize="14" fontWeight="700" fontFamily="sans-serif">
            1,850M · WASHED
          </text>
        </svg>
      )}

      {project.artworkVariant === "illustration" && (
        <svg viewBox="0 0 480 340" className="h-full w-full" fill="none">
          <rect width="480" height="340" fill="#FFF5E6" />
          {/* Book Spread */}
          <rect x="46" y="42" width="388" height="256" rx="4" fill="#FFF5E6" stroke="#202020" strokeWidth="2.8" />
          <path d="M240 42 V298" stroke="#202020" strokeWidth="2" strokeDasharray="4 4" />
          {/* Left Page Spot Illustration */}
          <circle cx="144" cy="148" r="54" fill="#E8DCCB" />
          <path d="M116 174 C116 142, 134 134, 144 134 C154 134, 172 142, 172 174 Z" fill="#FF7A30" stroke="#202020" strokeWidth="2.2" />
          <circle cx="144" cy="122" r="18" fill="#FFF5E6" stroke="#202020" strokeWidth="2.2" />
          <path d="M130 112 L127 97 L139 106 M158 112 L161 97 L149 106" stroke="#202020" strokeWidth="2.2" strokeLinejoin="round" />
          {/* Right Page Editorial Type */}
          <text x="272" y="102" fill="#202020" fontSize="22" fontWeight="700" fontFamily="sans-serif">
            FABLE &amp;
          </text>
          <text x="272" y="128" fill="#FF7A30" fontSize="22" fontWeight="700" fontFamily="sans-serif">
            FIELD
          </text>
          <path d="M272 156 H400 M272 172 H390 M272 188 H396 M272 204 H360" stroke="#202020" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      )}

      {project.artworkVariant === "poster" && (
        <svg viewBox="0 0 480 340" className="h-full w-full" fill="none">
          <rect width="480" height="340" fill="#202020" />
          {/* Swiss Poster Grid */}
          <rect x="64" y="26" width="166" height="288" fill="#FFF5E6" />
          <rect x="250" y="26" width="166" height="288" fill="#FF7A30" />
          {/* Poster 1 */}
          <text x="78" y="96" fill="#202020" fontSize="42" fontWeight="700" fontFamily="sans-serif">
            ECHO
          </text>
          <rect x="78" y="114" width="138" height="18" fill="#FF7A30" />
          <rect x="78" y="142" width="96" height="18" fill="#202020" />
          <rect x="78" y="170" width="120" height="18" fill="#FF7A30" />
          <text x="78" y="286" fill="#202020" fontSize="11" fontWeight="700" letterSpacing="2" fontFamily="sans-serif">
            ZURICH · 2024
          </text>
          {/* Poster 2 */}
          <circle cx="333" cy="142" r="54" stroke="#202020" strokeWidth="8" />
          <circle cx="333" cy="142" r="24" fill="#202020" />
          <text x="268" y="262" fill="#202020" fontSize="24" fontWeight="700" fontFamily="sans-serif">
            SOUND
          </text>
          <text x="268" y="286" fill="#FFF5E6" fontSize="12" fontWeight="700" letterSpacing="2" fontFamily="sans-serif">
            BIENNALE
          </text>
        </svg>
      )}

      {project.artworkVariant === "attic" && (
        <svg viewBox="0 0 480 340" className="h-full w-full" fill="none">
          <rect width="480" height="340" fill="#202020" />
          {/* Experimental Zines & Stickers */}
          <rect x="54" y="48" width="176" height="244" rx="4" transform="rotate(-4 54 48)" fill="#FFF5E6" stroke="#FF7A30" strokeWidth="2.5" />
          <rect x="234" y="54" width="184" height="232" rx="4" transform="rotate(3 234 54)" fill="#FF7A30" />
          <text x="82" y="128" fill="#202020" fontSize="28" fontWeight="700" fontFamily="sans-serif">
            ZINE 06
          </text>
          <path d="M82 148 H186 M82 164 H164" stroke="#202020" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="326" cy="156" r="46" fill="#202020" />
          <text x="294" y="164" fill="#FFF5E6" fontSize="22" fontWeight="700" fontFamily="sans-serif">
            LAB
          </text>
          <path d="M276 238 H376" stroke="#202020" strokeWidth="3" strokeLinecap="round" />
        </svg>
      )}

      {/* Honest placeholder badge */}
      {project.isPlaceholder && (
        <span className="pointer-events-none absolute bottom-3 right-3 rounded-full border border-warm-cream/25 bg-soft-black/80 px-2.5 py-0.5 text-[10px] font-medium tracking-wider text-warm-cream/85 uppercase">
          Sample Concept Artwork
        </span>
      )}
    </div>
  );
}
