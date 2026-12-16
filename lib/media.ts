/** Public image paths — keep in sync with files under `public/images/`. */

export type MapCardImage = {
  src: string;
  width: number;
  height: number;
};

export type SiteImage = {
  src: string;
  width: number;
  height: number;
  /** Small WebP for Qom map pins (~132px display); regenerate via `npm run images:map-cards`. */
  mapCard: MapCardImage;
};

const MAP_CARD_SIZE = { width: 320, height: 400 } as const;

export const MEDIA = {
  hero: {
    src: "/images/hero.jpg",
    width: 6000,
    height: 4000,
    mapCard: {
      src: "/images/hero.jpg",
      ...MAP_CARD_SIZE,
    },
  },
  projects: {
    project1: {
      src: "/images/projects/project-1.jpg",
      width: 6000,
      height: 4000,
      mapCard: {
        src: "/images/projects/map-cards/project-1.webp",
        ...MAP_CARD_SIZE,
      },
    },
    project2: {
      src: "/images/projects/project-2.jpg",
      width: 6000,
      height: 4000,
      mapCard: {
        src: "/images/projects/map-cards/project-2.webp",
        ...MAP_CARD_SIZE,
      },
    },
    project3: {
      src: "/images/projects/project-3.jpg",
      width: 4592,
      height: 3448,
      mapCard: {
        src: "/images/projects/map-cards/project-3.webp",
        ...MAP_CARD_SIZE,
      },
    },
    courtyardResidence: {
      src: "/images/projects/courtyard-residence.jpg",
      width: 3840,
      height: 2160,
      mapCard: {
        src: "/images/projects/map-cards/courtyard-residence.webp",
        ...MAP_CARD_SIZE,
      },
    },
    southSquare: {
      src: "/images/projects/south-square.jpg",
      width: 5455,
      height: 3637,
      mapCard: {
        src: "/images/projects/map-cards/south-square.webp",
        ...MAP_CARD_SIZE,
      },
    },
  },
  services: {
    service1: {
      src: "/images/services/service-1.webp",
      width: 3456,
      height: 5184,
      mapCard: {
        src: "/images/services/service-1.webp",
        ...MAP_CARD_SIZE,
      },
    },
    service2: {
      src: "/images/services/service-2.webp",
      width: 3977,
      height: 5981,
      mapCard: {
        src: "/images/services/service-2.webp",
        ...MAP_CARD_SIZE,
      },
    },
    service3: {
      src: "/images/services/service-3.webp",
      width: 3206,
      height: 5700,
      mapCard: {
        src: "/images/services/service-3.webp",
        ...MAP_CARD_SIZE,
      },
    },
  },
  maps: {
    qomLight: "/images/maps/qom-map-light.jpg",
  },
} as const satisfies {
  hero: SiteImage;
  projects: Record<string, SiteImage>;
  services: Record<string, SiteImage>;
  maps: Record<string, string>;
};