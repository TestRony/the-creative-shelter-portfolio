export type CareMetaphor =
  | "cat-swatches"
  | "cat-monogram"
  | "bird-social"
  | "dog-packaging"
  | "rabbit-editorial"
  | "rabbit-pencil"
  | "hamster-desk"
  | "bird-typography"
  | "dog-direction";

export interface CareService {
  id: string;
  stationNumber: string;
  name: string;
  metaphor: CareMetaphor;
  description: string;
  deliverables: string[];
}

export interface CreativeTool {
  name: string;
  shortCode: string;
  category: string;
}

/**
 * Editable Care Centre services & software stack.
 * Communicates capability through clear deliverables rather than arbitrary percentage bars.
 */
export const careServices: CareService[] = [
  {
    id: "brand-identity",
    stationNumber: "01",
    name: "Brand Identity Design",
    metaphor: "cat-swatches",
    description:
      "Cohesive visual worlds built from color psychology, typography systems, and memorable brand character.",
    deliverables: ["Identity Systems", "Brand Guidelines", "Color & Type Rules"]
  },
  {
    id: "logo-design",
    stationNumber: "02",
    name: "Logo Design",
    metaphor: "cat-monogram",
    description:
      "Distinctive wordmarks, symbols, and monograms engineered to stay crisp from a stamp to a billboard.",
    deliverables: ["Primary Wordmark", "Responsive Marks", "Vector Master Files"]
  },
  {
    id: "social-media",
    stationNumber: "03",
    name: "Social Media Design",
    metaphor: "bird-social",
    description:
      "Scroll-stopping campaign kits and modular editorial templates that keep feeds unmistakably on-brand.",
    deliverables: ["Campaign Toolkits", "Carousel Systems", "Motion Templates"]
  },
  {
    id: "packaging",
    stationNumber: "04",
    name: "Packaging Design",
    metaphor: "dog-packaging",
    description:
      "Tactile boxes, sleeves, labels, and unboxing moments designed for shelf presence and print reality.",
    deliverables: ["Structural Dielines", "Print-Ready Artwork", "Foil & Emboss Specs"]
  },
  {
    id: "editorial",
    stationNumber: "05",
    name: "Editorial Design",
    metaphor: "rabbit-editorial",
    description:
      "Paced multi-page publications, lookbooks, and zines where grid discipline meets storytelling warmth.",
    deliverables: ["Books & Zines", "Lookbooks", "Grid Architecture"]
  },
  {
    id: "illustration",
    stationNumber: "06",
    name: "Illustration",
    metaphor: "rabbit-pencil",
    description:
      "Original line-art mascots, spot illustrations, and bespoke visual narratives full of personality.",
    deliverables: ["Brand Mascots", "Editorial Spot Art", "Custom Icon Sets"]
  },
  {
    id: "advertising",
    stationNumber: "07",
    name: "Advertising Creatives",
    metaphor: "hamster-desk",
    description:
      "Sharp campaign visuals, posters, and launch key-art crafted to communicate an idea in half a glance.",
    deliverables: ["Key Visuals", "OOH Posters", "Launch Banners"]
  },
  {
    id: "typography",
    stationNumber: "08",
    name: "Typography",
    metaphor: "bird-typography",
    description:
      "Custom lettering treatments, expressive poster type, and finely tuned typographic hierarchies.",
    deliverables: ["Custom Lettering", "Type Pairing", "Display Specimens"]
  },
  {
    id: "art-direction",
    stationNumber: "09",
    name: "Art Direction",
    metaphor: "dog-direction",
    description:
      "End-to-end visual direction aligning photography, illustration, print craft, and digital touchpoints.",
    deliverables: ["Moodboards", "Shoot Direction", "Creative Oversight"]
  }
];

export const creativeTools: CreativeTool[] = [
  { name: "Adobe Photoshop", shortCode: "Ps", category: "Retouching & Mockups" },
  { name: "Adobe Illustrator", shortCode: "Ai", category: "Vectors & Brand Marks" },
  { name: "Adobe InDesign", shortCode: "Id", category: "Editorial & Pre-Press" },
  { name: "Figma", shortCode: "Fg", category: "Systems & Digital UI" },
  { name: "Adobe After Effects", shortCode: "Ae", category: "Motion & Type" },
  { name: "Procreate / Sketchbook", shortCode: "Pr", category: "Illustration & Roughs" }
];
