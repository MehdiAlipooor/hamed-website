import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { DOMParser } from "@xmldom/xmldom";
import * as turf from "@turf/turf";
import osmtogeojson from "osmtogeojson";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");

/** Qom urban area — matches reference map framing */
const BBOX = { south: 34.56, west: 50.7, north: 34.74, east: 51.05 };
const CENTER = { lat: 34.639, lng: 50.876 };

const ROOT_TILES_X = 9;
const ROOT_TILES_Y = 5;
const PAUSE_MS = 900;
const MIN_TILE_DEG = 0.012;

function toLocal([lng, lat]) {
  const x =
    (lng - CENTER.lng) *
    Math.cos((CENTER.lat * Math.PI) / 180) *
    111_320;
  const y = (lat - CENTER.lat) * 110_540;
  return [x, y];
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function highwayWeight(highway) {
  if (!highway) return 0;
  if (highway.includes("motorway") || highway.includes("trunk")) return 1;
  if (highway.includes("primary")) return 0.88;
  if (highway.includes("secondary")) return 0.74;
  if (highway.includes("tertiary")) return 0.6;
  if (highway.includes("residential") || highway.includes("living_street"))
    return 0.46;
  if (highway.includes("unclassified")) return 0.4;
  return 0;
}

function sampleSpacingMeters(weight) {
  if (weight >= 0.88) return 38;
  if (weight >= 0.6) return 52;
  return 68;
}

function roadLinesFromGeo(geo) {
  return geo.features.filter(
    (f) =>
      f.geometry?.type === "LineString" &&
      highwayWeight(f.properties?.highway) > 0,
  );
}

async function fetchOsmTileRaw(west, south, east, north) {
  const bbox = `${west},${south},${east},${north}`;
  const url = `https://api.openstreetmap.org/api/0.6/map?bbox=${bbox}`;
  const res = await fetch(url, {
    headers: {
      "User-Agent": "HamedWebsite/1.0 (https://github.com/MehdiAlipooor/hamed-website; local dev)",
    },
  });
  const text = await res.text();
  const tooMany = text.includes("too many nodes");
  if (!res.ok || tooMany) {
    const err = new Error(text.slice(0, 120));
    err.tooMany = tooMany;
    throw err;
  }
  const doc = new DOMParser().parseFromString(text, "text/xml");
  return osmtogeojson(doc);
}

async function fetchTileRecursive(west, south, east, north, features, depth = 0) {
  const lngSpan = east - west;
  const latSpan = north - south;

  try {
    let geo = null;
    for (let attempt = 0; attempt < 3; attempt += 1) {
      try {
        geo = await fetchOsmTileRaw(west, south, east, north);
        break;
      } catch (error) {
        if (error.tooMany && lngSpan > MIN_TILE_DEG && latSpan > MIN_TILE_DEG) {
          const midLng = (west + east) / 2;
          const midLat = (south + north) / 2;
          await fetchTileRecursive(west, south, midLng, midLat, features, depth + 1);
          await fetchTileRecursive(midLng, south, east, midLat, features, depth + 1);
          await fetchTileRecursive(west, midLat, midLng, north, features, depth + 1);
          await fetchTileRecursive(midLng, midLat, east, north, features, depth + 1);
          return;
        }
        if (attempt === 2) throw error;
        await sleep(2_000);
      }
    }
    const lines = roadLinesFromGeo(geo);
    features.push(...lines);
    if (depth === 0) {
      process.stdout.write(`tile [${west.toFixed(2)},${south.toFixed(2)}] `);
    }
    console.log(`${lines.length} roads${depth ? ` (sub ${depth})` : ""}`);
    await sleep(PAUSE_MS);
  } catch (error) {
    console.warn(`skip tile: ${error.message}`);
  }
}

async function fetchAllTiles() {
  const features = [];
  const stepLng = (BBOX.east - BBOX.west) / ROOT_TILES_X;
  const stepLat = (BBOX.north - BBOX.south) / ROOT_TILES_Y;

  for (let yi = 0; yi < ROOT_TILES_Y; yi += 1) {
    for (let xi = 0; xi < ROOT_TILES_X; xi += 1) {
      const west = BBOX.west + xi * stepLng;
      const east = west + stepLng;
      const south = BBOX.south + yi * stepLat;
      const north = south + stepLat;
      await fetchTileRecursive(west, south, east, north, features);
    }
  }

  return { type: "FeatureCollection", features };
}

function dedupeFeatures(features) {
  const seen = new Set();
  const out = [];
  for (const f of features) {
    if (!f.geometry?.coordinates?.length) continue;
    const key = JSON.stringify([
      f.properties?.highway,
      f.geometry.coordinates[0],
      f.geometry.coordinates.at(-1),
    ]);
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(f);
  }
  return out;
}

function buildDots(geojson) {
  const dots = [];
  const maxDots = 32_000;

  const lines = geojson.features.sort(
    (a, b) =>
      highwayWeight(b.properties?.highway) -
      highwayWeight(a.properties?.highway),
  );

  for (const feature of lines) {
    if (dots.length >= maxDots) break;
    const weight = highwayWeight(feature.properties?.highway);
    const spacing = sampleSpacingMeters(weight);
    const lenKm = turf.length(feature, { units: "kilometers" });
    if (lenKm < 0.015) continue;
    const count = Math.max(1, Math.floor((lenKm * 1000) / spacing));

    for (let i = 0; i <= count; i += 1) {
      if (dots.length >= maxDots) break;
      const p = turf.along(feature, (lenKm * i) / count, { units: "kilometers" });
      const [lng, lat] = p.geometry.coordinates;
      const [x, y] = toLocal([lng, lat]);
      const kind =
        weight >= 0.88 ? "major" : weight >= 0.6 ? "arterial" : "street";
      dots.push({ x, y, w: weight, kind });
    }
  }

  const majorLines = lines.filter((f) => highwayWeight(f.properties?.highway) >= 0.6);
  const fillHull = turf.convex(turf.featureCollection(majorLines.slice(0, 600)));

  if (fillHull) {
    const areaBBox = turf.bbox(fillHull);
    const stepM = 300;
    const widthM =
      (areaBBox[2] - areaBBox[0]) *
      Math.cos((CENTER.lat * Math.PI) / 180) *
      111_320;
    const heightM = (areaBBox[3] - areaBBox[1]) * 110_540;
    const cols = Math.ceil(widthM / stepM);
    const rows = Math.ceil(heightM / stepM);

    for (let row = 0; row <= rows && dots.length < maxDots; row += 1) {
      for (let col = 0; col <= cols && dots.length < maxDots; col += 1) {
        const lng =
          areaBBox[0] + ((areaBBox[2] - areaBBox[0]) * col) / Math.max(cols, 1);
        const lat =
          areaBBox[1] + ((areaBBox[3] - areaBBox[1]) * row) / Math.max(rows, 1);
        const pt = turf.point([lng, lat]);
        if (!turf.booleanPointInPolygon(pt, fillHull)) continue;
        const [x, y] = toLocal([lng, lat]);
        dots.push({ x, y, w: 0.2, kind: "fill" });
      }
    }
  }

  return dots;
}

console.log("Fetching Qom from OpenStreetMap (tiled API)...");
const raw = await fetchAllTiles();
const features = dedupeFeatures(raw.features);
console.log(`Unique road features: ${features.length}`);
const collection = { type: "FeatureCollection", features };
const dots = buildDots(collection);

fs.writeFileSync(
  path.join(root, "data", "qom-osm-roads.geojson"),
  JSON.stringify(collection),
);
fs.writeFileSync(
  path.join(root, "data", "qom-dots.json"),
  JSON.stringify({
    center: CENTER,
    source: "openstreetmap-api-0.6",
    bbox: BBOX,
    dots,
  }),
);

console.log(`Wrote ${dots.length} dots to data/qom-dots.json`);