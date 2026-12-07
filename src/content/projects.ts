export type AnimalSpecies = "cat" | "dog" | "rabbit" | "hamster" | "bird";

export type DoorStyle =
  | "arch"
  | "grid"
  | "capsule"
  | "gable"
  | "monolith"
  | "skylight";

export interface PaletteSwatch {
  name: string;
  hex: string;
  role: string;
}

export interface ProcessStep {
  phase: string;
  title: string;
  detail: string;
}

export interface ShelterProject {
  slug: string;
  roomNumber: string;
  roomName: string;
  title: string;
  client: string;
  category: string;
  year: string;
  role: string;
  isPlaceholder: boolean;
  animal: AnimalSpecies;
  animalName: string;
  curiousNote: string;
  doorStyle: DoorStyle;
  accentTone: string;
  shortDescription: string;
  /** Optional real image path in /public/images/projects/... */
  coverImage: string | null;
  overview: string;
  brief: string;
  challenge: string;
  concept: string;
  process: ProcessStep[];
  moodboardNotes: string[];
  typography: {
    displayFont: string;
    bodyFont: string;
    rationale: string;
    specimenLine: string;
  };
  palette: PaletteSwatch[];
  deliverables: string[];
  outcome: string;
  artworkVariant:
    | "branding"
    | "digital"
    | "packaging"
    | "illustration"
    | "poster"
    | "attic";
}

/**
 * Editable Shelter Rooms & Case Studies.
 * Adding a new object to this array automatically creates both a Shelter Room
 * on the homepage and a dedicated case study route at /rooms/[slug].
 */
export const shelterProjects: ShelterProject[] = [
  {
    slug: "the-branding-den",
    roomNumber: "01",
    roomName: "The Branding Den",
    title: "Kanso Botanical Tea",
    client: "Kanso Tea House (Placeholder Case Study)",
    category: "Brand Identity & Visual System",
    year: "2025",
    role: "Lead Brand & Identity Designer",
    isPlaceholder: true,
    animal: "cat",
    animalName: "Miso the Studio Cat",
    curiousNote: "Someone's curious!",
    doorStyle: "arch",
    accentTone: "#FF7A30",
    shortDescription:
      "Brand identities, logos, typography systems and tactile visual identity work.",
    coverImage: null,
    overview:
      "A sample identity case study demonstrating an editorial brand system built from botanical geometry, crisp Swiss grid discipline, and warm tactile paper tones. Replace with your own brand identity work in src/content/projects.ts.",
    brief:
      "Develop a calm yet unmistakable visual identity for an independent small-batch botanical tea house, spanning logotype, custom seal marks, tin typography, and stationery.",
    challenge:
      "Specialty tea packaging often leans either overly medicinal or heavily ornate. The goal was to strike an effortless balance between quiet Japanese minimalism and friendly shelf presence.",
    concept:
      "Built around a single continuous-stroke botanical leaf mark that doubles as a teacup silhouette. Paired with disciplined tabular labeling and warm terracotta-orange seasonal stamps.",
    process: [
      {
        phase: "01 · Discovery",
        title: "Shelf Audit & Naming Cadence",
        detail:
          "Mapped 24 specialty tea labels to identify overused botanical clichés and establish clear typographic hierarchy."
      },
      {
        phase: "02 · Mark Exploration",
        title: "Monoline Seal & Wordmark",
        detail:
          "Iterated across 40+ ink sketches before refining a balanced optical grid for the primary emblem."
      },
      {
        phase: "03 · System Rollout",
        title: "Grid, Stamps & Stationery",
        detail:
          "Translated the identity into modular label templates, tasting cards, and kraft shipping wraps."
      }
    ],
    moodboardNotes: [
      "Unbleached cotton paper fibers",
      "Stamped apothecary batch numbers",
      "Morning light across stoneware",
      "Hand-inked botanical studies"
    ],
    typography: {
      displayFont: "Space Grotesk",
      bodyFont: "Manrope",
      rationale:
        "Geometric clarity at display scale paired with generous x-height body copy for small tea tin brewing notes.",
      specimenLine: "STEEPED IN QUIET CRAFT — BATCH 04"
    },
    palette: [
      { name: "Warm Cream", hex: "#FFF5E6", role: "Uncoated paper stock" },
      { name: "Charcoal Ink", hex: "#202020", role: "Primary type & seals" },
      { name: "Persimmon", hex: "#FF7A30", role: "Seasonal roast stamp" },
      { name: "Oat Husk", hex: "#E8DCCB", role: "Secondary card stock" }
    ],
    deliverables: [
      "Primary & Secondary Logotypes",
      "Botanical Stamp System",
      "Brand Guidelines Book",
      "Stationery & Menu Suite",
      "Brewing Guide Cards"
    ],
    outcome:
      "Sample placeholder case study — replace with verified client metrics or project outcomes once real portfolio work is added.",
    artworkVariant: "branding"
  },
  {
    slug: "the-digital-burrow",
    roomNumber: "02",
    roomName: "The Digital Burrow",
    title: "Tempo Vinyl Club",
    client: "Tempo Listening Collective (Placeholder Case Study)",
    category: "Social Campaigns & Digital Graphics",
    year: "2025",
    role: "Digital & Motion Graphic Designer",
    isPlaceholder: true,
    animal: "rabbit",
    animalName: "Bramble the Rabbit",
    curiousNote: "Ears perked up!",
    doorStyle: "grid",
    accentTone: "#FF7A30",
    shortDescription:
      "Social media campaigns, kinetic digital graphics and modular launch visuals.",
    coverImage: null,
    overview:
      "A sample digital campaign suite showcasing kinetic social tiles, album release announcements, and modular editorial templates designed for fast-moving cultural drops.",
    brief:
      "Create a recognizable, repeatable social and digital campaign architecture for monthly curated vinyl listening sessions and artist spotlights.",
    challenge:
      "Every monthly release spans a different music genre, yet all digital touchpoints needed to feel unmistakably part of the same editorial house.",
    concept:
      "Concentric groove rings meet bold Swiss modular blocks. Each drop swaps a single accent rhythm while locking typography to a strict 4-column tempo grid.",
    process: [
      {
        phase: "01 · Audit",
        title: "Feed Rhythm & Aspect Ratios",
        detail:
          "Planned 1:1, 4:5, and 9:16 story sequences so typography stays razor-sharp on mobile viewports."
      },
      {
        phase: "02 · Motion Language",
        title: "Turntable Spin & Mask Reveals",
        detail:
          "Defined crisp 300ms snap transitions mimicking a needle dropping onto wax."
      },
      {
        phase: "03 · Toolkit",
        title: "Editable Campaign System",
        detail:
          "Packaged reusable templates with clear color, crop, and type rules for rapid weekly publishing."
      }
    ],
    moodboardNotes: [
      "1960s jazz sleeve typography",
      "Halftone newsprint textures",
      "Tracklist index cards",
      "Amber studio monitor glow"
    ],
    typography: {
      displayFont: "Space Grotesk",
      bodyFont: "Manrope",
      rationale:
        "Tight-tracked grotesque headlines cut cleanly through busy social feeds while tabular numerals keep tracklists aligned.",
      specimenLine: "SIDE A · CURATED PRESSING NO. 18"
    },
    palette: [
      { name: "Vinyl Black", hex: "#141414", role: "Campaign canvas" },
      { name: "Shelter Orange", hex: "#FF7A30", role: "Drop highlight" },
      { name: "Sleeve Cream", hex: "#FFF5E6", role: "Editorial type" },
      { name: "Dust Grey", hex: "#A5A19B", role: "Metadata & timings" }
    ],
    deliverables: [
      "Social Carousel Templates",
      "Animated Release Teasers",
      "Event Banner System",
      "Digital Listening Pass",
      "Newsletter Masthead"
    ],
    outcome:
      "Sample placeholder case study — replace with verified campaign reach, engagement, or client outcomes.",
    artworkVariant: "digital"
  },
  {
    slug: "the-packaging-nest",
    roomNumber: "03",
    roomName: "The Packaging Nest",
    title: "Mori Artisan Roasters",
    client: "Mori Coffee Co. (Placeholder Case Study)",
    category: "Packaging Design & Print Production",
    year: "2024",
    role: "Packaging & Print Designer",
    isPlaceholder: true,
    animal: "dog",
    animalName: "Biscuit the Dog",
    curiousNote: "Fresh roast inside!",
    doorStyle: "capsule",
    accentTone: "#FF7A30",
    shortDescription:
      "Packaging concepts, structural dielines, product graphics and unboxing craft.",
    coverImage: null,
    overview:
      "A sample packaging system centered on die-cut belly bands, bold origin coding, and tactile letterpress details that turn everyday coffee bags into keepsake objects.",
    brief:
      "Design a flexible packaging architecture for six single-origin coffee roasts that keeps print production economical while celebrating each farm's story.",
    challenge:
      "Printing six separate full-bleed bags wasn't viable for small-batch runs. The structure had to rely on one universal pouch paired with expressive modular sleeves.",
    concept:
      "A warm cream matte pouch acts as a neutral shelter, wrapped in vibrant Shelter Orange die-cut tasting bands embossed with origin elevation contours.",
    process: [
      {
        phase: "01 · Structure",
        title: "Dieline & Belly-Band Prototyping",
        detail:
          "Tested paper weights and fold tolerances on physical 250g pouch mockups."
      },
      {
        phase: "02 · Information Architecture",
        title: "Flavor Notes at a Glance",
        detail:
          "Replaced cluttered paragraphs with clean origin stamps, roast meters, and brew icons."
      },
      {
        phase: "03 · Pre-Press",
        title: "Spot Ink & Emboss Prep",
        detail:
          "Prepared production-ready Pantone separations and blind-deboss plates."
      }
    ],
    moodboardNotes: [
      "Kraft parcel twine & wax seals",
      "Topographic elevation lines",
      "Perforated tear strips",
      "Two-color Risograph ink"
    ],
    typography: {
      displayFont: "Space Grotesk",
      bodyFont: "Manrope",
      rationale:
        "Bold uppercase origin codes paired with friendly handwritten tasting annotations.",
      specimenLine: "ELEVATION 1,850M · WASHED PROCESS"
    },
    palette: [
      { name: "Roast Charcoal", hex: "#202020", role: "Base pouch & type" },
      { name: "Crema Cream", hex: "#FFF5E6", role: "Tasting card" },
      { name: "Copper Orange", hex: "#FF7A30", role: "Origin belly band" },
      { name: "Parchment", hex: "#E8DCCB", role: "Outer mailer box" }
    ],
    deliverables: [
      "Structural Belly-Band Dielines",
      "6 Origin Sleeve Variations",
      "Mailer Box Interior Print",
      "Tasting Note Postcards",
      "Roast Seal Stickers"
    ],
    outcome:
      "Sample placeholder case study — update with verified print run specs or retail outcomes.",
    artworkVariant: "packaging"
  },
  {
    slug: "the-illustration-corner",
    roomNumber: "04",
    roomName: "The Illustration Corner",
    title: "Fable & Field Almanac",
    client: "Fable Press (Placeholder Case Study)",
    category: "Editorial Illustration & Storytelling",
    year: "2024",
    role: "Illustrator & Visual Storyteller",
    isPlaceholder: true,
    animal: "hamster",
    animalName: "Pip the Hamster",
    curiousNote: "Sketching quietly...",
    doorStyle: "gable",
    accentTone: "#FF7A30",
    shortDescription:
      "Editorial illustrations, character worlds, spot drawings and visual storytelling.",
    coverImage: null,
    overview:
      "A sample editorial illustration series pairing expressive monoline animal characters with seasonal essays for an independent quarterly print almanac.",
    brief:
      "Illustrate twelve chapter openers and forty spot drawings that bring warmth and quiet humor to essays on slow living and urban wildlife.",
    challenge:
      "Ensure the character drawings felt sophisticated enough for an adult literary journal rather than reading like children's picture-book art.",
    concept:
      "Restrained two-ink compositions — crisp charcoal linework punctuated by deliberate dashes of Shelter Orange — echoing classic mid-century woodblock and ink traditions.",
    process: [
      {
        phase: "01 · Character Sheets",
        title: "Proportion & Line Weight Rules",
        detail:
          "Standardized stroke weight, ear proportions, and expressive posture silhouettes across five woodland species."
      },
      {
        phase: "02 · Composition",
        title: "Editorial Margin Integration",
        detail:
          "Designed spot illustrations that perch on drop caps, wrap around pull quotes, and anchor chapter openers."
      },
      {
        phase: "03 · Print Proofing",
        title: "Uncoated Stock Calibration",
        detail:
          "Adjusted line density for dot gain on warm 115gsm uncoated book paper."
      }
    ],
    moodboardNotes: [
      "Charley Harper geometric poise",
      "Fountain pen nib variations",
      "Marginalia & field sketches",
      "Warm book-cloth bindings"
    ],
    typography: {
      displayFont: "Space Grotesk",
      bodyFont: "Caveat",
      rationale:
        "Clean editorial chapter titles balanced with intimate handwritten margin captions.",
      specimenLine: "CHAPTER IV — NOTES FROM THE BURROW"
    },
    palette: [
      { name: "Book Cream", hex: "#FFF5E6", role: "Page paper" },
      { name: "India Ink", hex: "#202020", role: "Primary line art" },
      { name: "Fox Orange", hex: "#FF7A30", role: "Spot second ink" },
      { name: "Linen", hex: "#E8DCCB", role: "Chapter cloth cover" }
    ],
    deliverables: [
      "12 Full-Page Chapter Openers",
      "40 Marginalia Spot Illustrations",
      "Dust Jacket Artwork",
      "Illustrated Bookmark Set"
    ],
    outcome:
      "Sample placeholder case study — insert verified publication details or print edition notes here.",
    artworkVariant: "illustration"
  },
  {
    slug: "the-poster-playground",
    roomNumber: "05",
    roomName: "The Poster Playground",
    title: "Zurich Sound Biennale",
    client: "Cultural Festival Concept (Placeholder)",
    category: "Poster Design & Experimental Type",
    year: "2024",
    role: "Poster & Typography Designer",
    isPlaceholder: true,
    animal: "bird",
    animalName: "Lark the Songbird",
    curiousNote: "Checking the kerning!",
    doorStyle: "monolith",
    accentTone: "#FF7A30",
    shortDescription:
      "Posters, experimental typographic systems and large-format cultural campaigns.",
    coverImage: null,
    overview:
      "A sample A1 silkscreen poster series exploring rhythm, acoustic tension, and asymmetric Swiss typographic grids for an experimental sound art biennale.",
    brief:
      "Create a three-poster city-wide street series and wayfinding banners that capture acoustic movement purely through letterforms and geometric rhythm.",
    challenge:
      "Communicate sound and vibration visually on static street posters while keeping performance dates and venue details legible from across the street.",
    concept:
      "Oversized letterforms slice across a modular 12-row grid, interrupted by staccato orange bars acting like visual metronomes.",
    process: [
      {
        phase: "01 · Grid Studies",
        title: "Asymmetric Tension",
        detail:
          "Explored overlapping baselines, rotated numerals, and outlined display characters."
      },
      {
        phase: "02 · Scale Testing",
        title: "2-Meter Street Legibility",
        detail:
          "Printed A3 & A1 test strips to verify contrast between outlined titles and solid dates."
      },
      {
        phase: "03 · Screenprint Specs",
        title: "Fluorescent Orange Overprint",
        detail:
          "Built crisp two-layer silkscreen separations on heavy matte charcoal and cream stock."
      }
    ],
    moodboardNotes: [
      "Josef Müller-Brockmann concert posters",
      "Oscilloscope wave intervals",
      "Matte screenprint ink opacity",
      "Street wheatpaste grids"
    ],
    typography: {
      displayFont: "Space Grotesk",
      bodyFont: "Manrope",
      rationale:
        "Sharp geometric terminals hold up cleanly when enlarged to 200pt+ silkscreen display scales.",
      specimenLine: "FREQUENCY · SPACE · ECHO 24"
    },
    palette: [
      { name: "Poster Cream", hex: "#FFF5E6", role: "Edition A paper" },
      { name: "Deep Charcoal", hex: "#202020", role: "Edition B paper" },
      { name: "Signal Orange", hex: "#FF7A30", role: "Acoustic bars" },
      { name: "Pure White", hex: "#FFFFFF", role: "Knockout type" }
    ],
    deliverables: [
      "3× A1 Silkscreen Posters",
      "Wayfinding Totem Graphics",
      "Printed Program Foldout",
      "Festival Pass Lanyard"
    ],
    outcome:
      "Sample placeholder case study — replace with real exhibition or print edition outcomes.",
    artworkVariant: "poster"
  },
  {
    slug: "the-creative-attic",
    roomNumber: "06",
    roomName: "The Creative Attic",
    title: "Paperweight Lab & Zines",
    client: "Self-Initiated Studio Experiments (Placeholder)",
    category: "Experimental Design & Personal Projects",
    year: "2025",
    role: "Creator, Designer & Printmaker",
    isPlaceholder: true,
    animal: "cat",
    animalName: "Socks the Attic Cat",
    curiousNote: "Found a hidden sketch!",
    doorStyle: "skylight",
    accentTone: "#FF7A30",
    shortDescription:
      "Personal experiments, print zines, playful type specimens and miscellaneous craft.",
    coverImage: null,
    overview:
      "An attic filled with personal graphic experiments — Risograph zines, miniature matchbox stickers, typographic calendars, and playful visual essays kept alive between client projects.",
    brief:
      "Carve out a dedicated space for unhurried visual play where unconventional ideas can be tested without client constraints.",
    challenge:
      "Give experimental odds and ends a cohesive home so visitors see the designer's raw curiosity alongside polished client work.",
    concept:
      "A cataloged studio archive numbered like shelter keepsakes — each zine, stamp, and type poster tagged with the year, paper stock, and curiosity prompt.",
    process: [
      {
        phase: "01 · Sketchbooks",
        title: "Daily Ink & Grid Prompts",
        detail:
          "30-minute visual warmups exploring unexpected animal silhouettes and grid-breaking layouts."
      },
      {
        phase: "02 · Risograph",
        title: "Two-Drum Soy Ink Zines",
        detail:
          "Hand-folded 16-page saddle-stitched zines printed in charcoal and fluorescent orange."
      },
      {
        phase: "03 · Archiving",
        title: "Cataloged Edition Numbers",
        detail:
          "Documented each experiment cleanly so techniques feed directly back into commercial client work."
      }
    ],
    moodboardNotes: [
      "Saddle-stitched zine spines",
      "Rubber stamp ink texture",
      "Graph paper sketches",
      "Studio shelf curiosities"
    ],
    typography: {
      displayFont: "Space Grotesk",
      bodyFont: "Caveat",
      rationale:
        "Technical archive tags paired with spontaneous handwritten margin reflections.",
      specimenLine: "ARCHIVE NO. 06 — UNFINISHED IDEAS WELCOME"
    },
    palette: [
      { name: "Kraft Cream", hex: "#FFF5E6", role: "Zine stock" },
      { name: "Ink Charcoal", hex: "#202020", role: "Riso black" },
      { name: "Bright Orange", hex: "#FF7A30", role: "Riso fluo orange" },
      { name: "Warm Stone", hex: "#E8DCCB", role: "Index dividers" }
    ],
    deliverables: [
      "Risograph Mini-Zine Series",
      "Custom Sticker Sheets",
      "365 Type Specimen Cards",
      "Experimental Shelter Marks"
    ],
    outcome:
      "Sample placeholder case study — customize this room with your favorite personal projects and experiments.",
    artworkVariant: "attic"
  }
];

export function getProjectBySlug(slug: string): ShelterProject | undefined {
  return shelterProjects.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  prev: ShelterProject;
  next: ShelterProject;
} {
  const index = shelterProjects.findIndex((p) => p.slug === slug);
  const safeIndex = index === -1 ? 0 : index;
  const prev =
    shelterProjects[
      (safeIndex - 1 + shelterProjects.length) % shelterProjects.length
    ];
  const next = shelterProjects[(safeIndex + 1) % shelterProjects.length];
  return { prev, next };
}
