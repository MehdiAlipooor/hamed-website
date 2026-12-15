import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as turf from "@turf/turf";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");

const CENTER = { lat: 34.64, lng: 50.876 };

function toLocal([lng, lat]) {
  const x =
    (lng - CENTER.lng) *
    Math.cos((CENTER.lat * Math.PI) / 180) *
    111_320;
  const y = (lat - CENTER.lat) * 110_540;
  return [x, y];
}

const geo = JSON.parse(
  fs.readFileSync(path.join(root, "data", "qom-map.geojson"), "utf8"),
);

const dots = [];
const boundary = geo.features.find((f) => f.properties?.kind === "boundary");
const roads = geo.features.filter((f) => f.properties?.kind === "road");

if (boundary) {
  const bbox = turf.bbox(boundary);
  const stepM = 220;
  const widthM =
    (bbox[2] - bbox[0]) *
    Math.cos((CENTER.lat * Math.PI) / 180) *
    111_320;
  const heightM = (bbox[3] - bbox[1]) * 110_540;
  const cols = Math.ceil(widthM / stepM);
  const rows = Math.ceil(heightM / stepM);

  for (let row = 0; row <= rows; row += 1) {
    for (let col = 0; col <= cols; col += 1) {
      const lng =
        bbox[0] + ((bbox[2] - bbox[0]) * col) / Math.max(cols, 1);
      const lat =
        bbox[1] + ((bbox[3] - bbox[1]) * row) / Math.max(rows, 1);
      const pt = turf.point([lng, lat]);
      if (!turf.booleanPointInPolygon(pt, boundary)) continue;
      const [x, y] = toLocal([lng, lat]);
      dots.push({ x, y, w: 0.35, kind: "fill" });
    }
  }
}

for (const feature of roads) {
  const lenKm = turf.length(feature, { units: "kilometers" });
  const count = Math.max(2, Math.floor((lenKm * 1000) / 65));
  const along = turf.along(feature, 0, { units: "kilometers" });

  for (let i = 0; i <= count; i += 1) {
    const dist = (lenKm * i) / count;
    const p = turf.along(feature, dist, { units: "kilometers" });
    const [lng, lat] = p.geometry.coordinates;
    const [x, y] = toLocal([lng, lat]);
    dots.push({ x, y, w: 0.85, kind: "road" });
    if (i % 2 === 0) {
      dots.push({ x: x + 12, y: y - 8, w: 0.5, kind: "road" });
    }
  }
}

const ring = turf.lineString(boundary.geometry.coordinates[0]);
const ringLen = turf.length(ring, { units: "kilometers" });
const ringCount = Math.floor((ringLen * 1000) / 90);
for (let i = 0; i < ringCount; i += 1) {
  const p = turf.along(ring, (ringLen * i) / ringCount, {
    units: "kilometers",
  });
  const [x, y] = toLocal(p.geometry.coordinates);
  dots.push({ x, y, w: 0.7, kind: "edge" });
}

const out = {
  center: CENTER,
  bounds: { widthM: 18_000, heightM: 14_000 },
  dots,
};

fs.writeFileSync(
  path.join(root, "data", "qom-dots.json"),
  JSON.stringify(out),
);
console.log(`Wrote ${dots.length} dots`);