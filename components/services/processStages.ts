import type { StaticImageData } from "next/image";
import processImage1 from "@/sources/project-1.jpg";
import processImage2 from "@/sources/project-2.jpg";
import processImage3 from "@/sources/project-3.jpg";
import processImage4 from "@/sources/hero (2).jpg";

export const PROCESS_SECTION_LABEL = "P-300 · How a project runs";

export type ProcessStage = {
  badge: string;
  meta: string;
  headline: string;
  title: string;
  description: string;
  image: StaticImageData;
  imageAlt: string;
};

/** Scroll-driven stages — headline replaces the template scale number animation */
export const PROCESS_STAGES: ProcessStage[] = [
  {
    badge: "1:500",
    meta: "Stage 1 · weeks 1 to 4",
    headline: "Walk the site first",
    title: "Site and brief",
    description:
      "We walk the land with you, measure the sun and the neighbours, and agree a budget before any drawing starts.",
    image: processImage1,
    imageAlt: "Architectural sketchbook with a house drawing on concrete",
  },
  {
    badge: "1:100",
    meta: "Stage 2 · weeks 5 to 12",
    headline: "Plans you can walk",
    title: "Plans you can walk",
    description:
      "Three layouts at 1:100, a card model, and one fixed fee for everything that follows.",
    image: processImage2,
    imageAlt: "Construction plans and scale model on a work table",
  },
  {
    badge: "1:20",
    meta: "Stage 3 · weeks 13 to 26",
    headline: "Every joint drawn",
    title: "Every joint drawn",
    description:
      "Planning consent, then details at 1:20 so the builder prices what we drew, not what they guess.",
    image: processImage3,
    imageAlt: "Detailed structural drawings and building materials",
  },
  {
    badge: "1:1",
    meta: "Stage 4 · build and handover",
    headline: "Built at full size",
    title: "Built at full size",
    description:
      "We are on site every week until you hold the keys, and again one year later.",
    image: processImage4,
    imageAlt: "Completed building exterior at dusk",
  },
] as const;