// Reads data.toml and writes one HTML file per page and language into this directory,
// plus one per region from the minimum wage data in Omniflow-id.
// Usage: cd designs && bun run omniflow/seo/generate.ts

import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { siteDir } from "../../seo/sites";

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
const LANGS = ["id", "en", "zh"] as const;
type Lang = (typeof LANGS)[number];
type Copy = [title: string, description: string];
type Page = Partial<Record<Lang, Copy>> & { scene: string };

const PANEL_WIDTH = 690;
const ILLUSTRATION_WIDTH = 1344;

// Crop of img/omniflow/ruko.webp in source pixels: left, top, width.
const SCENES: Record<string, [number, number, number]> = {
  fasad: [130, 90, 470],
  gudang: [800, 345, 440],
  kantor: [690, 62, 380],
  kasir: [156, 462, 437],
  meja: [745, 62, 380],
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
  if (/^(modules|tools)\/[a-z0-9-]+$/.test(scene)) {
    return `<img class="module-art" src="../../img/omniflow/${scene}.webp" alt="">`;
  }
  const crop = SCENES[scene];
  if (!crop) throw new Error(`Unknown scene ${scene}`);
  const [left, top, width] = crop;
  const scale = PANEL_WIDTH / width;
  const style = `width:${Math.round(ILLUSTRATION_WIDTH * scale)}px;left:${Math.round(-left * scale)}px;top:${Math.round(-top * scale)}px`;
  return `<div class="panel"><img src="../../img/omniflow/ruko.webp" alt="" style="${style}"></div>`;
}

function document(lang: Lang, title: string, fonts: string, bodyClass: string, body: string): string {
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<title>Omniflow: ${title}</title>
<link href="https://fonts.googleapis.com/css2?family=${fonts}&display=block" rel="stylesheet">
<link rel="stylesheet" href="banner.css">
</head>
<body class="${bodyClass}">
${body}
</body>
</html>
`;
}

const LOGO = '<img class="logo" src="../../img/omniflow/logo-blue.svg" alt="Omniflow">';

function render(lang: Lang, scene: string, [title, description]: Copy): string {
  const fonts = lang === "zh" ? "Manrope:wght@500;700&family=Noto+Sans+SC:wght@500;700" : "Manrope:wght@500;600;700";
  const size = scene === "ruko" ? 66 : titleSize(title, lang);
  const text = `<div class="text"><h1 style="font-size:${size}px">${title}</h1>${description ? `<p>${description}</p>` : ""}</div>`;
  return document(lang, title, fonts, scene === "ruko" ? "wide" : "", [illustration(scene), LOGO, text].join("\n"));
}

function renderWage(art: string, name: string, amount: string, increase?: string): string {
  const size = Math.min(96, Math.floor(1090 / amount.length));
  const text = `<div class="text"><h1>${name}</h1><b style="font-size:${size}px">${amount}</b><p>per bulan${increase ? `, naik ${increase} dari 2026` : ""}</p></div>`;
  return document("id", name, "Manrope:wght@500;600;700", "wage", [illustration(`tools/${art}`), LOGO, text].join("\n"));
}

const write = (name: string, html: string) => writeFileSync(join(SCRIPT_DIR, `banner_${name}.html`), html, "utf8");

let count = 0;
for (const [key, page] of Object.entries(pages)) {
  for (const lang of LANGS) {
    const copy = page[lang];
    if (!copy) continue;
    const suffix = lang === "en" && key !== "home" ? "" : `-${lang}`;
    write(`${key}${suffix}`, render(lang, page.scene, copy));
    count++;
  }
}

const { UMK_REGION_PAGES, UMK_DATASET, buildRegionView } = await import(join(siteDir("Omniflow-id"), "src/lib/tools/umk.ts"));
const { getRegionArt } = await import(join(siteDir("Omniflow-id"), "src/lib/tools/umk-art.ts"));
for (const region of UMK_REGION_PAGES) {
  const { display2027, kenaikan } = buildRegionView(UMK_DATASET, region);
  if (display2027?.kind !== "nominal") throw new Error(`No 2027 amount for ${region.slug}`);
  write(`umk-${region.slug}-id`, renderWage(getRegionArt(region), `${region.jenis} ${region.label} 2027`, display2027.label, kenaikan?.persen));
  count++;
}
console.log(`Done! ${count} HTML files written to ${SCRIPT_DIR}`);
