// Reads Bizzagi/data/services.json (ID) and services.en.json (EN) directly so
// OG banners never drift from the live SKU catalog. Generates 1200x630 HTML
// banners into this directory: home, services and terms, plus one per SKU,
// each in ID and EN.
//
// Usage: cd designs && bun run bizzagi/seo/generate.ts

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { siteDir } from "../../seo/sites";

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
const BIZZAGI_DIR = siteDir("Bizzagi");

const catalogId = JSON.parse(readFileSync(join(BIZZAGI_DIR, "data", "services.json"), "utf8"));
const catalogEn = JSON.parse(readFileSync(join(BIZZAGI_DIR, "data", "services.en.json"), "utf8"));
const logoDataUri =
  "data:image/png;base64," +
  readFileSync(join(BIZZAGI_DIR, "public", "assets", "img", "New_bizzagi.png")).toString("base64");

const CATEGORY_ACCENTS: Record<string, string> = {
  "web-app-engineering": "#6fff63",
  "growth-digital-ops": "#34e89e",
  "marketplace-commerce": "#4ade80",
  "security-audits": "#2dd4bf",
  "ai-agents-automation": "#84ff54",
  "data-ai-engineering": "#5eead4",
  "ai-consulting-training": "#a3e635",
  "infrastructure-devops": "#22c98b",
  "tech-training-workshops": "#bef264",
};

const skuCount = catalogId.services.length;
const pillarCount = catalogId.categories.length;
if (catalogEn.services.length !== skuCount) throw new Error("ID and EN catalogs have different SKU counts");
for (const { id } of catalogId.categories) {
  if (!CATEGORY_ACCENTS[id]) throw new Error(`No accent colour for category ${id}`);
}

interface Banner {
  key: string;
  lang: "id" | "en";
  tag: string;
  headline: string;
  subtitle: string;
  metaPill?: string;
  accent: string;
  urlPath: string;
}

const escapeHtml = (text: string): string =>
  String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

function hexToRgba(hex: string, alpha: number): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${alpha.toFixed(2)})`;
}

function hsl(hex: string): [number, number, number] {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r:
        h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
        break;
      case g:
        h = ((b - r) / d + 2) / 6;
        break;
      default:
        h = ((r - g) / d + 4) / 6;
        break;
    }
  }
  return [h * 360, s * 100, l * 100];
}

function hexFromHsl(h: number, s: number, l: number): string {
  s /= 100;
  l /= 100;
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) => {
    const k = (n + h / 30) % 12;
    const c = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return Math.round(255 * c)
      .toString(16)
      .padStart(2, "0");
  };
  return "#" + f(0) + f(8) + f(4);
}

function shiftHue(hex: string, degrees: number): string {
  const [h, s, l] = hsl(hex);
  return hexFromHsl((h + degrees + 360) % 360, s, l);
}

function lighten(hex: string, amount: number): string {
  const [h, s, l] = hsl(hex);
  return hexFromHsl(h, s, Math.min(96, l + amount * 100));
}

function applyGrad(text: string): string {
  if (text.includes("<grad>")) {
    return text.replace(/<grad>/g, '<span class="grad">').replace(/<\/grad>/g, "</span>");
  }
  const safe = escapeHtml(text);
  const words = safe.split(" ");
  if (words.length <= 2) return `<span class="grad">${safe}</span>`;
  const start = Math.max(1, Math.floor(words.length * 0.45));
  words[start] = '<span class="grad">' + words[start];
  words[words.length - 1] += "</span>";
  return words.join(" ");
}

function renderBanner(b: Banner): string {
  const accent2 = shiftHue(b.accent, 22);
  const url = b.urlPath ? `bizzagi.com/${b.urlPath}` : "bizzagi.com";
  const plainHeadline = b.headline.replace(/<[^>]+>/g, "");
  const headlineSize = plainHeadline.length > 44 ? 44 : plainHeadline.length > 34 ? 48 : 54;

  return `<!doctype html>
<html lang="${b.lang}">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width,initial-scale=1.0" />
<title>Bizzagi OG — ${escapeHtml(b.key)}</title>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@600;700&display=swap" rel="stylesheet" />
<style>
*{margin:0;padding:0;box-sizing:border-box;-webkit-font-smoothing:antialiased}
html,body{width:1200px;height:630px;overflow:hidden;font-family:"Plus Jakarta Sans",sans-serif;color:#f3f5f2;background:#080c08}
.canvas{
  position:relative;width:1200px;height:630px;overflow:hidden;
  background:linear-gradient(135deg,#070a07 0%,#0b100b 52%,#101a11 100%);
}
.canvas::before{
  content:"";position:absolute;inset:0;pointer-events:none;z-index:0;
  background:
    radial-gradient(circle at 80% 18%,${hexToRgba(b.accent, 0.16)} 0%,transparent 52%),
    radial-gradient(circle at 14% 85%,${hexToRgba(accent2, 0.10)} 0%,transparent 48%);
}
.bg-grid{
  position:absolute;inset:0;pointer-events:none;z-index:0;
  background-image:
    linear-gradient(rgba(166,176,164,0.05) 1px,transparent 1px),
    linear-gradient(90deg,rgba(166,176,164,0.05) 1px,transparent 1px);
  background-size:56px 56px;
  -webkit-mask-image:linear-gradient(180deg,rgba(0,0,0,0.88),transparent 92%);
  mask-image:linear-gradient(180deg,rgba(0,0,0,0.88),transparent 92%);
}
.frame{
  position:relative;z-index:1;width:100%;height:100%;
  display:flex;flex-direction:column;align-items:center;justify-content:center;
  padding:48px 84px 56px;
}
.brand-logo{
  height:52px;width:auto;display:block;
  filter:drop-shadow(0 6px 26px ${hexToRgba(b.accent, 0.30)});
}
.badge-pill{
  display:inline-flex;align-items:center;gap:8px;
  padding:6px 16px;border-radius:100px;
  border:1px solid ${hexToRgba(b.accent, 0.34)};
  background:${hexToRgba(b.accent, 0.08)};
  color:${lighten(b.accent, 0.12)};
  font-size:13.5px;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;
  font-family:"JetBrains Mono",monospace;
  margin-top:26px;
}
.headline{
  font-family:"Space Grotesk","Plus Jakarta Sans",sans-serif;
  font-size:${headlineSize}px;font-weight:700;line-height:1.12;letter-spacing:-0.03em;
  text-align:center;text-wrap:balance;max-width:960px;margin-top:18px;
  color:#f7faf6;
}
.headline .grad{
  background:linear-gradient(115deg,${lighten(b.accent, 0.18)},${b.accent},${accent2});
  -webkit-background-clip:text;background-clip:text;color:transparent;
}
.sub{
  font-size:21px;line-height:1.45;color:#a6b0a4;
  text-align:center;text-wrap:balance;max-width:780px;margin-top:16px;
  display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;
}
.meta-row{
  display:flex;align-items:center;gap:14px;margin-top:24px;
}
.meta-pill{
  display:inline-flex;align-items:center;
  padding:7px 16px;border-radius:6px;
  border:1px solid rgba(255,255,255,0.14);
  background:rgba(18,24,18,0.86);
  color:#f3f5f2;font-family:"JetBrains Mono",monospace;
  font-size:15px;font-weight:600;
}
.url{
  font-size:16px;font-weight:500;color:#7c877a;
  font-family:"JetBrains Mono",monospace;letter-spacing:0.01em;
}
.accent-line{
  position:absolute;bottom:0;left:0;right:0;height:4px;
  background:linear-gradient(90deg,transparent 8%,${b.accent} 50%,transparent 92%);
  opacity:0.78;z-index:1;
}
</style>
</head>
<body>
  <div class="canvas">
    <div class="bg-grid"></div>
    <div class="frame">
      <img src="${logoDataUri}" alt="Bizzagi" class="brand-logo" />
      <span class="badge-pill">${escapeHtml(b.tag)}</span>
      <h1 class="headline">${applyGrad(b.headline)}</h1>
      <p class="sub">${escapeHtml(b.subtitle)}</p>
      <div class="meta-row">
        ${b.metaPill ? `<span class="meta-pill">${escapeHtml(b.metaPill)}</span>` : ""}
        <span class="url">${escapeHtml(url)}</span>
      </div>
    </div>
    <div class="accent-line"></div>
  </div>
</body>
</html>
`;
}

const banners: Banner[] = [
  {
    key: "home-id",
    lang: "id",
    tag: "SERVICE-AS-A-SOFTWARE · JAKARTA",
    headline: "Hasil Kerja Beres,<br><grad>Bukan Sekadar Tools.</grad>",
    subtitle: `${skuCount} SKU layanan terstandar dengan ruang lingkup tertulis, harga terbuka, dan quality gate sebelum serah terima.`,
    metaPill: `${skuCount} SKU · ${pillarCount} Kategori`,
    accent: "#6fff63",
    urlPath: "",
  },
  {
    key: "home-en",
    lang: "en",
    tag: "SERVICE-AS-A-SOFTWARE · JAKARTA",
    headline: "Completed Work,<br><grad>Not Another Tool.</grad>",
    subtitle: `${skuCount} standardized SKUs with explicit written scopes, transparent USD pricing, and human-in-the-loop quality gates.`,
    metaPill: `${skuCount} SKUs · ${pillarCount} Categories`,
    accent: "#6fff63",
    urlPath: "en",
  },
  {
    key: "services-id",
    lang: "id",
    tag: `KATALOG ${skuCount} SKU · HARGA TERBUKA`,
    headline: "Semua layanan Bizzagi,<br><grad>dalam satu daftar harga.</grad>",
    subtitle: "Web, SEO, marketplace, security, AI, data, consulting, infrastruktur, dan training.",
    metaPill: `${pillarCount} Kategori · 100% Scope Tertulis`,
    accent: "#6fff63",
    urlPath: "services",
  },
  {
    key: "services-en",
    lang: "en",
    tag: `${skuCount} SERVICE SKUS · TRANSPARENT PRICING`,
    headline: "Every Bizzagi service,<br><grad>in one price sheet.</grad>",
    subtitle: "Web, SEO, marketplace, security, AI, data, consulting, infrastructure, and training.",
    metaPill: `${pillarCount} Categories · 100% Fixed Scope`,
    accent: "#6fff63",
    urlPath: "en/services",
  },
  {
    key: "terms-id",
    lang: "id",
    tag: "KETENTUAN & BATAS RUANG LINGKUP",
    headline: "Aturan kerja jelas,<br><grad>tanpa biaya tersembunyi.</grad>",
    subtitle: "Revisi terkunci di Tahap 1, pelunasan sebelum serah terima penuh, dan 100% kepemilikan aset klien.",
    metaPill: "PT Algonacci Sobat Nusantara",
    accent: "#34e89e",
    urlPath: "terms",
  },
  {
    key: "terms-en",
    lang: "en",
    tag: "TERMS & SCOPE BOUNDARIES",
    headline: "Clear operating rules,<br><grad>zero hidden fees.</grad>",
    subtitle: "Revisions locked at Stage 1, full settlement before handoff, and 100% client ownership of deliverables.",
    metaPill: "PT Algonacci Sobat Nusantara",
    accent: "#34e89e",
    urlPath: "en/terms",
  },
];

const catNameId = new Map(catalogId.categories.map((c: any) => [c.id, c.shortName]));
for (const svc of catalogId.services) {
  const price = `Mulai Rp ${Number(svc.priceIdr).toLocaleString("id-ID")}`;
  banners.push({
    key: `sku-id-${svc.slug}`,
    lang: "id",
    tag: `${svc.sku} · ${String(catNameId.get(svc.category) || "LAYANAN").toUpperCase()}`,
    headline: svc.title,
    subtitle: svc.summary,
    metaPill: `${price} · ${svc.turnaround}`,
    accent: CATEGORY_ACCENTS[svc.category] || "#6fff63",
    urlPath: `services/${svc.slug}`,
  });
}

const catNameEn = new Map(catalogEn.categories.map((c: any) => [c.id, c.shortName]));
for (const svc of catalogEn.services) {
  const price = `From $${Number(svc.priceUsd).toLocaleString("en-US")}`;
  banners.push({
    key: `sku-en-${svc.slug}`,
    lang: "en",
    tag: `${svc.sku} · ${String(catNameEn.get(svc.category) || "SERVICE").toUpperCase()}`,
    headline: svc.title,
    subtitle: svc.summary,
    metaPill: `${price} · ${svc.turnaround}`,
    accent: CATEGORY_ACCENTS[svc.category] || "#6fff63",
    urlPath: `en/services/${svc.slug}`,
  });
}

if (!existsSync(SCRIPT_DIR)) mkdirSync(SCRIPT_DIR, { recursive: true });
console.log(`Generating ${banners.length} Bizzagi OG banner HTML files...\n`);
for (const banner of banners) {
  const filename = `banner_${banner.key}.html`;
  writeFileSync(join(SCRIPT_DIR, filename), renderBanner(banner), "utf8");
}
console.log(`Done! ${banners.length} HTML files written to ${SCRIPT_DIR}`);
