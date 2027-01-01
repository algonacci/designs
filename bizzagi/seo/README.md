# Bizzagi.com OG Banner Generator

Branded Open Graph (`og:image`) banners for every route and SKU on `bizzagi.com` (ID + EN).
7 page banners (the blog is Indonesian only) plus one per SKU in both languages (241 with 117 SKUs), 1200×630, ~25 KB WebP each, plus progressive JPEG defaults (`og.jpg` & `og-en.jpg`).

Solid green (`#6FFF63`) price-sheet design: SKU banners put the starting price first, page banners list real catalog rows. Reads `Bizzagi/data/services.json` and `Bizzagi/data/services.en.json` directly so titles, SKUs, and starting prices never drift.

```
designs/bizzagi/seo/
├── generate.ts     ← reads Bizzagi/data/services*.json → banner_*.html
├── banner.css      ← styles for every banner
├── render.ts       ← 1 Playwright browser → screenshots every HTML to WebP
├── convert.ts      ← copies into Bizzagi/public/assets/img/og/, plus og.jpg & og-en.jpg
├── banner_*.html   ← generated, gitignored
└── README.md
```

## Quick start

```bash
cd designs
bun run bizzagi/seo/generate.ts
bun run bizzagi/seo/render.ts --force
bun run bizzagi/seo/convert.ts --force
```

## Outputs

| Path | Purpose |
|---|---|
| `designs/output/bizzagi/seo/banner_*.webp` | Finished 1200×630 banners, committed so any device can copy them |
| `Bizzagi/public/assets/img/og/banner_*.webp` | Per-route OG banners (home, services, terms and every SKU in ID and EN, blog in ID) |
| `Bizzagi/public/assets/img/og.jpg` | Indonesian homepage / default progressive JPEG fallback |
| `Bizzagi/public/assets/img/og-en.jpg` | English homepage progressive JPEG fallback |
