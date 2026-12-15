import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { DOMParser } from "@xmldom/xmldom";
import * as turf from "@turf/turf";
import osmtogeojson from "osmtogeojson";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");

const BBOX = { south: 34.56, west: 50.7, north: 34.74, east: 51.05 };
const CENTER = { lat: 34.639, lng: 50.876 };
const ROOT_TILES_X = 9;
const ROOT_TILES_Y = 5;
const MIN_TILE_DEG = 0.012;
const PAUSE_MS = 900;

function toLocal([lng, lat]) {
  const x =
    (lng - CENTER.lng) *
    Math.cos((CENTER.lat * Math.PI) / 180) *
    111_320;
  const y = (lat - CENTER.lat) * 110_540;
  return [x, y];
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function fetchOsmTileRaw(west, south, east, north) {
  const res = await fetch(
    `https://api.openstreetmap.org/api/0.6/map?bbox=${west},${south},${east},${north}`,
    {
      headers: {
        "User-Agent": "HamedWebsite/1.0 (https://github.com/MehdiAlipooor/hamed-website)",
      },
    },
  );
  const text = await res.text();
  const tooMany = text.includes("too many nodes");
  if (!res.ok || tooMany) {
    const err = new Error(text.slice(0, 100));
    err.tooMany = tooMany;
    throw err;
  }
  return osmtogeojson(new DOMParser().parseFromString(text, "text/xml"));
}

async function fetchTileRecursive(west, south, east, north, sink, depth = 0) {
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
          await fetchTileRecursive(west, south, midLng, midLat, sink, depth + 1);
          await fetchTileRecursive(midLng, south, east, midLat, sink, depth + 1);
          await fetchTileRecursive(west, midLat, midLng, north, sink, depth + 1);
          await fetchTileRecursive(midLng, midLat, east, north, sink, depth + 1);
          return;
        }
        if (attempt === 2) throw error;
        await sleep(2_000);
      }
    }
    sink(geo);
    await sleep(PAUSE_MS);
  } catch {
    /* skip failed leaf */
  }
}

function collectBuildings(geo, out) {
  for (const f of geo.features) {
    if (!f.properties?.building) continue;
    if (f.geometry?.type === "Polygon") {
      out.push(f);
    } else if (f.geometry?.type === "MultiPolygon") {
      for (const ring of f.geometry.coordinates) {
        out.push({
          type: "Feature",
          properties: f.properties,
          geometry: { type: "Polygon", coordinates: ring },
        });
      }
    }
  }
}

function lineWeight(highway) {
  if (!highway) return 0.55;
  if (highway.includes("motorway") || highway.includes("trunk")) return 1.35;
  if (highway.includes("primary")) return 1.1;
  if (highway.includes("secondary")) return 0.95;
  if (highway.includes("tertiary")) return 0.8;
  return 0.62;
}

function loadRoads() {
  const geojson = JSON.parse(
    fs.readFileSync(path.join(root, "data", "qom-osm-roads.geojson"), "utf8"),
  );
  const roads = [];
  for (const f of geojson.features) {
    if (f.geometry?.type !== "LineString") continue;
    const simplified = turf.simplify(f, { tolerance: 0.00003, highQuality: true });
    const coords = simplified.geometry.coordinates
      .map((c) => toLocal(c))
      .filter(([x, y]) => Number.isFinite(x) && Number.isFinite(y));
    if (coords.length < 2) continue;
    roads.push({
      w: lineWeight(f.properties?.highway),
      pts: coords,
    });
  }
  return roads;
}

async function loadBuildings() {
  const raw = [];
  const stepLng = (BBOX.east - BBOX.west) / ROOT_TILES_X;
  const stepLat = (BBOX.north - BBOX.south) / ROOT_TILES_Y;

  for (let yi = 0; yi < ROOT_TILES_Y; yi += 1) {
    for (let xi = 0; xi < ROOT_TILES_X; xi += 1) {
      const west = BBOX.west + xi * stepLng;
      const east = west + stepLng;
      const south = BBOX.south + yi * stepLat;
      const north = south + stepLat;
      process.stdout.write(`Buildings tile ${xi + 1}/${ROOT_TILES_X} row ${yi + 1}... `);
      let count = 0;
      await fetchTileRecursive(west, south, east, north, (geo) => {
        const before = raw.length;
        collectBuildings(geo, raw);
        count += raw.length - before;
      });
      console.log(count);
    }
  }

  const clip = turf.bboxPolygon([BBOX.west, BBOX.south, BBOX.east, BBOX.north]);
  const buildings = [];

  for (const f of raw) {
    try {
      const c = turf.centroid(f);
      if (!turf.booleanPointInPolygon(c, clip)) continue;
      const area = turf.area(f);
      if (area < 28 || area > 120_000) continue;
      const simplified = turf.simplify(f, { tolerance: 0.00002, highQuality: true });
      const ring = simplified.geometry.coordinates[0];
      if (!ring || ring.length < 4) continue;
      const pts = ring.map((c) => toLocal(c));
      buildings.push({ pts });
    } catch {
      /* skip invalid */
    }
    if (buildings.length >= 9_500) break;
  }

  return buildings;
}

console.log("Loading roads from cached OSM extract...");
const roads = loadRoads();
console.log(`Road segments: ${roads.length}`);

console.log("Fetching building footprints from OSM...");
const buildings = await loadBuildings();
console.log(`Building footprints: ${buildings.length}`);

const payload = {
  center: CENTER,
  bbox: BBOX,
  roads,
  buildings,
};

fs.writeFileSync(
  path.join(root, "data", "qom-vector-map.json"),
  JSON.stringify(payload),
);
console.log("Wrote data/qom-vector-map.json");