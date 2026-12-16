import projectImage1 from "@/sources/project-1.jpg";
import projectImage2 from "@/sources/project-2.jpg";
import { lngLatToLocal } from "@/lib/qom/projection";
import type { ProjectItem } from "./projectsData";
import { GALLERY_ITEMS } from "./projectsData";

export type MapProject = ProjectItem & {
  year: string;
  lng: number;
  lat: number;
  localX: number;
  localY: number;
};

const PROJECT_SITES: Pick<MapProject, "lng" | "lat" | "year">[] = [
  { lng: 50.8796, lat: 34.6415, year: "۱۴۰۳" },
  { lng: 50.851, lat: 34.652, year: "۱۴۰۲" },
  { lng: 50.912, lat: 34.668, year: "۱۴۰۴" },
  { lng: 50.8295, lat: 34.6318, year: "۱۴۰۱" },
  { lng: 50.8715, lat: 34.6112, year: "۱۴۰۰" },
];

function withSite(
  item: ProjectItem,
  site: (typeof PROJECT_SITES)[number],
): MapProject {
  const { x, y } = lngLatToLocal(site.lng, site.lat);
  return {
    ...item,
    location: "قم",
    year: site.year,
    lng: site.lng,
    lat: site.lat,
    localX: x,
    localY: y,
  };
}

const GALLERY_PROJECTS = GALLERY_ITEMS.filter(
  (item): item is ProjectItem => item.kind === "project",
);

export const MAP_PROJECTS: MapProject[] = [
  ...GALLERY_PROJECTS.map((item, index) =>
    withSite(item, PROJECT_SITES[index] ?? PROJECT_SITES[0]),
  ),
  withSite(
    {
      kind: "project",
      href: "/projects",
      title: "اقامتگاه حیاط‌دار",
      location: "قم",
      category: "مسکونی",
      image: projectImage1,
      variant: "default",
    },
    PROJECT_SITES[3],
  ),
  withSite(
    {
      kind: "project",
      href: "/projects",
      title: "مجتمع میدان جنوب",
      location: "قم",
      category: "مسکونی",
      image: projectImage2,
      variant: "default",
    },
    PROJECT_SITES[4],
  ),
];