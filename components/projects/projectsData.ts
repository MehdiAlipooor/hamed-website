import type { StaticImageData } from "next/image";
import projectImage1 from "@/sources/project-1.jpg";
import projectImage2 from "@/sources/project-2.jpg";
import projectImage3 from "@/sources/project-3.jpg";

export type ProjectVariant = "default" | "landscape" | "portrait" | "square";

export type ProjectItem = {
  kind: "project";
  href: string;
  title: string;
  location: string;
  category: string;
  image: StaticImageData;
  variant: ProjectVariant;
};

export type ExploreAllItem = {
  kind: "explore";
  href: string;
  title: string;
};

export type GalleryItem = ProjectItem | ExploreAllItem;

export const PROJECTS_INTRO_EYEBROW = "Our Builds";

export const PROJECTS_INTRO_HEADING =
  "Good buildings don't shout. They settle into their surroundings, age gracefully, and make the people inside them feel at ease. These projects are our attempt at exactly that.";

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    kind: "project",
    href: "https://www.grounded2026.com/projects/karri-valley-retreat",
    title: "Karri Valley Retreat",
    location: "Pemberton, WA",
    category: "Residential Property",
    image: projectImage1,
    variant: "default",
  },
  {
    kind: "project",
    href: "https://www.grounded2026.com/projects/the-dune-house",
    title: "The Dune House",
    location: "Lancelin, WA",
    category: "Residential Property",
    image: projectImage2,
    variant: "default",
  },
  {
    kind: "project",
    href: "https://www.grounded2026.com/projects/swan-valley-studio",
    title: "Swan Valley Studio",
    location: "Swan Valley, WA",
    category: "Residential Property",
    image: projectImage3,
    variant: "default",
  },
  {
    kind: "explore",
    href: "https://www.grounded2026.com/builds",
    title: "Explore All Projects",
  },
];