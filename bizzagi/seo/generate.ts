// Reads Bizzagi/data/services.json (ID) and services.en.json (EN) directly so
// OG banners never drift from the live SKU catalog. Writes 1200x630 HTML here:
// home, services and terms, plus one per SKU, each in ID and EN. The blog is ID only.
//
// Usage: cd designs && bun run bizzagi/seo/generate.ts

import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { siteDir } from "../../seo/sites";

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
const DATA_DIR = join(siteDir("Bizzagi"), "data");

type Lang = "id" | "en";
interface Service {
  sku: string;
  slug: string;
  category: string;
  title: string;
  priceIdr?: number;
  priceUsd?: number;
  priceNote: string;
  turnaround: string;
}
interface Catalog {
  categories: { id: string; shortName: string }[];
  services: Service[];
}

const read = (file: string): Catalog => JSON.parse(readFileSync(join(DATA_DIR, file), "utf8"));
const catalogs: Record<Lang, Catalog> = { id: read("services.json"), en: read("services.en.json") };
if (catalogs.id.services.length !== catalogs.en.services.length) {
  throw new Error("ID and EN catalogs have different SKU counts");
}

const HOME_SKUS = ["BZ-001", "BZ-003", "BZ-007", "BZ-014"];

const COPY = {
  id: {
    home: "Hasil kerja beres,<br>bukan sekadar tools.",
    services: (count: number) => `${count} layanan,<br>satu daftar harga.`,
    terms: "Aturan kerja jelas,<br>tanpa biaya tersembunyi.",
    rules: ["Revisi terkunci di Tahap 1", "Pelunasan sebelum serah terima penuh", "Aset 100% milik klien"],
    startingPrice: "Harga mulai",
  },
  en: {
    home: "Completed work,<br>not another tool.",
    services: (count: number) => `${count} services,<br>one price sheet.`,
    terms: "Clear operating rules,<br>zero hidden fees.",
    rules: ["Revisions locked at Stage 1", "Full settlement before handoff", "100% client ownership of deliverables"],
    startingPrice: "Starting price",
  },
};

const escapeHtml = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const price = (service: Service, lang: Lang) =>
  lang === "id"
    ? `Rp ${Number(service.priceIdr).toLocaleString("id-ID")}`
    : `$${Number(service.priceUsd).toLocaleString("en-US")}`;

// Some SKUs are priced per request or per batch, so the unit has to be on the banner.
const priceLabel = (service: Service, lang: Lang) =>
  /^(Harga per|Price per|Monthly)/.test(service.priceNote)
    ? service.priceNote.split(/[.(]/)[0].trim()
    : COPY[lang].startingPrice;

const duration = ({ turnaround }: Service, lang: Lang) => {
  if (lang === "id") return /^\d+ hari kerja$/.test(turnaround) ? `Selesai ${turnaround}` : turnaround;
  return /^\d+ business days?$/.test(turnaround) ? `Done in ${turnaround}` : turnaround;
};

const LOGO = '<img class="logo" src="../../img/bizzagi/bizzagi-horizontal.png" alt="Bizzagi">';

const page = (lang: Lang, title: string, body: string, bodyClass = "") => `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<title>Bizzagi: ${escapeHtml(title)}</title>
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@500;600;700&display=block" rel="stylesheet">
<link rel="stylesheet" href="banner.css">
</head>
<body class="${bodyClass}">
${body}
</body>
</html>
`;

const table = (rows: string[][]) =>
  `<table>${rows.map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`).join("\n")}</table>`;

const headed = (headline: string, body: string) => `<div class="head"><h1>${headline}</h1>${LOGO}</div>\n${body}`;

const banners: Record<string, string> = {};
for (const lang of ["id", "en"] as const) {
  const { services, categories } = catalogs[lang];
  const copy = COPY[lang];

  const featured = HOME_SKUS.map((sku) => {
    const service = services.find((item) => item.sku === sku);
    if (!service) throw new Error(`${sku} is not in the ${lang} catalog`);
    return [service.sku, service.title, price(service, lang)];
  });
  banners[`home-${lang}`] = page(lang, "home", headed(copy.home, table(featured)));

  const counts = categories.map(({ id, shortName }) => {
    const count = services.filter((service) => service.category === id).length;
    return `<li>${escapeHtml(shortName)}<b>${count}</b></li>`;
  });
  banners[`services-${lang}`] = page(
    lang,
    "services",
    headed(copy.services(services.length), `<ul class="categories">${counts.join("\n")}</ul>`),
  );

  const rules = copy.rules.map((rule) => `<li>${escapeHtml(rule)}</li>`);
  banners[`terms-${lang}`] = page(lang, "terms", headed(copy.terms, `<ul class="rules">${rules.join("\n")}</ul>`), "dark");

  for (const service of services) {
    banners[`sku-${lang}-${service.slug}`] = page(
      lang,
      service.title,
      `<div class="code"><p>${service.sku}</p>${LOGO}</div>
<h1 class="title">${escapeHtml(service.title)}</h1>
<div class="price"><b>${price(service, lang)}</b><p>${escapeHtml(priceLabel(service, lang))}<br>${escapeHtml(duration(service, lang))}</p></div>`,
    );
  }
}

const GEO_SKUS = { "BZ-003": "B2B website design", "BZ-007": "Technical SEO + GEO audit", "BZ-008": "SEO & GEO article pack" };
const geoRows = Object.entries(GEO_SKUS).map(([sku, label]) => {
  const service = catalogs.en.services.find((item) => item.sku === sku);
  if (!service) throw new Error(`${sku} is not in the en catalog`);
  return [sku, label, price(service, "en")];
});
banners["geo-agency-en"] = page("en", "geo agency", headed("B2B SaaS websites<br>and GEO for<br>Southeast Asia.", table(geoRows)), "long");

const blogTopics = ["SEO dan content marketing", "Social media dan iklan digital", "Jualan di marketplace"].map((topic) => `<li>${topic}</li>`);
banners["blog-id"] = page(
  "id",
  "blog",
  headed("Panduan pemasaran<br>untuk bisnis Anda.", `<ul class="rules">${blogTopics.join("\n")}</ul>`),
  "dark",
);

for (const [key, html] of Object.entries(banners)) writeFileSync(join(SCRIPT_DIR, `banner_${key}.html`), html, "utf8");
console.log(`Done! ${Object.keys(banners).length} HTML files written to ${SCRIPT_DIR}`);
