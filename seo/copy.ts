// Copies finished banners from output/<brand>/seo into the website repo.
// Bizzagi, Orvix and Omniflow have their own convert.ts.
//
// Usage: cd designs && bun run seo/copy.ts <brand> [banner ...]

import { existsSync, mkdirSync, readdirSync } from "node:fs";
import { basename, dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { siteDir } from "./sites";

const slug = (name: string) => name.replace("banner_", "").replace(/_(en|id)$/, "-$1");

const BRANDS: Record<string, { repo: string; target: (name: string) => string }> = {
  algonetwork: { repo: "AlgoNetwork", target: (name) => (name === "banner_home" ? "public/images/banner.png" : `public/images/og/${slug(name)}.jpg`) },
  braincore: { repo: "Braincore-id", target: (name) => `static/images/${name}.webp` },
  ironline: { repo: "ironline-id", target: (name) => `public/og/${slug(name)}.png` },
  megalogic: { repo: "Megalogic", target: (name) => (name === "banner_home" ? "public/opengraph.jpg" : `public/opengraph-${slug(name)}.jpg`) },
  revolta: { repo: "revolta-id", target: (name) => (name === "banner_home" ? "public/og.jpg" : `public/og/${slug(name)}.jpg`) },
};

const [brandName = "", ...only] = process.argv.slice(2);
const brand = BRANDS[brandName];
if (!brand) {
  console.error(`Usage: bun run seo/copy.ts <${Object.keys(BRANDS).join("|")}> [banner ...]`);
  process.exit(1);
}

const source = join(dirname(fileURLToPath(import.meta.url)), "..", "output", brandName, "seo");
const names = readdirSync(source)
  .filter((file) => file.endsWith(".png"))
  .map((file) => basename(file, ".png"))
  .filter((name) => only.length === 0 || only.includes(name));
const unknown = only.filter((name) => !names.includes(name));
if (unknown.length) throw new Error(`Not rendered yet: ${unknown.join(", ")}`);

const root = siteDir(brand.repo);
for (const name of names) {
  const target = join(root, brand.target(name));
  if (!existsSync(dirname(target))) mkdirSync(dirname(target), { recursive: true });
  const image = sharp(join(source, `${name}.png`));
  const { width, height } = await image.metadata();
  if (width !== 1200 || height !== 630) image.resize(1200, 630, { fit: "cover" });
  const type = extname(target);
  if (type === ".webp") image.webp({ quality: 88 });
  else if (type === ".jpg") image.jpeg({ quality: 88, progressive: true });
  else image.png({ compressionLevel: 9 });
  await image.toFile(target);
  console.log(`  OK ${name} -> ${target}`);
}
