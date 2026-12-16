# Bizzagi Instagram Content Generator

Data-driven IG carousel, single post (`1080×1350`, 4:5), and Story (`1080×1920`, 9:16) generator for `@bizzagi`.
Reads live SKU pricing, deliverables, Quality Gate criteria, and exclusions straight from `Bizzagi/data/services.json`.

## Output layout (`IG-Autopost` compatible)

```
designs/output/bizzagi/ig/<post-id>/
├── 01.png .. 06.png   (1080×1350, zero-padded order)
├── story.png          (1080×1920, when alsoStory: true)
└── caption.txt        (ready-to-post Indonesian caption + hashtags)
```

## Quick start

```powershell
cd C:\Users\Socio\Documents\GitHub\designs
bun run bizzagi/ig/generate.ts
bun run bizzagi/ig/render.ts --force
```

See [CONTENT-PLAN.md](CONTENT-PLAN.md) for the full 4-week (20-post) calendar and `@bizzagi` profile optimization guide.

## Shopee Ads carousel

Run `bun run bizzagi/ig/generate.ts posts-w2.json` before rendering the Wednesday post. The photos in `shopee/` use the [Unsplash License](https://unsplash.com/license).

| Slide | Photo |
|---|---|
| 1 | [Rifki Kurniawan · Checking a package](https://unsplash.com/photos/woman-checking-package-with-phone-near-laptop-and-boxes-k63Or81F8-M) |
| 2 | [Bernd Dittrich · Shirt rack](https://unsplash.com/photos/a-rack-of-shirts-hanging-in-a-store-AISimklDWqw) |
| 3 | [Towfiqu barbhuiya · Calculator](https://unsplash.com/photos/person-using-calculator-at-desk-with-coffee-mug-JhevWHCbVyw) |
| 6 | [Bench Accounting · Packing an order](https://unsplash.com/photos/person-holding-cardboard-box-on-table-MGaFENpDCsw) |
