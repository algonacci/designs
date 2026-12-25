// Converts rendered PNGs into the shipping assets under orvix-id/public/.
//   banner_*.png -> orvix-id/public/og/banner_*.webp   (per-route, ~25 KB each)
//   banner_home.png -> orvix-id/public/og.jpg          (site-wide default)
//   banner_home_en.png -> orvix-id/public/og-en.jpg   (default for /en)
//
// The default stays JPEG on purpose: it is the fallback every scraper hits,
// and a few still handle WebP badly.
//
// banner_platform and banner_docs belong to other sites (platform.orvix.id and
// docs.orvix.id), each in its own repository, so they are excluded here and
// shipped by `--platform` / `--docs` instead. Without that split they would be
// written into the compro's og/ directory, where nothing would ever request them.
//
// Usage: cd designs && bun run orvix/seo/convert.ts
//        cd designs && bun run orvix/seo/convert.ts --platform
//        cd designs && bun run orvix/seo/convert.ts --docs
// Pass --force to overwrite existing outputs.

import { readdirSync, existsSync, mkdirSync } from "node:fs";
import { join, dirname, basename } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { siteDir } from "../../seo/sites";

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
const PNG_DIR = join(SCRIPT_DIR, "..", "..", "output", "orvix", "seo");

// Banners for sites that live in other repositories, keyed by CLI flag.
// Every platform route except /login sits behind auth, so one banner covers
// the only link anybody can share there.
const SEPARATE_SITES: Record<string, { key: string; publicDir: string }> = {
  "--platform": {
    key: "banner_platform",
    publicDir: join(SCRIPT_DIR, "..", "..", "..", "orvix-project", "platform", "public"),
  },
  "--docs": {
    key: "banner_docs",
    publicDir: join(SCRIPT_DIR, "..", "..", "..", "orvix-project", "docs", "public"),
  },
};
const SEPARATE_KEYS = new Set(Object.values(SEPARATE_SITES).map((site) => site.key));

const FORCE = process.argv.includes("--force");
const BATCH = 8;

async function convertSeparateSite(key: string, publicDir: string) {
  const png = join(PNG_DIR, key + ".png");
  if (!existsSync(png)) {
    console.log(`No ${key}.png — run generate.ts and render.ts first.`);
    process.exit(1);
  }
  if (!existsSync(publicDir)) mkdirSync(publicDir, { recursive: true });

  // JPEG, and only JPEG. The compro can ship WebP because it also ships an
  // og.jpg fallback; a single-banner site has no fallback to fall back to, and
  // WhatsApp in particular is where these links actually get shared.
  const outJpg = join(publicDir, "og.jpg");
  if (!FORCE && existsSync(outJpg)) {
    console.log("  SKIP og.jpg (exists) — pass --force to overwrite");
    return;
  }
  await sharp(png).jpeg({ quality: 86, progressive: true }).toFile(outJpg);
  console.log("  OK   og.jpg -> " + outJpg);
}

async function main() {
  const flag = Object.keys(SEPARATE_SITES).find((f) => process.argv.includes(f));
  if (flag) {
    const site = SEPARATE_SITES[flag];
    await convertSeparateSite(site.key, site.publicDir);
    return;
  }

  const PUBLIC_DIR = join(siteDir("orvix-id"), "public");
  const OG_DIR = join(PUBLIC_DIR, "og");

  if (!existsSync(PNG_DIR)) {
    console.log("No PNGs at " + PNG_DIR + " — run render.ts first.");
    process.exit(1);
  }

  const pngs = readdirSync(PNG_DIR)
    .filter((f) => f.endsWith(".png"))
    .filter((f) => !SEPARATE_KEYS.has(basename(f, ".png")))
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
          console.log("  SKIP " + name + ".webp (exists)");
          return;
        }
        await sharp(join(PNG_DIR, png)).webp({ quality: 88 }).toFile(outPath);
        console.log("  OK   " + name + ".webp");
      }),
    );
  }

  for (const [home, file] of [["banner_home", "og.jpg"], ["banner_home_en", "og-en.jpg"]]) {
    const homePng = join(PNG_DIR, `${home}.png`);
    if (existsSync(homePng)) {
      await sharp(homePng).jpeg({ quality: 86, progressive: true }).toFile(join(PUBLIC_DIR, file));
      console.log(`\n  OK   ${file} (default, from ${home})`);
    } else {
      console.log(`\n  WARN ${home}.png missing — ${file} left untouched`);
    }
  }

  const done = readdirSync(OG_DIR).filter((f) => f.endsWith(".webp"));
  console.log(`\nDone! ${done.length} WebP files in ${OG_DIR}`);
}

main().catch((err) => {
  console.error("Fatal:", err);
  process.exit(1);
});
