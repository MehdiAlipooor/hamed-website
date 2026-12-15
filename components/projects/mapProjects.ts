import type { ProjectItem } from "./projectsData";
import { GALLERY_ITEMS } from "./projectsData";
import { lngLatToLocal } from "@/lib/qom/projection";

export type MapProject = ProjectItem & {
  year: string;
  lng: number;
  lat: number;
  localX: number;
  localY: number;
};

/** Near shrine, ring road, and north Qom */
const PROJECT_SITES: Pick<MapProject, "lng" | "lat" | "year">[] = [
  { lng: 50.8796, lat: 34.6415, year: "2024" },
  { lng: 50.851, lat: 34.652, year: "2023" },
  { lng: 50.912, lat: 34.668, year: "2025" },
];

export const MAP_PROJECTS: MapProject[] = GALLERY_ITEMS.filter(
  (item): item is ProjectItem => item.kind === "project",
).map((item, index) => {
  const site = PROJECT_SITES[index] ?? PROJECT_SITES[0];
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
});