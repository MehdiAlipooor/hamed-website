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

/** Shrine, ring road, north Qom, southwest district */
const PROJECT_SITES: Pick<MapProject, "lng" | "lat" | "year">[] = [
  { lng: 50.8796, lat: 34.6415, year: "2024" },
  { lng: 50.851, lat: 34.652, year: "2023" },
  { lng: 50.912, lat: 34.668, year: "2025" },
  { lng: 50.8295, lat: 34.6318, year: "2022" },
  /** Lower-center Qom (red-mark area on large layout) */
  { lng: 50.8715, lat: 34.6112, year: "2021" },
];

function withSite(
  item: ProjectItem,
  site: (typeof PROJECT_SITES)[number],
): MapProject {
  const { x, y } = lngLatToLocal(site.lng, site.lat);
  return {
    ...item,
    location: "Qom, IR",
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
      href: "https://www.grounded2026.com/projects/karri-valley-retreat",
      title: "Courtyard Residence",
      location: "Qom, IR",
      category: "Residential Property",
      image: projectImage1,
      variant: "default",
    },
    PROJECT_SITES[3],
  ),
  withSite(
    {
      kind: "project",
      href: "https://www.grounded2026.com/projects/the-dune-house",
      title: "South Plaza Residence",
      location: "Qom, IR",
      category: "Residential Property",
      image: projectImage2,
      variant: "default",
    },
    PROJECT_SITES[4],
  ),
];