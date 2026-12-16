// Renders all generated IG feed slides (1080x1350) and story slides (1080x1920)
// from designs/bizzagi/ig/.generated/<post-id>/*.html into
// designs/output/bizzagi/ig/<post-id>/*.png (zero-padded 01.png..06.png for IG-Autopost).
//
// Usage: cd designs && bun run bizzagi/ig/render.ts [--force]

import { chromium, type Browser, type Page } from "playwright";
import { existsSync, mkdirSync, readdirSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
const GEN_DIR = join(SCRIPT_DIR, ".generated");
const OUTPUT_DIR = join(SCRIPT_DIR, "..", "..", "output", "bizzagi", "ig");
const FORCE = process.argv.includes("--force");
const CONCURRENCY = 4;

async function launchBrowser(): Promise<Browser> {
  try {
    return await chromium.launch({ headless: true });
  } catch {
    for (const channel of ["msedge", "chrome"] as const) {
      try {
        console.log(`Falling back to system browser channel: ${channel}`);
        return await chromium.launch({ headless: true, channel });
      } catch {
        // try next
      }
    }
    throw new Error("No Chromium/Edge/Chrome browser found.");
  }
}

async function renderOne(
  browser: Browser,
  htmlPath: string,
  outPath: string,
  width: number,
  height: number,
): Promise<void> {
  const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1 });
  const page: Page = await context.newPage();
  try {
    await page.goto(pathToFileURL(htmlPath).href, { waitUntil: "networkidle", timeout: 25000 });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: outPath, type: "png", fullPage: false });
    console.log(`  OK ${basename(dirname(outPath))}/${basename(outPath)} (${width}x${height})`);
  } finally {
    await context.close();
  }
}

async function main() {
  if (!existsSync(GEN_DIR)) {
    console.log("Nothing in .generated/ — run generate.ts first.");
    process.exit(1);
  }

  const jobs: Array<{ htmlPath: string; outPath: string; width: number; height: number }> = [];
  for (const postDir of readdirSync(GEN_DIR).sort()) {
    const srcDir = join(GEN_DIR, postDir);
    const dstDir = join(OUTPUT_DIR, postDir);
    mkdirSync(dstDir, { recursive: true });
    for (const file of readdirSync(srcDir).filter((f) => f.endsWith(".html")).sort()) {
      const isStory = file === "story.html";
      const outPath = join(dstDir, file.replace(/\.html$/, ".png"));
      if (!FORCE && existsSync(outPath)) continue;
      jobs.push({
        htmlPath: join(srcDir, file),
        outPath,
        width: 1080,
        height: isStory ? 1920 : 1350,
      });
    }
  }

  console.log(`Rendering ${jobs.length} IG slide(s)...\n`);
  if (jobs.length === 0) {
    console.log("All slides already rendered (pass --force to re-render).");
    return;
  }

  const browser = await launchBrowser();
  try {
    for (let i = 0; i < jobs.length; i += CONCURRENCY) {
      const batch = jobs.slice(i, i + CONCURRENCY);
      await Promise.all(batch.map((j) => renderOne(browser, j.htmlPath, j.outPath, j.width, j.height)));
    }
  } finally {
    await browser.close();
  }
  console.log(`\nDone! Output ready in ${OUTPUT_DIR}`);
}

main().catch((err) => {
  console.error("Fatal:", err);
  process.exit(1);
});
