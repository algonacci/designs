// Reads data.toml and writes one HTML file per page and language into this directory.
// Usage: cd designs && bun run omniflow/seo/generate.ts

import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
const LANGS = ["id", "en", "zh"] as const;
type Lang = (typeof LANGS)[number];
type Page = Record<Lang, [title: string, description: string]> & { scene: string };

const PANEL_WIDTH = 690;
const ILLUSTRATION_WIDTH = 1344;

// Crop of img/omniflow/ruko.webp in source pixels: left, top, width.
const SCENES: Record<string, [number, number, number]> = {
  fasad: [130, 90, 470],
  gudang: [800, 345, 440],
  kantor: [690, 62, 380],
  kasir: [156, 462, 437],
  mesin: [615, 330, 400],
  pelanggan: [270, 474, 360],
  truk: [930, 470, 414],
};

const pages = Bun.TOML.parse(readFileSync(join(SCRIPT_DIR, "data.toml"), "utf8")) as Record<string, Page>;

const titleSize = (title: string, lang: Lang) => {
  if (lang === "zh") return /^[\x20-\x7e]+$/.test(title) ? 92 : 78;
  const longest = Math.max(...title.split(/[\s-]/).map((word) => word.length));
  return Math.min(92, Math.floor(700 / longest));
};

function illustration(scene: string): string {
  if (scene === "ruko") return '<img class="shop" src="../../img/omniflow/ruko.webp" alt="">';
  const crop = SCENES[scene];
  if (!crop) throw new Error(`Unknown scene ${scene}`);
  const [left, top, width] = crop;
  const scale = PANEL_WIDTH / width;
  const style = `width:${Math.round(ILLUSTRATION_WIDTH * scale)}px;left:${Math.round(-left * scale)}px;top:${Math.round(-top * scale)}px`;
  return `<div class="panel"><img src="../../img/omniflow/ruko.webp" alt="" style="${style}"></div>`;
}

function render(lang: Lang, { scene, ...copy }: Page): string {
  const [title, description] = copy[lang];
  const fonts = lang === "zh" ? "Manrope:wght@500;700&family=Noto+Sans+SC:wght@500;700" : "Manrope:wght@500;600;700";
  const size = scene === "ruko" ? 66 : titleSize(title, lang);
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<title>Omniflow: ${title}</title>
<link href="https://fonts.googleapis.com/css2?family=${fonts}&display=block" rel="stylesheet">
<link rel="stylesheet" href="banner.css">
</head>
<body class="${scene === "ruko" ? "wide" : ""}">
${illustration(scene)}
<img class="logo" src="../../img/omniflow/logo-blue.svg" alt="Omniflow">
<div class="text"><h1 style="font-size:${size}px">${title}</h1>${description ? `<p>${description}</p>` : ""}</div>
</body>
</html>
`;
}

let count = 0;
for (const [key, page] of Object.entries(pages)) {
  for (const lang of LANGS) {
    const suffix = lang === "en" && key !== "home" ? "" : `-${lang}`;
    writeFileSync(join(SCRIPT_DIR, `banner_${key}${suffix}.html`), render(lang, page), "utf8");
    count++;
  }
}
console.log(`Done! ${count} HTML files written to ${SCRIPT_DIR}`);
