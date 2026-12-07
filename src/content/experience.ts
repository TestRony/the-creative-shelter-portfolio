export interface ExperienceEntry {
  id: string;
  company: string;
  designation: string;
  period: string;
  location: string;
  isPlaceholder: boolean;
  isMilestone?: boolean;
  responsibilities: string[];
  highlights: string[];
  relatedProjectSlug?: string;
  relatedProjectLabel?: string;
}

/**
 * Editable Work Experience timeline.
 * Clearly marked as placeholder entries until replaced with your verified work history.
 */
export const experienceEntries: ExperienceEntry[] = [
  {
    id: "exp-1",
    company: "Independent Practice · The Creative Shelter",
    designation: "Graphic Designer & Brand Storyteller (Placeholder)",
    period: "2024 — Present",
    location: "Remote / Editable City",
    isPlaceholder: true,
    isMilestone: true,
    responsibilities: [
      "Replace this entry in src/content/experience.ts with your current role or freelance studio details.",
      "Lead brand identity, packaging, and editorial design engagements from initial moodboard to print production."
    ],
    highlights: [
      "Built modular visual systems tailored for independent makers and cultural projects.",
      "Combined custom illustration with Swiss-inspired typographic rigor."
    ],
    relatedProjectSlug: "the-branding-den",
    relatedProjectLabel: "Visit Room 01 — The Branding Den"
  },
  {
    id: "exp-2",
    company: "Sample Creative Studio (Placeholder)",
    designation: "Mid-Weight Visual & Packaging Designer (Placeholder)",
    period: "2022 — 2024",
    location: "Editable Studio Location",
    isPlaceholder: true,
    responsibilities: [
      "Designed packaging dielines, seasonal campaign visuals, and multi-channel social toolkits.",
      "Prepared print-ready artwork, color separations, and vendor pre-press specifications."
    ],
    highlights: [
      "Collaborated closely with illustrators, printers, and art directors on tactile product launches."
    ],
    relatedProjectSlug: "the-packaging-nest",
    relatedProjectLabel: "Visit Room 03 — The Packaging Nest"
  },
  {
    id: "exp-3",
    company: "Sample Editorial Collective (Placeholder)",
    designation: "Junior Graphic Designer (Placeholder)",
    period: "2020 — 2022",
    location: "Editable City",
    isPlaceholder: true,
    responsibilities: [
      "Assisted with magazine grids, poster layouts, spot illustrations, and typography proofing.",
      "Maintained asset libraries and produced digital adaptation suites for cultural events."
    ],
    highlights: [
      "Developed foundational mastery of editorial spacing, grid systems, and print craft."
    ],
    relatedProjectSlug: "the-poster-playground",
    relatedProjectLabel: "Visit Room 05 — The Poster Playground"
  }
];
