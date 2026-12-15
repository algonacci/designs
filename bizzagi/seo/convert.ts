// Converts rendered Bizzagi PNGs into shipping assets inside Bizzagi/assets/img/:
//   banner_*.png       -> Bizzagi/assets/img/og/banner_*.webp   (per-route, ~20-30 KB each)
//   banner_home-id.png -> Bizzagi/assets/img/og.jpg             (ID default JPEG for WhatsApp/scrapers)
//   banner_home-en.png -> Bizzagi/assets/img/og-en.jpg          (EN default JPEG)
//
// Usage: cd designs && bun run bizzagi/seo/convert.ts [--force]

import { existsSync, mkdirSync, readdirSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
const PNG_DIR = join(SCRIPT_DIR, "..", "..", "output", "bizzagi", "seo");
const IMG_DIR = join(SCRIPT_DIR, "..", "..", "..", "Bizzagi", "assets", "img");
const OG_DIR = join(IMG_DIR, "og");

const FORCE = process.argv.includes("--force");
const BATCH = 8;

async function main() {
  if (!existsSync(PNG_DIR)) {
    console.log("No PNGs at " + PNG_DIR + " — run render.ts first.");
    process.exit(1);
  }

  const pngs = readdirSync(PNG_DIR)
    .filter((f) => f.endsWith(".png"))
    .sort();
  if (pngs.length === 0) {
    console.log("No PNGs to convert — run render.ts first.");
    process.exit(1);
  }

  if (!existsSync(OG_DIR)) mkdirSync(OG_DIR, { recursive: true });

  console.log(`Converting ${pngs.length} PNGs to WebP...\n`);
  for (let i = 0; i < pngs.length; i += BATCH) {
    await Promise.all(
      pngs.slice(i, i + BATCH).map(async (png) => {
        const name = basename(png, ".png");
        const outPath = join(OG_DIR, name + ".webp");
        if (!FORCE && existsSync(outPath)) {
          return;
        }
        await sharp(join(PNG_DIR, png)).webp({ quality: 88 }).toFile(outPath);
      }),
    );
  }

  for (const [srcName, dstName] of [
    ["banner_home-id.png", "og.jpg"],
    ["banner_home-en.png", "og-en.jpg"],
  ]) {
    const src = join(PNG_DIR, srcName);
    if (existsSync(src)) {
      await sharp(src).jpeg({ quality: 86, progressive: true }).toFile(join(IMG_DIR, dstName));
      console.log(`  OK ${dstName} (from ${srcName})`);
    }
  }

  const done = readdirSync(OG_DIR).filter((f) => f.endsWith(".webp"));
  console.log(`\nDone! ${done.length} WebP banners written to ${OG_DIR}`);
}

main().catch((err) => {
  console.error("Fatal:", err);
  process.exit(1);
});
