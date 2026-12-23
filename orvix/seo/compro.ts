// Banners for orvix.id. Service descriptions and blog posts are read from the
// orvix-id repo, so a new article gets its banner without an entry here.
//
// The drawing behind each headline comes from art.ts.
//
// Usage: cd designs && bun run orvix/seo/compro.ts

import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { siteDir } from "../../seo/sites";
import { art } from "./art";

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
const SITE = siteDir("orvix-id");

// orvix-id resolves its blog folder from the working directory.
process.chdir(SITE);
const { posts } = await import(pathToFileURL(join(SITE, "scripts", "seo-base.mjs")).href);

type Banner = [name: string, headline: string, drawing: string];

const POST_DRAWINGS: Record<string, string> = {
  "ai-gateway-indonesia-atau-provider-langsung": "routes",
  "apa-itu-ai-gateway": "gate",
  "api-bmkg-gempa-dan-cuaca": "isobars",
  "api-hari-libur-nasional": "year",
  "api-wilayah-indonesia": "twocodes",
  "arti-nik-ktp": "fingerprint",
  "bayar-api-ai-pakai-qris": "code2d",
  "error-429-api-ai": "backoff",
  "evaluasi-ringkasan-rapat-ai": "meeting",
  "mengukur-waktu-respons-api-ai": "latency",
  "npwp-16-digit": "sixteen",
  "opencode-api-orvix": "prompt",
  "perbedaan-kbli-2020-dan-2025": "recode",
  "token-ai-murah": "tokens",
  "validasi-hasil-ekstraksi-cv": "matching",
};

const banners: Banner[] = [
  ["home", "Akses AI, bangun aplikasi Anda", "planet"],
  ["harga", "Pilih paket AI sesuai kebutuhan Anda", "quotas"],
  ["ai-gateway", "Satu API key untuk banyak pilihan model AI", "fan"],
  ["coding", "AI untuk alur kerja coding Anda", "code"],
  ["api-store", "Ekstraksi dokumen dan data Indonesia", "catalog"],
  ["domain", "Daftar domain .id untuk ide Anda", "domain"],
  ["about", "Cloud platform untuk developer Indonesia", "horizon"],
  ["contact", "Mari bicarakan kebutuhan Anda", "ripples"],
  ["services", "Layanan cloud dengan penanganan langsung", "constellation"],
  ["service-managed-cloud", "Kelola server sesuai kebutuhan bisnis", "cloud"],
  ["service-cloud-migration", "Rencanakan migrasi server ke cloud", "migrate"],
  ["service-managed-hosting", "Hosting terkelola untuk website bisnis", "browser"],
  ["service-devops-cicd", "DevOps dan CI/CD untuk aplikasi perusahaan", "loop"],
  ["service-backup-disaster-recovery", "Rencanakan backup dan pemulihan data", "snapshots"],
  ["service-monitoring-security", "Monitoring dan keamanan server", "radar"],
  ["service-private-hybrid-cloud", "Private dan hybrid cloud untuk bisnis", "overlap"],
  ["service-ai-saas-infrastructure", "Infrastruktur untuk aplikasi AI dan SaaS", "layers"],
  ["api-ktp-ocr", "API OCR KTP dari foto ke JSON", "idCard"],
  ["api-npwp-ocr", "API OCR NPWP dari foto kartu ke JSON", "taxCard"],
  ["api-cv-extractor", "API CV Parser dari PDF ke JSON", "resume"],
  ["api-nik-parser-indonesia", "API NIK Parser untuk cek struktur NIK", "digits"],
  ["api-regional-indonesia", "API data wilayah Indonesia dan kode pos", "tree"],
  ["api-schools-indonesia", "API data sekolah lewat nama atau NPSN", "school"],
  ["api-universities-indonesia", "API data perguruan tinggi Indonesia", "cap"],
  ["api-hospitals-indonesia", "API data rumah sakit Indonesia per wilayah", "cross"],
  ["api-kbli-indonesia", "API KBLI 2025 untuk pencarian kode usaha", "sunburst"],
  ["api-national-holidays", "API hari libur nasional dan cuti bersama", "month"],
  ["api-bmkg-indonesia", "API BMKG untuk data cuaca dan gempa", "seismic"],
  ["blog", "Panduan AI API untuk developer Indonesia", "book"],
  ...posts.map((post: any): Banner => [`blog-${post.slug}`, post.title, POST_DRAWINGS[post.slug] ?? "book"]),
];

const logoMark = readFileSync(join(SITE, "public", "logo.svg")).toString("base64");
const font = readFileSync(join(SITE, "node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-700-normal.woff2")).toString("base64");

for (const [name, headline, drawing] of banners) {
  writeFileSync(join(SCRIPT_DIR, `banner_${name}.html`), `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<title>Orvix: ${headline}</title>
<style>
@font-face{font-family:Jakarta;src:url(data:font/woff2;base64,${font});font-weight:700}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1200px;height:630px;overflow:hidden}
body{font-family:Jakarta,sans-serif;font-weight:700;background:#070b14;color:#f1f5f9;text-align:center}
svg{position:absolute;inset:0}
.logo{position:absolute;top:40px;left:100px;right:100px;display:flex;justify-content:center;align-items:center;gap:12px;font-size:32px;letter-spacing:-.03em}
.logo img{width:42px;height:42px}
.logo em{font-style:normal;color:#42cfe6}
h1{position:absolute;left:100px;right:100px;top:444px;height:140px;display:grid;place-content:center;font-size:52px;line-height:1.2;letter-spacing:-.03em;word-spacing:.06em;text-wrap:balance}
</style>
</head>
<body>
<svg width="1200" height="630" fill="none"><defs><linearGradient id="lit" x1="250" x2="950" y1="0" y2="0" gradientUnits="userSpaceOnUse"><stop stop-color="#42cfe6"/><stop offset="1" stop-color="#8494ff"/></linearGradient><linearGradient id="side" x1="40" x2="1160" y1="0" y2="0" gradientUnits="userSpaceOnUse"><stop stop-color="#000"/><stop offset=".2" stop-color="#fff"/><stop offset=".8" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient><mask id="sides" maskUnits="userSpaceOnUse" x="0" y="0" width="1200" height="630"><rect width="1200" height="630" fill="url(#side)"/></mask></defs>${art[drawing]()}</svg>
<div class="logo"><img src="data:image/svg+xml;base64,${logoMark}" alt=""><span>Orvix<em>.id</em></span></div>
<h1>${headline}</h1>
</body>
</html>
`);
}
console.log(`Done! ${banners.length} orvix.id banners written to ${SCRIPT_DIR}`);
