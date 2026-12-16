import { MAP_PROJECTS } from "../mapProjects";

let mapCardsPreloadStarted = false;

/** Warm the browser image cache before scroll reveals map cards. */
export function preloadMapCardImages() {
  if (mapCardsPreloadStarted || typeof window === "undefined") return;
  mapCardsPreloadStarted = true;

  for (const project of MAP_PROJECTS) {
    const { src } = project.image.mapCard;
    const img = new window.Image();
    img.decoding = "async";
    img.src = src;
  }
}