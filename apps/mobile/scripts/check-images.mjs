import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { TRIP } from "../src/hero-journey/data.js";
import { resolveResponsiveAsset } from "../src/hero-journey/images.js";
import {
  buildHeroDestinationsFromApi,
  buildSingleDestinationModel,
} from "../src/services/hero-sync.ts";
import { TASTE_OF_VIETNAM_REGIONS } from "../src/services/vietnam-culture-food.ts";
import { DESTINATION_WORLDS } from "../src/services/vietnam-destination-worlds.ts";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const MOBILE_ROOT = path.resolve(__dirname, "..");
const PUBLIC_DIR = path.join(MOBILE_ROOT, "public");

function parseDimensions(filePath) {
  const buf = fs.readFileSync(filePath);
  if (buf.length < 16) return null;

  // PNG
  if (
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47
  ) {
    return {
      format: "PNG",
      width: buf.readUInt32BE(16),
      height: buf.readUInt32BE(20),
    };
  }

  // WEBP (RIFF....WEBP)
  if (
    buf.toString("ascii", 0, 4) === "RIFF" &&
    buf.toString("ascii", 8, 12) === "WEBP"
  ) {
    const chunk = buf.toString("ascii", 12, 16);
    if (chunk === "VP8X" && buf.length >= 30) {
      const width = 1 + (buf[24] | (buf[25] << 8) | (buf[26] << 16));
      const height = 1 + (buf[27] | (buf[28] << 8) | (buf[29] << 16));
      return { format: "WEBP", width, height };
    }
    if (chunk === "VP8 " && buf.length >= 30) {
      const width = buf.readUInt16LE(26) & 0x3fff;
      const height = buf.readUInt16LE(28) & 0x3fff;
      return { format: "WEBP", width, height };
    }
    if (chunk === "VP8L" && buf.length >= 25) {
      const b0 = buf[21];
      const b1 = buf[22];
      const b2 = buf[23];
      const b3 = buf[24];
      const width = 1 + (((b1 & 0x3f) << 8) | b0);
      const height = 1 + (((b3 & 0xf) << 10) | (b2 << 2) | ((b1 & 0xc0) >> 6));
      return { format: "WEBP", width, height };
    }
  }

  // JPEG
  if (buf[0] === 0xff && buf[1] === 0xd8) {
    let offset = 2;
    while (offset + 9 < buf.length) {
      if (buf[offset] !== 0xff) {
        offset++;
        continue;
      }
      const marker = buf[offset + 1];
      if (marker === 0xd8 || marker === 0xd9) {
        offset += 2;
        continue;
      }
      const len = buf.readUInt16BE(offset + 2);
      if (
        (marker >= 0xc0 && marker <= 0xc3) ||
        (marker >= 0xc5 && marker <= 0xc7) ||
        (marker >= 0xc9 && marker <= 0xcb) ||
        (marker >= 0xcd && marker <= 0xcf)
      ) {
        const height = buf.readUInt16BE(offset + 5);
        const width = buf.readUInt16BE(offset + 7);
        return { format: "JPEG", width, height };
      }
      if (len < 2) break;
      offset += 2 + len;
    }
  }

  return null;
}

const httpIdx = process.argv.indexOf("--http");
const httpBase =
  (httpIdx >= 0 ? process.argv[httpIdx + 1] : "") ||
  process.env.CHECK_IMAGES_BASE_URL ||
  "";

// Collect every destination/landmark/dish entry from data.js & API mapping
const records = [];

function recordDestination(source, dest) {
  records.push({
    source,
    dest: dest.slug || dest.key,
    kind: "hero-bg",
    id: `${dest.slug}-bg`,
    url: dest.bg,
  });
  for (const lm of dest.landmarks || []) {
    records.push({
      source,
      dest: dest.slug || dest.key,
      kind: "landmark",
      id: lm.id || lm.name,
      url: lm.img,
    });
  }
  for (const ds of dest.dishes || []) {
    records.push({
      source,
      dest: dest.slug || dest.key,
      kind: "dish",
      id: ds.id || ds.name,
      url: ds.img,
    });
  }
}

for (const dest of TRIP.destinations) {
  recordDestination("TRIP(data.js)", dest);
}

const apiMapped = buildHeroDestinationsFromApi({
  provinces: [],
  places: [],
  tours: [],
  hotels: [],
  cultureRegions: TASTE_OF_VIETNAM_REGIONS,
  discountPercent: 0,
  sponsoredCampaigns: [],
});
for (const dest of apiMapped) {
  recordDestination("buildHeroDestinationsFromApi", dest);
}

for (const world of DESTINATION_WORLDS) {
  const model = buildSingleDestinationModel({
    idOrSlug: world.id,
    worlds: DESTINATION_WORLDS,
    cultureRegions: TASTE_OF_VIETNAM_REGIONS,
  });
  recordDestination("buildSingleDestinationModel", model);
}

const broken = [];
const checked = [];

for (const row of records) {
  const clean = String(row.url || "").trim();
  if (!clean) {
    broken.push({ ...row, reason: "EMPTY_URL", width: 0, http: "-" });
    continue;
  }
  if (/^https?:\/\//i.test(clean)) {
    broken.push({ ...row, reason: "EXTERNAL_HOTLINK_FORBIDDEN", width: 0, http: "-" });
    continue;
  }
  const diskPath = path.join(PUBLIC_DIR, clean.replace(/^\/+/, ""));
  if (!fs.existsSync(diskPath)) {
    broken.push({ ...row, reason: "FILE_MISSING", width: 0, http: "-" });
    continue;
  }
  const dims = parseDimensions(diskPath);
  if (!dims || dims.width < 640) {
    broken.push({
      ...row,
      reason: dims ? `WIDTH_LT_640 (${dims.width}px)` : "INVALID_IMAGE",
      width: dims?.width || 0,
      http: "-",
    });
    continue;
  }

  const asset = resolveResponsiveAsset(clean, row.id);
  const opt1280Path = path.join(PUBLIC_DIR, asset.src.replace(/^\/+/, ""));
  if (!fs.existsSync(opt1280Path)) {
    broken.push({
      ...row,
      reason: `OPT_WEBP_MISSING (${asset.src})`,
      width: dims.width,
      http: "-",
    });
    continue;
  }

  let httpStatus = httpBase ? "PENDING" : "local-only";
  if (httpBase) {
    try {
      const targetUrl = `${httpBase.replace(/\/$/, "")}${asset.src}`;
      const res = await fetch(targetUrl);
      httpStatus = String(res.status);
      if (res.status !== 200) {
        broken.push({
          ...row,
          reason: `HTTP_${res.status} (${targetUrl})`,
          width: dims.width,
          http: httpStatus,
        });
        continue;
      }
    } catch (err) {
      broken.push({
        ...row,
        reason: `HTTP_ERR: ${err instanceof Error ? err.message : String(err)}`,
        width: dims.width,
        http: "ERR",
      });
      continue;
    }
  }

  checked.push({ ...row, width: dims.width, format: dims.format, http: httpStatus });
}

console.log(`=== TravelAI check:images ===`);
console.log(
  `Checked entries: ${records.length} | Passed: ${checked.length} | Broken/Missing: ${broken.length}`,
);

if (broken.length > 0) {
  console.table(
    broken.map((b) => ({
      Source: b.source,
      Dest: b.dest,
      Kind: b.kind,
      Id: b.id,
      URL: b.url,
      Width: b.width,
      HTTP: b.http,
      Reason: b.reason,
    })),
  );
  process.exit(1);
}
console.log("All hero & destination image checks passed (0 broken items, all >= 640px, all local WebP).");
