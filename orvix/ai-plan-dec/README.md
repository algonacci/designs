# Orvix AI Plan · Desember 2026

Draf satu poster feed Instagram 4:5, 1080 × 1350. [Lihat poster](../../output/orvix/ai-plan-dec/poster.jpg) dan [caption](../../output/orvix/ai-plan-dec/caption.txt). Tunggu review pemilik sebelum publikasi. [Arsip carousel](../../output/orvix/arsip/ai-plan-dec-carousel/) disimpan terpisah.

Dari root repo dengan dependensi dan Chromium Playwright terpasang, jalankan

```sh
node render.mjs --width 1080 --height 1350 --scale 1 --quality 92 orvix/ai-plan-dec/poster.html
```

## Pemeriksaan sebelum posting

[Katalog AI Plan](https://gateway.orvix.id/plans/ai) pada 17 Des 2026 WIB berisi 16 ID model. [Halaman paket](https://orvix.id/ai-plan) memuat harga Rp100.000 untuk 30 hari, kuota hingga 20 juta token terhitung per hari, reset 00.00 WIB, serta QRIS. Periksa lagi jika jadwal tayang berubah.

- Penambahan 15 Des mencakup `muse-ember-1.1`, `hy4-flash`, `subq-savant-1.4:free`, `beam-1.0:free`, dan `iceman:free`. Peringatan data di caption merujuk ke catatan AI Plan tanggal itu.
- 1214 adalah pembaruan DeepSeek. ID tetap `deepseek-v4.1-flash`.
- Bagian AI Gateway memisahkan Amazon Ergo 1.0 dan Qwen4 35B A3B Uncensored dari AI Plan. Dukungan input mengikuti catatan AI Gateway 8 dan 15 Des. Tidak ada pengujian inferensi baru atau klaim performa.

## Aset

- [Logo horizontal putih Orvix](assets/orvix-horizontal-white.svg) disalin dari `../logo/cleaned/orvix/svg/horizontal-white.svg` relatif terhadap root repo desain.
- [Lobe Icons](https://github.com/lobehub/lobe-icons/tree/master/packages/static-svg/icons) untuk Meta, Hunyuan, DeepSeek, dan Qwen, dengan [lisensi MIT](assets/LOBE-LICENSE.txt). Logo Meta mewakili Muse Ember.
- [Logo Amazon](https://commons.wikimedia.org/wiki/File:Amazon_logo.svg).
- [Inter variable Latin](https://cdn.jsdelivr.net/npm/@fontsource-variable/inter@5.2.8/files/inter-latin-wght-normal.woff2) dengan [SIL OFL](assets/OFL.txt).
