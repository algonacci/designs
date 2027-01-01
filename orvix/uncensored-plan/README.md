# Orvix Uncensored Plan · Desember 2026

Tiga ukuran dari satu gaya: feed 1080 × 1350, Story 1080 × 1920, dan FHD 1920 × 1080. Hasil render dan [caption](../../output/orvix/uncensored-plan/caption.txt) ada di `output/orvix/uncensored-plan/`. Tunggu review pemilik sebelum publikasi.

Konsepnya dokumen yang disensor: batang hitam menutup teks, lalu satu pita dicopot dan nama paketnya terbaca. Nama model ditulis di atas batang yang sama. Merah mengikuti logo model di halaman harga orvix.id.

Dari root repo, jalankan satu per satu. Render bersamaan pernah merusak gambar:

```sh
R=~/Documents/GitHub/Omniflow-Skills/skills/promo-asset-render/scripts/render_html.mjs
node $R orvix/uncensored-plan/feed.html --out output/orvix/uncensored-plan --size 1080x1350 --margin 28
node $R orvix/uncensored-plan/story.html --out output/orvix/uncensored-plan --size 1080x1920 --margin 28
node $R orvix/uncensored-plan/fhd.html --out output/orvix/uncensored-plan --size 1920x1080 --margin 28
```

Tambahkan `--format jpg` untuk berkas unggahan Instagram.

Versi 2x ada di `output/orvix/uncensored-plan/2x/`: tambahkan `--scale 2` dan ganti `--out` ke folder itu. Untuk WhatsApp, kirim versi 2x sebagai Dokumen supaya tidak dikompres.

## Periksa sebelum posting

Harga, kuota, dan masa aktif diambil dari [halaman harga](https://orvix.id/harga) pada 27 Desember 2026. Aturan pemakaian ada di [halaman ketentuan](https://orvix.id/uncensored-plan/ketentuan).

## Banner share orvix.id

Gambar untuk tautan `/uncensored-plan` dan `/en/uncensored-plan`, 1200 × 630:

```sh
node $R orvix/uncensored-plan/banner_uncensored-plan.html orvix/uncensored-plan/banner_uncensored-plan_en.html --out output/orvix/seo --size 1200x630 --margin 28
```

## Aset

- `orvix-horizontal-white.svg` disalin dari `../logo/cleaned/orvix/svg/horizontal-white.svg`.
- `deepseek-red.png`, `zai-red.png`, `qwen-red.png` disalin dari `public/model-logos/` di repo `orvix-id`. Bentuknya dari [Lobe Icons](https://github.com/lobehub/lobe-icons), [lisensi MIT](assets/LOBE-LICENSE.txt).
- Inter variable Latin dengan [SIL OFL](assets/OFL.txt).
