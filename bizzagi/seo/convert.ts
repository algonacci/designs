// Copies the finished banners into Bizzagi/public/assets/img/:
//   banner_*.webp       -> og/banner_*.webp
//   banner_home-id.webp -> og.jpg      (ID default JPEG for WhatsApp/scrapers)
//   banner_home-en.webp -> og-en.jpg   (EN default JPEG)
//
// Usage: cd designs && bun run bizzagi/seo/convert.ts [--force]

import { copyFileSync, existsSync, mkdirSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { siteDir } from "../../seo/sites";

const SOURCE_DIR = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "output", "bizzagi", "seo");
const IMG_DIR = join(siteDir("Bizzagi"), "public", "assets", "img");
const OG_DIR = join(IMG_DIR, "og");
const FORCE = process.argv.includes("--force");

const banners = readdirSync(SOURCE_DIR).filter((f) => f.endsWith(".webp"));
if (banners.length === 0) throw new Error(`No banners in ${SOURCE_DIR}, run render.ts first`);
if (!existsSync(OG_DIR)) mkdirSync(OG_DIR, { recursive: true });

let copied = 0;
for (const file of banners) {
  if (!FORCE && existsSync(join(OG_DIR, file))) continue;
  copyFileSync(join(SOURCE_DIR, file), join(OG_DIR, file));
  copied++;
}
for (const [source, target] of [
  ["banner_home-id.webp", "og.jpg"],
  ["banner_home-en.webp", "og-en.jpg"],
] as const) {
  if (!FORCE && existsSync(join(IMG_DIR, target))) continue;
  await sharp(join(SOURCE_DIR, source)).jpeg({ quality: 86, progressive: true }).toFile(join(IMG_DIR, target));
  console.log(`  OK ${target} (from ${source})`);
}
console.log(`Done! ${copied} of ${banners.length} banners copied to ${OG_DIR}`);
