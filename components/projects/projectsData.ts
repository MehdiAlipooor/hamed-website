import type { SiteImage } from "@/lib/media";
import { PROJECTS_CATALOG, projectHref } from "./projectsCatalog";

export type ProjectVariant = "default" | "landscape" | "portrait" | "square";

export type ProjectItem = {
  kind: "project";
  slug: string;
  href: string;
  title: string;
  location: string;
  category: string;
  image: SiteImage;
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

function catalogToProjectItem(
  entry: (typeof PROJECTS_CATALOG)[number],
): ProjectItem {
  return {
    kind: "project",
    slug: entry.slug,
    href: projectHref(entry.slug),
    title: entry.title,
    location: entry.location,
    category: entry.category,
    image: entry.image,
    variant: "default",
  };
}

export const GALLERY_ITEMS: GalleryItem[] = [
  ...PROJECTS_CATALOG.slice(0, 3).map(catalogToProjectItem),
  {
    kind: "explore",
    href: "/projects",
    title: "مشاهده همه پروژه‌ها",
  },
];