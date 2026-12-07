export interface SocialLink {
  label: string;
  href: string;
  handle: string;
  platform: "instagram" | "behance" | "linkedin" | "dribbble" | "mail";
}

export interface SiteConfig {
  siteName: string;
  tagline: string;
  siteUrl: string;
  designer: {
    name: string;
    isPlaceholderProfile: boolean;
    role: string;
    location: string;
    yearsOfExperience: string;
    heroIntro: string;
    aboutHeading: string;
    bioParagraphs: string[];
    philosophy: string;
    interests: string[];
    specializations: string[];
    traits: string[];
    portraitImage: string | null;
    portraitAlt: string;
    resumeUrl: string;
    supervisionNote: string;
  };
  hero: {
    headlineLine1: string;
    headlineLine2: string;
    primaryCta: string;
    secondaryCta: string;
    handwrittenNote: string;
  };
  contact: {
    headline: string;
    supportingHeadline: string;
    supportingCopy: string;
    email: string;
    projectTypes: string[];
    budgetRanges: string[];
    successMessage: string;
  };
  footer: {
    note: string;
    copyrightOwner: string;
  };
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
  animation: {
    enableCustomCursorByDefault: boolean;
    enablePawTrailByDefault: boolean;
    sleepTimeoutMs: number;
    maxVisiblePawPrints: number;
  };
  socials: SocialLink[];
}

/**
 * Central editable portfolio configuration.
 * Replace placeholder strings, portraitImage, resumeUrl, email, and socials
 * with your real details before deploying.
 */
export const siteConfig: SiteConfig = {
  siteName: "The Creative Shelter",
  tagline: "A little shelter for big ideas.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://thecreativeshelter.example",
  designer: {
    name: "Designer Name",
    isPlaceholderProfile: true,
    role: "Graphic Designer & Brand Storyteller",
    location: "Available Worldwide · Editable Studio Location",
    yearsOfExperience: "Editable — e.g. 5+ Years",
    heroIntro:
      "Hello! I'm [Designer Name], a graphic designer who gives ideas a personality, brands a voice and creative projects a place to call home.",
    aboutHeading: "Every shelter needs a human.",
    bioParagraphs: [
      "Welcome inside. This portfolio is built around a simple belief: good graphic design feels like good company — warm, honest, memorable, and crafted with patience.",
      "Replace this editable bio in src/content/site.ts with your real background, creative story, and studio focus. Every room in this shelter showcases how typography, illustration, packaging, and visual identity come together."
    ],
    philosophy:
      "Strip away the noise until only character remains. Whether shaping a tactile tea tin or a bold Swiss poster grid, every detail should earn its place and invite a second look.",
    interests: [
      "Editorial Typography",
      "Tactile Print & Paper",
      "Playful Brand Mascots",
      "Packaging Craft",
      "Bookbinding & Zines",
      "Motion Storytelling"
    ],
    specializations: [
      "Brand Identity Systems",
      "Packaging & Print Design",
      "Editorial & Poster Typography",
      "Custom Illustration & Art Direction"
    ],
    traits: [
      "Detail-obsessed",
      "Story-first thinker",
      "Warm collaborator",
      "Sketchbook carrier"
    ],
    // Set portraitImage to "/images/designer-portrait.jpg" once you place your photo in public/images/
    portraitImage: null,
    portraitAlt: "Minimalist studio portrait placeholder for the designer",
    resumeUrl: "/resume-placeholder.txt",
    supervisionNote: "Officially supervised by imaginary cats."
  },
  hero: {
    headlineLine1: "GOOD DESIGN.",
    headlineLine2: "GOOD COMPANY.",
    primaryCta: "Explore the Shelter",
    secondaryCta: "Meet the Human",
    handwrittenNote: "A little shelter for big ideas."
  },
  contact: {
    headline: "Let's make something worth wagging about.",
    supportingHeadline: "Have an idea that needs a home?",
    supportingCopy:
      "Whether it's a new brand, a creative collaboration or simply a friendly hello, the shelter door is always open.",
    email: "hello@thecreativeshelter.example",
    projectTypes: [
      "Brand Identity Design",
      "Packaging & Print",
      "Editorial & Poster Design",
      "Illustration & Visual Storytelling",
      "Digital & Social Campaign",
      "Art Direction / Other"
    ],
    budgetRanges: [
      "Prefer to discuss",
      "Under $2,000",
      "$2,000 – $5,000",
      "$5,000 – $10,000",
      "$10,000+"
    ],
    successMessage: "Your message has found its way home!"
  },
  footer: {
    note: "Designed with love, coffee and a little animal supervision.",
    copyrightOwner: "The Creative Shelter"
  },
  seo: {
    title: "The Creative Shelter — Graphic Design Portfolio",
    description:
      "A little shelter for big ideas. Explore interactive shelter rooms housing brand identity, packaging, typography, and illustration case studies.",
    keywords: [
      "graphic design portfolio",
      "brand identity",
      "packaging design",
      "editorial typography",
      "illustration",
      "The Creative Shelter"
    ]
  },
  animation: {
    enableCustomCursorByDefault: true,
    enablePawTrailByDefault: true,
    sleepTimeoutMs: 5000,
    maxVisiblePawPrints: 10
  },
  socials: [
    {
      label: "Instagram",
      href: "https://instagram.com",
      handle: "@creativeshelter",
      platform: "instagram"
    },
    {
      label: "Behance",
      href: "https://behance.net",
      handle: "behance.net/creativeshelter",
      platform: "behance"
    },
    {
      label: "LinkedIn",
      href: "https://linkedin.com",
      handle: "linkedin.com/in/creativeshelter",
      platform: "linkedin"
    },
    {
      label: "Email",
      href: "mailto:hello@thecreativeshelter.example",
      handle: "hello@thecreativeshelter.example",
      platform: "mail"
    }
  ]
};
