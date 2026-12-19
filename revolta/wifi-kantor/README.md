# Revolta · Wi-Fi kantor

Draf feed Instagram satu gambar 4:5 untuk layanan [Managed Network](https://revolta.id/services/managed-network). Situasi rapat adalah contoh sehari-hari. Penyebab gangguan perlu diperiksa di lokasi terkait.

[Poster 1080 × 1350](../../output/revolta/wifi-kantor/poster.jpg) · [Caption](../../output/revolta/wifi-kantor/caption.txt)

## Aset dan acuan

- [Story MSP](../revolta_c.html) dan [banner OG](../revolta_og.html) menjadi acuan warna, tipografi dan tulisan REVOLTA.ID dengan titik cyan. Katalog logo lokal belum memiliki entri Revolta saat draf dibuat.
- Ilustrasi sinyal Wi-Fi dibuat dari SVG di [signal.js](signal.js). Pola gangguan berupa ilustrasi dan tidak mewakili data pengukuran.
- Plus Jakarta Sans versi variabel tersimpan di `assets/` dengan [lisensi SIL OFL](assets/OFL.txt).

## Render ulang

Dari root repo dengan Playwright dan Chromium terpasang, jalankan

```sh
node render.mjs --width 1080 --height 1350 --scale 1 --quality 92 revolta/wifi-kantor/poster.html
```
