# Megalogic · Komponen biaya aplikasi

Enam slide 1080 × 1350 dan satu Story 1080 × 1920. Ilustrasi sampul digambar sebagai SVG di `index.html`, gayanya mengikuti [`telepon-ganda`](../telepon-ganda/).

Render dari root repo: `node render-ig.mjs megalogic/ig-komponen-biaya-app`. Skrip memotret tiap `<section>` jadi JPEG q92 di [output](../../output/megalogic/ig-komponen-biaya-app/) dan gagal kalau teks keluar area aman, bertabrakan, di bawah 24 px, atau tidak tercetak. Kalau Chromium Playwright belum terpasang, isi `CHROME_PATH` dengan lokasi Chrome.

## Aset

| Berkas | Sumber | Lisensi |
|---|---|---|
| `horizontal-black-raven.svg`, `horizontal-pink-flamingo.svg` | Repo `logo`, `cleaned/megalogic/svg/` | Milik grup |
| `SpaceGrotesk.ttf`, `Geist.ttf` | [`tur-berempat/assets`](../tur-berempat/assets/) | OFL 1.1 |

## Klaim

| Isi | Sumber |
|---|---|
| Kisaran Rp50 juta sampai Rp250 juta | Teknologi.id, 13 Juni 2026, dikutip artikel `contoh-rincian-biaya-pembuatan-aplikasi-android` di [megalogic.id/blog](https://megalogic.id/blog) |
| 80 hari, Rp900.000 per hari, cadangan 15%, Rp82,8 juta | Contoh rekaan dari artikel yang sama, dilabeli di slide |
| Google Play US$25 sekali, Apple US$99 per tahun | Artikel yang sama |
| Chat gratis, aplikasi mobile mulai Rp8.000.000 dengan backend terpisah | [megalogic.id/pricing](https://megalogic.id/pricing) dan halaman layanan mobile |
