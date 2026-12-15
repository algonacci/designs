# Bizzagi.com OG Banner Generator

Branded Open Graph (`og:image`) banners for every route and SKU on `bizzagi.com` (ID + EN).
62 banners, 1200×630, ~25 KB WebP each, plus progressive JPEG defaults (`og.jpg` & `og-en.jpg`).

Same 3-stage pipeline as `designs/orvix/seo` and `designs/omniflow/seo`, retuned for Bizzagi's Service-as-a-Software dark obsidian + electric green (`#6FFF63`) identity. Reads `Bizzagi/data/services.json` and `Bizzagi/data/services.en.json` directly so titles, SKUs, and starting prices never drift.

```
designs/bizzagi/seo/
├── generate.ts     ← reads Bizzagi/data/services*.json → banner_*.html
├── render.ts       ← 1 Playwright browser → screenshots every HTML to PNG
├── convert.ts      ← PNG → WebP in Bizzagi/assets/img/og/, plus og.jpg & og-en.jpg
├── banner_*.html   ← generated, gitignored
└── README.md
```

## Quick start

```powershell
cd C:\Users\Socio\Documents\GitHub\designs
bun run bizzagi/seo/generate.ts
bun run bizzagi/seo/render.ts --force
bun run bizzagi/seo/convert.ts --force
```

## Outputs

| Path | Purpose |
|---|---|
| `designs/output/bizzagi/seo/banner_*.png` | Intermediate 1200×630 PNG |
| `Bizzagi/assets/img/og/banner_*.webp` | Per-route OG banners (home, services, terms, 28 ID SKUs, 28 EN SKUs) |
| `Bizzagi/assets/img/og.jpg` | Indonesian homepage / default progressive JPEG fallback |
| `Bizzagi/assets/img/og-en.jpg` | English homepage progressive JPEG fallback |
