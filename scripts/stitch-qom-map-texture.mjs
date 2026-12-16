import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");

const BBOX = { south: 34.56, west: 50.7, north: 34.74, east: 51.05 };
const ZOOM = 13;
const TILE = 256;
const TILE_URL = "https://tile.openstreetmap.org/{z}/{x}/{y}.png";

function lon2tile(lon, z) {
  return Math.floor(((lon + 180) / 360) * 2 ** z);
}

function lat2tile(lat, z) {
  const rad = (lat * Math.PI) / 180;
  return Math.floor(
    ((1 - Math.log(Math.tan(rad) + 1 / Math.cos(rad)) / Math.PI) / 2) * 2 ** z,
  );
}

async function fetchTile(z, x, y) {
  const url = TILE_URL.replace("{z}", z).replace("{x}", x).replace("{y}", y);
  const res = await fetch(url, {
    headers: {
      "User-Agent": "HamedWebsite/1.0 (local dev; contact@novinnosaz.com)",
    },
  });
  if (!res.ok) throw new Error(`Tile ${x}/${y}: ${res.status}`);
  return Buffer.from(await res.arrayBuffer());
}

const xMin = lon2tile(BBOX.west, ZOOM);
const xMax = lon2tile(BBOX.east, ZOOM);
const yMin = lat2tile(BBOX.north, ZOOM);
const yMax = lat2tile(BBOX.south, ZOOM);

const cols = xMax - xMin + 1;
const rows = yMax - yMin + 1;
const width = cols * TILE;
const height = rows * TILE;

console.log(`Stitching ${cols}x${rows} tiles @ z${ZOOM} → ${width}x${height}`);

const composites = [];
let n = 0;
for (let y = yMin; y <= yMax; y += 1) {
  for (let x = xMin; x <= xMax; x += 1) {
    n += 1;
    process.stdout.write(`\rTile ${n}/${cols * rows}...`);
    const buf = await fetchTile(ZOOM, x, y);
    composites.push({
      input: buf,
      left: (x - xMin) * TILE,
      top: (y - yMin) * TILE,
    });
    await new Promise((r) => setTimeout(r, 80));
  }
}

const outPath = path.join(root, "public", "images", "maps", "qom-map-light.jpg");
fs.mkdirSync(path.dirname(outPath), { recursive: true });
await sharp({
  create: {
    width,
    height,
    channels: 3,
    background: "#eef1f5",
  },
})
  .composite(composites)
  .modulate({ saturation: 0.25, brightness: 1.22 })
  .linear(1.08, -(255 * 0.06))
  .jpeg({ quality: 88, mozjpeg: true })
  .toFile(outPath);

console.log(`\nWrote ${outPath}`);