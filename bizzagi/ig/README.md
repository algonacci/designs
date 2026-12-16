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
