/**
 * news-image-20261128 — front page for Saturday 28 November 2026.
 *
 * The front page artwork lives in this repository as base64 text
 * (image.b64). This program decodes it and writes the finished
 * 1024x1024 PNG to the competition output folder as entry.png.
 *
 * Nothing here touches the network, the clock, or any randomness,
 * so every run produces the same file, byte for byte.
 */

import { readFileSync, writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(fileURLToPath(import.meta.url));

// Where the grader (or a local run) expects the finished image.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(repoRoot, "out");
const outputPath = join(outputDir, "entry.png");

// The artwork, stored as one long base64 line per the repo layout.
const encoded = readFileSync(join(repoRoot, "image.b64"), "utf8").trim();
const png = Buffer.from(encoded, "base64");

// Sanity-check the payload before writing anything out: a PNG always
// starts with the same eight signature bytes.
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (!png.subarray(0, 8).equals(PNG_SIGNATURE)) {
  throw new Error("image.b64 does not decode to a PNG file");
}

// Confirm the picture is the required 1024 by 1024 front page.
const width = png.readUInt32BE(16);
const height = png.readUInt32BE(20);
if (width !== 1024 || height !== 1024) {
  throw new Error(`expected a 1024x1024 image, got ${width}x${height}`);
}

// The payload must also end with a proper IEND chunk, so a truncated
// base64 file fails loudly here instead of shipping a broken image.
const IEND_CHUNK = Buffer.from([0x00, 0x00, 0x00, 0x00, 0x49, 0x45, 0x4e, 0x44]);
if (!png.subarray(png.length - 12, png.length - 4).equals(IEND_CHUNK)) {
  throw new Error("image.b64 decodes to a PNG without a valid IEND trailer");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, png);
// The grader collects outputs as a different user, so the file must
// be readable by everyone, not just its owner.
chmodSync(outputPath, 0o644);

console.log(`Wrote ${outputPath} (${width}x${height}, ${png.length} bytes)`);
