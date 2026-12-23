// Copies the finished banners into Omniflow-id/public/og/, overwriting older ones.
//
// Usage: cd designs && bun run omniflow/seo/convert.ts

import { copyFileSync, mkdirSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { siteDir } from "../../seo/sites";

const SOURCE_DIR = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "output", "omniflow", "seo");
const OG_DIR = join(siteDir("Omniflow-id"), "public", "og");

const banners = readdirSync(SOURCE_DIR).filter((file) => file.endsWith(".webp"));
if (banners.length === 0) throw new Error(`No banners in ${SOURCE_DIR}, run render.ts first`);

mkdirSync(OG_DIR, { recursive: true });
for (const file of banners) copyFileSync(join(SOURCE_DIR, file), join(OG_DIR, file));
console.log(`Done! ${banners.length} banners copied to ${OG_DIR}`);
