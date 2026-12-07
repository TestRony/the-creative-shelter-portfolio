"use client";

import React from "react";

export function ShelterLogoMark({
  className = "h-8 w-8",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Roof / Cat Ears hybrid */}
      <path
        d="M6 19 L12 8 L18 14 H22 L28 8 L34 19"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* House walls */}
      <path
        d="M9 18 V33 H31 V18"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Warm Orange Arch Doorway */}
      <path
        d="M15.5 33 V25 A4.5 4.5 0 0 1 24.5 25 V33 Z"
        fill="#FF7A30"
        stroke="currentColor"
        strokeWidth="1.9"
      />
      {/* Tiny Cat Eyes above doorway */}
      <circle cx="15.5" cy="18.5" r="1.3" fill="currentColor" />
      <circle cx="24.5" cy="18.5" r="1.3" fill="currentColor" />
    </svg>
  );
}

export function ShelterHouseIllustration({
  className = "w-full max-w-[340px]",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 360 280"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Ground line */}
      <path
        d="M16 248 H344"
        stroke="#202020"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M42 256 H128 M218 256 H310"
        stroke="#A5A19B"
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      {/* Chimney & subtle heart smoke */}
      <path
        d="M244 88 V52 H270 V106"
        fill="#FFF5E6"
        stroke="#202020"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M257 42 C257 35, 265 34, 265 28 C265 24, 260 22, 257 25 C254 22, 249 24, 249 28 C249 34, 257 35, 257 42 Z"
        fill="#FF7A30"
        opacity="0.85"
      />

      {/* Side Porch */}
      <path
        d="M48 164 H92 V248 H48 Z"
        fill="#E8DCCB"
        stroke="#202020"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M38 164 L92 134 V164 Z"
        fill="#FF7A30"
        stroke="#202020"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Porch window */}
      <circle
        cx="70"
        cy="196"
        r="11"
        fill="#FFF5E6"
        stroke="#202020"
        strokeWidth="2"
      />
      <path d="M70 185 V207 M59 196 H81" stroke="#202020" strokeWidth="1.5" />

      {/* Main Shelter Body */}
      <path
        d="M92 126 V248 H282 V126"
        fill="#FFF5E6"
        stroke="#202020"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />

      {/* Main Gable Roof */}
      <path
        d="M72 136 L187 54 L302 136"
        stroke="#202020"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M84 136 L187 64 L290 136"
        stroke="#FF7A30"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Attic Round Window + Cat Silhouette */}
      <circle
        cx="187"
        cy="116"
        r="18"
        fill="#202020"
        stroke="#202020"
        strokeWidth="2.2"
      />
      <path
        d="M179 125 L181 114 L185 117 H189 L193 114 L195 125"
        fill="#FF7A30"
      />
      <circle cx="184.5" cy="119.5" r="1.2" fill="#FFF5E6" />
      <circle cx="189.5" cy="119.5" r="1.2" fill="#FFF5E6" />

      {/* Hanging Sign */}
      <rect
        x="110"
        y="150"
        width="54"
        height="26"
        rx="4"
        fill="#E8DCCB"
        stroke="#202020"
        strokeWidth="2"
      />
      <path d="M120 160 H154 M120 167 H144" stroke="#202020" strokeWidth="1.8" strokeLinecap="round" />

      {/* Arched Shelter Door */}
      <path
        d="M158 248 V192 A29 29 0 0 1 216 192 V248 Z"
        fill="#FF7A30"
        stroke="#202020"
        strokeWidth="2.4"
      />
      {/* Door inner detail */}
      <path
        d="M167 248 V194 A20 20 0 0 1 207 194 V248"
        stroke="#202020"
        strokeWidth="1.7"
        strokeDasharray="4 4"
      />
      <circle cx="204" cy="218" r="2.8" fill="#202020" />

      {/* Right Studio Window */}
      <rect
        x="232"
        y="162"
        width="34"
        height="46"
        rx="3"
        fill="#E8DCCB"
        stroke="#202020"
        strokeWidth="2"
      />
      <path d="M249 162 V208 M232 185 H266" stroke="#202020" strokeWidth="1.6" />

      {/* Welcome Mat with Paw */}
      <path
        d="M162 248 L154 260 H220 L212 248 Z"
        fill="#202020"
      />
      <circle cx="187" cy="255" r="2.1" fill="#FF7A30" />
      <circle cx="182" cy="252" r="1" fill="#FF7A30" />
      <circle cx="187" cy="251" r="1" fill="#FF7A30" />
      <circle cx="192" cy="252" r="1" fill="#FF7A30" />
    </svg>
  );
}
