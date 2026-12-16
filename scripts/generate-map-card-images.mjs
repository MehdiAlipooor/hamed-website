import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const outDir = path.join(root, "public", "images", "projects", "map-cards");

const CARD_WIDTH = 320;
const CARD_HEIGHT = 400;

const sources = [
  { in: "public/images/projects/project-1.jpg", out: "project-1.webp" },
  { in: "public/images/projects/project-2.jpg", out: "project-2.webp" },
  { in: "public/images/projects/project-3.jpg", out: "project-3.webp" },
  {
    in: "public/images/projects/courtyard-residence.jpg",
    out: "courtyard-residence.webp",
  },
  { in: "public/images/projects/south-square.jpg", out: "south-square.webp" },
];

fs.mkdirSync(outDir, { recursive: true });

for (const { in: inputRel, out: outputName } of sources) {
  const inputPath = path.join(root, inputRel);
  const outputPath = path.join(outDir, outputName);
  await sharp(inputPath)
    .resize(CARD_WIDTH, CARD_HEIGHT, { fit: "cover", position: "centre" })
    .webp({ quality: 82, effort: 4 })
    .toFile(outputPath);
  const { size } = fs.statSync(outputPath);
  console.log(`${outputName}  ${Math.round(size / 1024)} KB`);
}