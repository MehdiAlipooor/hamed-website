import { lngLatToLocal } from "@/lib/qom/projection";
import { PROJECTS_CATALOG, projectHref } from "./projectsCatalog";
import type { ProjectItem } from "./projectsData";

export type MapProject = ProjectItem & {
  year: string;
  lng: number;
  lat: number;
  localX: number;
  localY: number;
};

export const MAP_PROJECTS: MapProject[] = PROJECTS_CATALOG.map((entry) => {
  const { x, y } = lngLatToLocal(entry.lng, entry.lat);
  return {
    kind: "project",
    slug: entry.slug,
    href: projectHref(entry.slug),
    title: entry.title,
    location: entry.location,
    category: entry.category,
    image: entry.image,
    variant: "default",
    year: entry.year,
    lng: entry.lng,
    lat: entry.lat,
    localX: x,
    localY: y,
  };
});