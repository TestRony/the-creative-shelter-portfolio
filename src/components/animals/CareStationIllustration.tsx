"use client";

import React from "react";
import type { CareMetaphor } from "@/content/services";

export function CareStationIllustration({
  metaphor,
  className = "h-16 w-16",
}: {
  metaphor: CareMetaphor;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 72 72"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {metaphor === "cat-swatches" && (
        <g>
          {/* Fanned Pantone swatches */}
          <rect x="28" y="14" width="16" height="34" rx="2" transform="rotate(-14 28 14)" fill="#FFF5E6" stroke="#FFF5E6" strokeWidth="1.6" />
          <rect x="35" y="13" width="16" height="34" rx="2" fill="#FF7A30" stroke="#FFF5E6" strokeWidth="1.6" />
          <rect x="42" y="16" width="16" height="34" rx="2" transform="rotate(14 42 16)" fill="#E8DCCB" stroke="#FFF5E6" strokeWidth="1.6" />
          {/* Little cat head peeking */}
          <path d="M16 40 L14 27 L23 33 H29 L38 27 L36 40" fill="#202020" stroke="#FFF5E6" strokeWidth="1.8" strokeLinejoin="round" />
          <circle cx="26" cy="44" r="12" fill="#202020" stroke="#FFF5E6" strokeWidth="1.8" />
          <circle cx="22" cy="43" r="1.4" fill="#FFF5E6" />
          <circle cx="30" cy="43" r="1.4" fill="#FFF5E6" />
          <path d="M24.5 46.5 H27.5 L26 48.2 Z" fill="#FF7A30" />
        </g>
      )}

      {metaphor === "cat-monogram" && (
        <g>
          {/* Precision Bezier circle & anchor points */}
          <circle cx="38" cy="34" r="18" stroke="#FF7A30" strokeWidth="1.8" strokeDasharray="3 3" />
          <rect x="35" y="13" width="6" height="6" fill="#FFF5E6" />
          <rect x="35" y="49" width="6" height="6" fill="#FFF5E6" />
          {/* Cat silhouette inside circle */}
          <path d="M29 36 L27 25 L35 30 H41 L49 25 L47 36" fill="#202020" stroke="#FFF5E6" strokeWidth="1.8" strokeLinejoin="round" />
          <ellipse cx="38" cy="39" rx="10" ry="8" fill="#202020" stroke="#FFF5E6" strokeWidth="1.8" />
          <circle cx="34.5" cy="38.5" r="1.2" fill="#FFF5E6" />
          <circle cx="41.5" cy="38.5" r="1.2" fill="#FFF5E6" />
          <path d="M36.8 41.5 H39.2 L38 43 Z" fill="#FF7A30" />
        </g>
      )}

      {metaphor === "bird-social" && (
        <g>
          {/* Social card frames */}
          <rect x="14" y="18" width="28" height="34" rx="4" stroke="#FFF5E6" strokeWidth="1.8" />
          <path d="M20 26 H36 M20 32 H30" stroke="#FF7A30" strokeWidth="2" strokeLinecap="round" />
          {/* Bird perched on frame corner */}
          <ellipse cx="47" cy="24" rx="9" ry="7" fill="#202020" stroke="#FFF5E6" strokeWidth="1.8" />
          <path d="M55 22 L62 24 L55 26 Z" fill="#FF7A30" />
          <circle cx="51" cy="22.5" r="1.2" fill="#FFF5E6" />
          <path d="M38 24 L30 20 L33 26 Z" fill="#FF7A30" />
        </g>
      )}

      {metaphor === "dog-packaging" && (
        <g>
          {/* Stacked parcel boxes */}
          <rect x="32" y="28" width="24" height="22" rx="2" fill="#202020" stroke="#FFF5E6" strokeWidth="1.8" />
          <path d="M44 28 V50 M32 37 H56" stroke="#FF7A30" strokeWidth="1.8" />
          <rect x="36" y="16" width="16" height="12" rx="2" fill="#FF7A30" stroke="#FFF5E6" strokeWidth="1.6" />
          {/* Dog peeking beside box */}
          <circle cx="22" cy="41" r="10" fill="#202020" stroke="#FFF5E6" strokeWidth="1.8" />
          <path d="M13 38 C10 42, 11 49, 15 48" stroke="#FF7A30" strokeWidth="3" strokeLinecap="round" />
          <circle cx="21" cy="39.5" r="1.3" fill="#FFF5E6" />
          <circle cx="26" cy="39.5" r="1.3" fill="#FFF5E6" />
          <ellipse cx="23.5" cy="43.5" rx="2" ry="1.3" fill="#FFF5E6" />
        </g>
      )}

      {metaphor === "rabbit-editorial" && (
        <g>
          {/* Open editorial book spread */}
          <path d="M14 26 Q25 22 36 27 Q47 22 58 26 V52 Q47 48 36 53 Q25 48 14 52 Z" fill="#202020" stroke="#FFF5E6" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M36 27 V53 M20 34 H30 M20 40 H28 M42 34 H52" stroke="#FF7A30" strokeWidth="1.8" strokeLinecap="round" />
          {/* Rabbit ears peeking from behind spread */}
          <ellipse cx="30" cy="16" rx="3" ry="8" transform="rotate(-10 30 16)" fill="#202020" stroke="#FFF5E6" strokeWidth="1.6" />
          <ellipse cx="42" cy="16" rx="3" ry="8" transform="rotate(10 42 16)" fill="#202020" stroke="#FFF5E6" strokeWidth="1.6" />
        </g>
      )}

      {metaphor === "rabbit-pencil" && (
        <g>
          {/* Pencil diagonal */}
          <path d="M48 14 L56 22 L32 46 L22 48 L24 38 Z" fill="#FF7A30" stroke="#FFF5E6" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M22 48 L27 47 L23 43 Z" fill="#FFF5E6" />
          {/* Rabbit holding pencil */}
          <ellipse cx="22" cy="24" rx="2.6" ry="7" transform="rotate(-8 22 24)" fill="#202020" stroke="#FFF5E6" strokeWidth="1.6" />
          <ellipse cx="30" cy="24" rx="2.6" ry="7" transform="rotate(8 30 24)" fill="#202020" stroke="#FFF5E6" strokeWidth="1.6" />
          <circle cx="26" cy="36" r="8.5" fill="#202020" stroke="#FFF5E6" strokeWidth="1.8" />
          <circle cx="23.5" cy="35" r="1.2" fill="#FFF5E6" />
          <circle cx="28.5" cy="35" r="1.2" fill="#FFF5E6" />
        </g>
      )}

      {metaphor === "hamster-desk" && (
        <g>
          {/* Miniature creative desk + lamp */}
          <path d="M14 52 H58 M20 52 V60 M52 52 V60" stroke="#FFF5E6" strokeWidth="1.8" strokeLinecap="round" />
          <rect x="26" y="34" width="22" height="16" rx="2" fill="#202020" stroke="#FF7A30" strokeWidth="1.8" />
          {/* Hamster head */}
          <circle cx="20" cy="42" r="8" fill="#202020" stroke="#FFF5E6" strokeWidth="1.8" />
          <circle cx="15" cy="35" r="2.8" fill="#202020" stroke="#FFF5E6" strokeWidth="1.5" />
          <circle cx="25" cy="35" r="2.8" fill="#202020" stroke="#FFF5E6" strokeWidth="1.5" />
          <circle cx="18" cy="41.5" r="1.1" fill="#FFF5E6" />
          <circle cx="22" cy="41.5" r="1.1" fill="#FFF5E6" />
        </g>
      )}

      {metaphor === "bird-typography" && (
        <g>
          {/* Type specimen 'Aa' */}
          <text x="14" y="48" fill="#FFF5E6" fontSize="26" fontWeight="700" fontFamily="sans-serif">
            Aa
          </text>
          <path d="M14 52 H58" stroke="#FF7A30" strokeWidth="1.8" strokeLinecap="round" />
          {/* Bird adjusting serif/baseline */}
          <ellipse cx="50" cy="24" rx="8.5" ry="6.5" fill="#202020" stroke="#FFF5E6" strokeWidth="1.8" />
          <path d="M57 22 L63 24 L57 26 Z" fill="#FF7A30" />
          <circle cx="53" cy="22.5" r="1.2" fill="#FFF5E6" />
        </g>
      )}

      {metaphor === "dog-direction" && (
        <g>
          {/* Viewfinder frame */}
          <path d="M16 24 V16 H24 M48 16 H56 V24 M16 48 V56 H24 M48 56 H56 V48" stroke="#FF7A30" strokeWidth="2.2" strokeLinecap="round" />
          {/* Dog centered inside frame */}
          <circle cx="36" cy="36" r="11" fill="#202020" stroke="#FFF5E6" strokeWidth="1.8" />
          <path d="M26 32 C23 36, 24 44, 28 43 M46 32 C49 36, 48 44, 44 43" stroke="#FF7A30" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="32.5" cy="35" r="1.3" fill="#FFF5E6" />
          <circle cx="39.5" cy="35" r="1.3" fill="#FFF5E6" />
          <ellipse cx="36" cy="39" rx="2.2" ry="1.4" fill="#FFF5E6" />
        </g>
      )}
    </svg>
  );
}
