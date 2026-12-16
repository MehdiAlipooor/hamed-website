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

export const PROJECTS_INTRO_EYEBROW = "پروژه‌های ما";

export const PROJECTS_INTRO_HEADING =
  "ساختمان‌های خوب فریاد نمی‌زنند؛ در محیط خود جا می‌گیرند، با آرامش کهنه می‌شوند و به ساکنان‌شان آرامش می‌دهند. این پروژه‌ها تلاش ماست برای همین هدف.";

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    kind: "project",
    href: "/projects",
    title: "مجتمع مسکونی باغ‌مهدی",
    location: "قم",
    category: "مسکونی",
    image: projectImage1,
    variant: "default",
  },
  {
    kind: "project",
    href: "/projects",
    title: "ویلای شهری صفائیه",
    location: "قم",
    category: "مسکونی",
    image: projectImage2,
    variant: "default",
  },
  {
    kind: "project",
    href: "/projects",
    title: "استودیو معماری پردیسان",
    location: "قم",
    category: "تجاری و مسکونی",
    image: projectImage3,
    variant: "default",
  },
  {
    kind: "explore",
    href: "/projects",
    title: "مشاهده همه پروژه‌ها",
  },
];