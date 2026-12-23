// Batch renderer: one Playwright Chromium browser screenshots every banner_*.html
// into designs/output/omniflow/seo/banner_*.webp (1200x630). WebP, because the
// same set as PNG is over 100 MB.
//
// Usage: cd designs && bun run omniflow/seo/render.ts [--force]

import { chromium, type Browser, type Page } from "playwright";
import { existsSync, mkdirSync, readdirSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import sharp from "sharp";

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
const OUTPUT_DIR = join(SCRIPT_DIR, "..", "..", "output", "omniflow", "seo");

const WIDTH = 1200;
const HEIGHT = 630;
const CONCURRENCY = 4;
const FORCE = process.argv.includes("--force");

async function launchBrowser(): Promise<Browser> {
  try {
    return await chromium.launch({ headless: true });
  } catch {
    // Fallback to system Edge/Chrome on Windows if bundled Playwright Chromium is absent
    for (const channel of ["msedge", "chrome"] as const) {
      try {
        console.log(`Falling back to system browser channel: ${channel}`);
        return await chromium.launch({ headless: true, channel });
      } catch {
        // try next
      }
    }
    throw new Error("No Chromium/Edge/Chrome browser found. Run: bun run install-browsers");
  }
}

async function renderOne(page: Page, htmlPath: string, outputPath: string): Promise<void> {
  await page.goto(pathToFileURL(htmlPath).href, {
    waitUntil: "networkidle",
    timeout: 25000,
  });
  await page.evaluate(() => document.fonts.ready);
  const png = await page.screenshot({ type: "png", fullPage: false });
  await sharp(png).webp({ quality: 84 }).toFile(outputPath);
  console.log("  OK " + basename(outputPath));
}

async function main() {
  const htmlFiles = readdirSync(SCRIPT_DIR)
    .filter((f) => f.startsWith("banner_") && f.endsWith(".html"))
    .map((f) => join(SCRIPT_DIR, f))
    .sort();

  if (htmlFiles.length === 0) {
    console.log("No banner HTML files in " + SCRIPT_DIR + ": run generate.ts first.");
    process.exit(1);
  }

  if (!existsSync(OUTPUT_DIR)) mkdirSync(OUTPUT_DIR, { recursive: true });

  const work = htmlFiles.map((f) => ({
    htmlPath: f,
    outputPath: join(OUTPUT_DIR, basename(f).replace(/\.html$/, ".webp")),
  }));

  const pending = FORCE ? work : work.filter((w) => !existsSync(w.outputPath));
  const skipped = work.length - pending.length;
  console.log(`Rendering ${pending.length} banners (${skipped} already done) [${WIDTH}x${HEIGHT}]...\n`);
  if (pending.length === 0) {
    console.log("All done!");
    return;
  }

  const browser = await launchBrowser();
  const context = await browser.newContext({
    viewport: { width: WIDTH, height: HEIGHT },
    deviceScaleFactor: 1,
  });

  try {
    for (let i = 0; i < pending.length; i += CONCURRENCY) {
      const batch = pending.slice(i, i + CONCURRENCY);
      const pages = await Promise.all(batch.map(() => context.newPage()));
      await Promise.all(batch.map((w, idx) => renderOne(pages[idx], w.htmlPath, w.outputPath)));
      await Promise.all(pages.map((p) => p.close()));
    }
  } finally {
    await context.close();
    await browser.close();
  }

  console.log(`\nDone! ${pending.length} banners rendered to ${OUTPUT_DIR}`);
}

main().catch((err) => {
  console.error("Fatal:", err);
  process.exit(1);
});
