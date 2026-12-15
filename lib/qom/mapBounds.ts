import { lngLatToLocal } from "./projection";

export const QOM_BBOX = {
  south: 34.56,
  west: 50.7,
  north: 34.74,
  east: 51.05,
} as const;

const corners = [
  lngLatToLocal(QOM_BBOX.west, QOM_BBOX.south),
  lngLatToLocal(QOM_BBOX.east, QOM_BBOX.south),
  lngLatToLocal(QOM_BBOX.west, QOM_BBOX.north),
  lngLatToLocal(QOM_BBOX.east, QOM_BBOX.north),
];

export const QOM_MAP_BOUNDS = {
  minX: Math.min(...corners.map((c) => c.x)),
  maxX: Math.max(...corners.map((c) => c.x)),
  minY: Math.min(...corners.map((c) => c.y)),
  maxY: Math.max(...corners.map((c) => c.y)),
};

export const QOM_MAP_SIZE = {
  width: QOM_MAP_BOUNDS.maxX - QOM_MAP_BOUNDS.minX,
  depth: QOM_MAP_BOUNDS.maxY - QOM_MAP_BOUNDS.minY,
};

export const QOM_MAP_CENTER = {
  x: (QOM_MAP_BOUNDS.minX + QOM_MAP_BOUNDS.maxX) / 2,
  y: (QOM_MAP_BOUNDS.minY + QOM_MAP_BOUNDS.maxY) / 2,
};