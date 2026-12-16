// Generates 1080x1350 IG feed HTML slides (and optional 1080x1920 story HTML)
// from posts-w1.json + live Bizzagi/data/services.json (auto-syncing SKU prices,
// deliverables, quality gates, client inputs, and exclusions).
// Also writes ready-to-paste caption.txt into designs/output/bizzagi/ig/<post-id>/.
//
// Usage: cd designs && bun run bizzagi/ig/generate.ts [posts-file.json]

import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
const GEN_DIR = join(SCRIPT_DIR, ".generated");
const OUTPUT_DIR = join(SCRIPT_DIR, "..", "..", "output", "bizzagi", "ig");
const BIZZAGI_DIR = join(SCRIPT_DIR, "..", "..", "..", "Bizzagi");

const postsFile = process.argv[2] || "posts-w1.json";
const plan = JSON.parse(readFileSync(join(SCRIPT_DIR, postsFile), "utf8"));
const catalog = JSON.parse(readFileSync(join(BIZZAGI_DIR, "data", "services.json"), "utf8"));
const skuMap = new Map<string, any>(catalog.services.map((s: any) => [s.sku, s]));
const logoDataUri =
  "data:image/png;base64," +
  readFileSync(join(BIZZAGI_DIR, "assets", "img", "New_bizzagi.png")).toString("base64");

const escapeHtml = (text: string): string =>
  String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const formatIdr = (n: number): string => `Rp ${Number(n).toLocaleString("id-ID")}`;

function renderRichText(text: string): string {
  return String(text)
    .replace(/<hl>/g, '<span class="hl">')
    .replace(/<\/hl>/g, "</span>");
}

function hexToRgba(hex: string, alpha: number): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${alpha.toFixed(2)})`;
}

function baseCss(accent: string, width: number, height: number): string {
  const isStory = height > 1500;
  return `
*{margin:0;padding:0;box-sizing:border-box;-webkit-font-smoothing:antialiased}
html,body{width:${width}px;height:${height}px;overflow:hidden;font-family:"Plus Jakarta Sans",sans-serif;color:#f3f5f2;background:#080c08}
.canvas{
  position:relative;width:${width}px;height:${height}px;overflow:hidden;
  background:linear-gradient(155deg,#070a07 0%,#0b100b 52%,#101b12 100%);
  display:flex;flex-direction:column;justify-content:space-between;
  padding:${isStory ? "270px 76px 260px" : "64px 76px 64px"};
}
.canvas::before{
  content:"";position:absolute;inset:0;pointer-events:none;z-index:0;
  background:
    radial-gradient(circle at 86% 12%,${hexToRgba(accent, 0.16)} 0%,transparent 48%),
    radial-gradient(circle at 12% 88%,${hexToRgba(accent, 0.09)} 0%,transparent 45%);
}
.bg-grid{
  position:absolute;inset:0;pointer-events:none;z-index:0;
  background-image:
    linear-gradient(rgba(166,176,164,0.048) 1px,transparent 1px),
    linear-gradient(90deg,rgba(166,176,164,0.048) 1px,transparent 1px);
  background-size:56px 56px;
}
.topbar,.body,.foot{position:relative;z-index:1}
.topbar{
  display:flex;align-items:center;justify-content:space-between;
  padding-bottom:24px;border-bottom:1px solid rgba(255,255,255,0.12);
}
.logo{height:36px;width:auto;display:block}
.top-meta{
  display:flex;align-items:center;gap:14px;
  font-family:"JetBrains Mono",monospace;font-size:15px;font-weight:600;
  letter-spacing:0.08em;color:#a6b0a4;text-transform:uppercase;
}
.slide-num{
  padding:5px 12px;border-radius:6px;
  border:1px solid ${hexToRgba(accent, 0.35)};
  background:${hexToRgba(accent, 0.10)};
  color:${accent};
}
.body{
  flex:1;display:flex;flex-direction:column;justify-content:center;
  padding:32px 0;
}
.eyebrow{
  font-family:"JetBrains Mono",monospace;font-size:16px;font-weight:600;
  letter-spacing:0.12em;text-transform:uppercase;color:${accent};
  margin-bottom:20px;
}
h1,h2{
  font-family:"Space Grotesk","Plus Jakarta Sans",sans-serif;
  font-weight:700;letter-spacing:-0.03em;color:#f7faf6;
  text-wrap:balance;
}
.hl{color:${accent}}
.cover-h1{font-size:78px;line-height:1.06;margin-bottom:36px}
.section-h2{font-size:56px;line-height:1.1;margin-bottom:32px}
.callout{
  padding:28px 32px;border-radius:12px;
  border-left:5px solid ${accent};
  background:rgba(18,24,18,0.88);
  border-top:1px solid rgba(255,255,255,0.10);
  border-right:1px solid rgba(255,255,255,0.10);
  border-bottom:1px solid rgba(255,255,255,0.10);
  font-size:27px;line-height:1.45;color:#dbe2d9;
}
.swipe-hint{
  margin-top:40px;display:inline-flex;align-items:center;gap:12px;
  font-family:"JetBrains Mono",monospace;font-size:18px;font-weight:600;color:${accent};
}
.rows{list-style:none;border-top:1px solid rgba(255,255,255,0.14)}
.rows li{
  display:grid;grid-template-columns:72px minmax(0,1fr);gap:18px;align-items:start;
  padding:22px 4px;border-bottom:1px solid rgba(255,255,255,0.12);
}
.row-num{
  font-family:"JetBrains Mono",monospace;font-size:20px;font-weight:600;
  color:${accent};padding-top:4px;
}
.row-title{
  font-family:"Space Grotesk",sans-serif;font-size:29px;font-weight:700;
  line-height:1.22;color:#f7faf6;margin-bottom:6px;
}
.row-desc{font-size:21px;line-height:1.42;color:#a6b0a4}
.plain-rows{list-style:none;border-top:1px solid rgba(255,255,255,0.14)}
.plain-rows li{
  display:grid;grid-template-columns:56px minmax(0,1fr);gap:16px;align-items:baseline;
  padding:22px 4px;border-bottom:1px solid rgba(255,255,255,0.12);
  font-size:26px;line-height:1.4;color:#edf2ec;
}
.sku-strip{
  display:flex;align-items:center;gap:14px;flex-wrap:wrap;
  margin-bottom:28px;
}
.sku-chip{
  padding:8px 16px;border-radius:8px;
  border:1px solid rgba(255,255,255,0.16);background:rgba(18,24,18,0.9);
  font-family:"JetBrains Mono",monospace;font-size:18px;font-weight:600;color:#f3f5f2;
}
.sku-chip.is-accent{border-color:${hexToRgba(accent, 0.45)};color:${accent};background:${hexToRgba(accent, 0.08)}}
.vs-grid{display:grid;grid-template-columns:1fr;gap:22px}
.vs-card{
  padding:26px 30px;border-radius:12px;
  border:1px solid rgba(255,255,255,0.12);background:rgba(18,22,18,0.75);
}
.vs-card.is-good{
  border-color:${hexToRgba(accent, 0.48)};
  background:linear-gradient(180deg,${hexToRgba(accent, 0.09)} 0%,rgba(16,24,16,0.92) 100%);
}
.vs-label{
  font-family:"JetBrains Mono",monospace;font-size:15px;font-weight:600;
  letter-spacing:0.1em;text-transform:uppercase;margin-bottom:14px;
  color:#8f9a8d;
}
.vs-card.is-good .vs-label{color:${accent}}
.vs-list{list-style:none;display:flex;flex-direction:column;gap:12px}
.vs-list li{font-size:22px;line-height:1.38;color:#c2cbc0;padding-left:26px;position:relative}
.vs-card.is-good .vs-list li{color:#f3f5f2}
.vs-list li::before{content:"×";position:absolute;left:0;color:#ff7b72;font-weight:700}
.vs-card.is-good .vs-list li::before{content:"✓";color:${accent}}
.price-table{list-style:none;border-top:1px solid rgba(255,255,255,0.16);margin-top:24px}
.price-table li{
  display:grid;grid-template-columns:108px minmax(0,1fr) auto;gap:14px;align-items:center;
  padding:${isStory ? "22px 6px" : "18px 6px"};
  border-bottom:1px solid rgba(255,255,255,0.12);
}
.pt-sku{font-family:"JetBrains Mono",monospace;font-size:18px;font-weight:600;color:${accent}}
.pt-title{font-size:${isStory ? "24px" : "22px"};font-weight:600;color:#f3f5f2;line-height:1.25}
.pt-price{font-family:"JetBrains Mono",monospace;font-size:${isStory ? "22px" : "20px"};font-weight:600;color:#f3f5f2;white-space:nowrap}
.pb-cta{
  margin-top:32px;padding:18px 26px;border-radius:10px;
  background:${accent};color:#081208;
  font-family:"Space Grotesk",sans-serif;font-size:24px;font-weight:700;
  text-align:center;letter-spacing:-0.01em;
}
.cta-box{
  padding:40px 38px;border-radius:16px;
  border:1px solid ${hexToRgba(accent, 0.45)};
  background:linear-gradient(160deg,${hexToRgba(accent, 0.11)} 0%,rgba(14,20,14,0.94) 100%);
}
.cta-body{font-size:26px;line-height:1.45;color:#cfd7cd;margin:20px 0 32px}
.cta-url{
  display:inline-flex;align-items:center;gap:10px;
  padding:16px 26px;border-radius:10px;
  background:${accent};color:#081208;
  font-family:"JetBrains Mono",monospace;font-size:23px;font-weight:700;
}
.cta-sub{margin-top:22px;font-size:19px;color:#9aa698}
.foot{
  display:flex;align-items:center;justify-content:space-between;
  padding-top:22px;border-top:1px solid rgba(255,255,255,0.12);
  font-family:"JetBrains Mono",monospace;font-size:16px;color:#7c877a;
}
.accent-bar{
  position:absolute;bottom:0;left:0;right:0;height:5px;
  background:linear-gradient(90deg,transparent 6%,${accent} 50%,transparent 94%);
  opacity:0.85;z-index:2;
}
`;
}

function renderSlideBody(slide: any): string {
  if (slide.type === "cover") {
    return `
      <div class="eyebrow">${escapeHtml(slide.eyebrow)}</div>
      <h1 class="cover-h1">${renderRichText(slide.headline)}</h1>
      <div class="callout">${escapeHtml(slide.callout)}</div>
      ${slide.hint ? `<div class="swipe-hint">${escapeHtml(slide.hint)} &rarr;</div>` : ""}
    `;
  }

  if (slide.type === "versus") {
    return `
      <div class="eyebrow">${escapeHtml(slide.eyebrow)}</div>
      <h2 class="section-h2">${renderRichText(slide.headline)}</h2>
      <div class="vs-grid">
        <div class="vs-card">
          <div class="vs-label">${escapeHtml(slide.leftTitle)}</div>
          <ul class="vs-list">
            ${slide.leftItems.map((it: string) => `<li>${escapeHtml(it)}</li>`).join("\n")}
          </ul>
        </div>
        <div class="vs-card is-good">
          <div class="vs-label">${escapeHtml(slide.rightTitle)}</div>
          <ul class="vs-list">
            ${slide.rightItems.map((it: string) => `<li>${escapeHtml(it)}</li>`).join("\n")}
          </ul>
        </div>
      </div>
    `;
  }

  if (slide.type === "list") {
    return `
      <div class="eyebrow">${escapeHtml(slide.eyebrow)}</div>
      <h2 class="section-h2">${renderRichText(slide.headline)}</h2>
      <ul class="rows">
        ${slide.items
          .map(
            (item: any) => `<li>
          <span class="row-num">${escapeHtml(item.num)}</span>
          <div>
            <div class="row-title">${escapeHtml(item.title)}</div>
            <div class="row-desc">${escapeHtml(item.desc)}</div>
          </div>
        </li>`,
          )
          .join("\n")}
      </ul>
    `;
  }

  if (slide.type === "sku-spec") {
    const svc = skuMap.get(slide.sku);
    if (!svc) throw new Error(`Unknown SKU ${slide.sku}`);
    const items: string[] = svc[slide.field] || [];
    return `
      <div class="eyebrow">${escapeHtml(slide.eyebrow)}</div>
      <h2 class="section-h2">${renderRichText(slide.headline)}</h2>
      <div class="sku-strip">
        <span class="sku-chip is-accent">${escapeHtml(svc.sku)}</span>
        <span class="sku-chip">Mulai ${formatIdr(svc.priceIdr)}</span>
        <span class="sku-chip">${escapeHtml(svc.turnaround)}</span>
      </div>
      <ul class="plain-rows">
        ${items
          .map(
            (text: string, idx: number) =>
              `<li><span class="row-num">0${idx + 1}</span><span>${escapeHtml(text)}</span></li>`,
          )
          .join("\n")}
      </ul>
    `;
  }

  if (slide.type === "price-board") {
    const rows = slide.skus.map((code: string) => {
      const svc = skuMap.get(code);
      if (!svc) throw new Error(`Unknown SKU ${code}`);
      return `<li>
        <span class="pt-sku">${escapeHtml(svc.sku)}</span>
        <span class="pt-title">${escapeHtml(svc.title)}</span>
        <span class="pt-price">${formatIdr(svc.priceIdr)}</span>
      </li>`;
    });
    return `
      <div class="eyebrow">${escapeHtml(slide.eyebrow)}</div>
      <h1 class="section-h2" style="margin-bottom:14px">${renderRichText(slide.headline)}</h1>
      <p style="font-size:21px;color:#a6b0a4">${escapeHtml(slide.subtitle)}</p>
      <ul class="price-table">${rows.join("\n")}</ul>
      <div class="pb-cta">${escapeHtml(slide.ctaLabel)}</div>
    `;
  }

  if (slide.type === "cta") {
    return `
      <div class="cta-box">
        <div class="eyebrow">${escapeHtml(slide.eyebrow)}</div>
        <h2 class="section-h2" style="margin-bottom:0">${renderRichText(slide.headline)}</h2>
        <p class="cta-body">${escapeHtml(slide.body)}</p>
        <div class="cta-url">${escapeHtml(slide.ctaLabel)} &rarr;</div>
        <div class="cta-sub">${escapeHtml(slide.subNote)}</div>
      </div>
    `;
  }

  throw new Error(`Unknown slide type: ${slide.type}`);
}

function renderHtml(post: any, slide: any, idx: number, total: number, width: number, height: number): string {
  const numLabel = `${String(idx + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
  return `<!doctype html>
<html lang="id">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=${width},initial-scale=1.0" />
<title>${escapeHtml(post.id)} — ${numLabel}</title>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@600;700&display=swap" rel="stylesheet" />
<style>${baseCss(post.accent || "#6fff63", width, height)}</style>
</head>
<body>
  <div class="canvas">
    <div class="bg-grid"></div>
    <header class="topbar">
      <img src="${logoDataUri}" alt="Bizzagi" class="logo" />
      <div class="top-meta">
        <span>${escapeHtml(post.seriesTag)}</span>
        ${total > 1 ? `<span class="slide-num">${numLabel}</span>` : ""}
      </div>
    </header>
    <main class="body">${renderSlideBody(slide)}</main>
    <footer class="foot">
      <span>@bizzagi</span>
      <span>${escapeHtml(post.footerUrl || "bizzagi.com/services")}</span>
    </footer>
    <div class="accent-bar"></div>
  </div>
</body>
</html>
`;
}

if (existsSync(GEN_DIR)) rmSync(GEN_DIR, { recursive: true, force: true });
mkdirSync(GEN_DIR, { recursive: true });
mkdirSync(OUTPUT_DIR, { recursive: true });

let slideTotal = 0;
for (const post of plan.posts) {
  const postGenDir = join(GEN_DIR, post.id);
  const postOutDir = join(OUTPUT_DIR, post.id);
  mkdirSync(postGenDir, { recursive: true });
  mkdirSync(postOutDir, { recursive: true });

  for (let i = 0; i < post.slides.length; i++) {
    const filename = `${String(i + 1).padStart(2, "0")}.html`;
    const html = renderHtml(post, post.slides[i], i, post.slides.length, 1080, 1350);
    writeFileSync(join(postGenDir, filename), html, "utf8");
    slideTotal++;
  }

  if (post.alsoStory && post.slides.length > 0) {
    const storyHtml = renderHtml(post, post.slides[0], 0, 1, 1080, 1920);
    writeFileSync(join(postGenDir, "story.html"), storyHtml, "utf8");
    slideTotal++;
  }

  if (post.caption) {
    writeFileSync(join(postOutDir, "caption.txt"), post.caption.trim() + "\n", "utf8");
  }
}

console.log(`Generated ${slideTotal} HTML slides across ${plan.posts.length} posts (+ caption.txt each).`);
