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

type Banner = [name: string, headline: string, drawing: string, english?: string];

const POST_DRAWINGS: Record<string, string> = {
  "ai-gateway-indonesia-atau-provider-langsung": "routes",
  "apa-itu-ai-gateway": "gate",
  "api-bmkg-gempa-dan-cuaca": "isobars",
  "api-key-bocor": "leak",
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
  ["home", "Akses AI, bangun aplikasi Anda", "planet", "Access AI, build your app"],
  ["harga", "Pilih paket AI sesuai kebutuhan Anda", "quotas", "Choose the AI plan that fits your needs"],
  ["ai-gateway", "Satu API key untuk banyak pilihan model AI", "fan", "One API key for many AI models"],
  ["coding", "AI untuk alur kerja coding Anda", "code", "AI for your coding workflow"],
  ["api-store", "Ekstraksi dokumen dan data Indonesia", "catalog", "Document extraction and Indonesian data"],
  ["domain", "Daftar domain .id untuk ide Anda", "domain", "Register a .id domain for your idea"],
  ["about", "Cloud platform untuk developer Indonesia", "horizon", "A cloud platform for developers in Indonesia"],
  ["contact", "Mari bicarakan kebutuhan Anda", "ripples", "Let's talk about what you need"],
  ["services", "Layanan cloud dengan penanganan langsung", "constellation", "Cloud services with hands-on help"],
  ["service-managed-cloud", "Kelola server sesuai kebutuhan bisnis", "cloud", "Server management that fits your business"],
  ["service-cloud-migration", "Rencanakan migrasi server ke cloud", "migrate", "Plan your server migration to the cloud"],
  ["service-managed-hosting", "Hosting terkelola untuk website bisnis", "browser", "Managed hosting for business websites"],
  ["service-devops-cicd", "DevOps dan CI/CD untuk aplikasi perusahaan", "loop", "DevOps and CI/CD for company applications"],
  ["service-backup-disaster-recovery", "Rencanakan backup dan pemulihan data", "snapshots", "Plan your data backup and recovery"],
  ["service-monitoring-security", "Monitoring dan keamanan server", "radar", "Server monitoring and security"],
  ["service-private-hybrid-cloud", "Private dan hybrid cloud untuk bisnis", "overlap", "Private and hybrid cloud for businesses"],
  ["service-ai-saas-infrastructure", "Infrastruktur untuk aplikasi AI dan SaaS", "layers", "Infrastructure for AI and SaaS applications"],
  ["api-ktp-ocr", "API OCR KTP dari foto ke JSON", "idCard", "KTP OCR API: ID card photo to JSON"],
  ["api-npwp-ocr", "API OCR NPWP dari foto kartu ke JSON", "taxCard", "NPWP OCR API: tax card photo to JSON"],
  ["api-cv-extractor", "API CV Parser dari PDF ke JSON", "resume", "CV Parser API: from PDF to JSON"],
  ["api-nik-parser-indonesia", "API NIK Parser untuk cek struktur NIK", "digits", "NIK Parser API for Indonesian ID numbers"],
  ["api-regional-indonesia", "API data wilayah Indonesia dan kode pos", "tree", "Indonesia regions and postal code API"],
  ["api-schools-indonesia", "API data sekolah lewat nama atau NPSN", "school", "Indonesian schools API by name or NPSN"],
  ["api-universities-indonesia", "API data perguruan tinggi Indonesia", "cap", "Indonesian universities and colleges API"],
  ["api-hospitals-indonesia", "API data rumah sakit Indonesia per wilayah", "cross", "Indonesian hospitals API by region"],
  ["api-kbli-indonesia", "API KBLI 2025 untuk pencarian kode usaha", "sunburst", "KBLI 2025 API for business code lookup"],
  ["api-national-holidays", "API hari libur nasional dan cuti bersama", "month", "Indonesian public holidays and joint leave API"],
  ["api-bmkg-indonesia", "API BMKG untuk data cuaca dan gempa", "seismic", "BMKG API for weather and earthquake data"],
  ["kode-bank", "Kode bank transfer dan SWIFT di Indonesia", "catalog"],
  ["kbli", "Cari kode usaha KBLI 2025", "sunburst"],
  ["blog", "Panduan AI API untuk developer Indonesia", "book"],
  ...posts.map((post: any): Banner => [`blog-${post.slug}`, post.title, POST_DRAWINGS[post.slug] ?? "book"]),
];

const logoMark = readFileSync(join(SITE, "public", "logo.svg")).toString("base64");
const font = readFileSync(join(SITE, "node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-700-normal.woff2")).toString("base64");

const files = banners.flatMap(([name, headline, drawing, english]) => [
  { name, lang: "id", headline, drawing },
  ...(english ? [{ name: `${name}_en`, lang: "en", headline: english, drawing }] : []),
]);

for (const { name, lang, headline, drawing } of files) {
  writeFileSync(join(SCRIPT_DIR, `banner_${name}.html`), `<!doctype html>
<html lang="${lang}">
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
console.log(`Done! ${files.length} orvix.id banners written to ${SCRIPT_DIR}`);
