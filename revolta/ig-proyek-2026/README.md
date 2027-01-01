# Revolta · Dua proyek 2026

Tujuh slide 4:5 (2160 × 2700), dibuat sebagai unggahan kedua @revolta_id setelah [`ig-perkenalan`](../ig-perkenalan/). Satu kabel cyan menyambung dari slide pertama sampai dicolok ke switch di slide terakhir, jadi urutan slide tidak boleh ditukar.

**Belum boleh diunggah** sebelum ONNI Group, panitia DevFest Jakarta, dan orang di foto memberi izin.

Render dari root repo:

```sh
node render-ig.mjs revolta/ig-proyek-2026             # teks dan tata letak
node revolta/ig-proyek-2026/render-kabel.mjs          # hanya kalau kabel.js berubah, butuh internet
```

Kalau Chromium Playwright belum terpasang, isi `CHROME_PATH` dengan lokasi Chrome.

## Aset

| Berkas | Sumber |
|---|---|
| Enam foto `.webp` | Versi tersensor dari `revolta-id/public/portofolio/`. Foto asli tidak disimpan di Git |
| `kabel-1.webp` sampai `kabel-7.webp` | Digambar dari `kabel.js` dengan [three.js](https://threejs.org) 0.180 |
| `revolta-horizontal-primary.svg` | Repo `logo`, `cleaned/revolta/svg/horizontal-primary.svg` |
| `jakarta.woff2` | [Plus Jakarta Sans](https://fontsource.org/fonts/plus-jakarta-sans), OFL 1.1 |

## Klaim

Semua angka dari [revolta.id/portofolio](https://revolta.id/portofolio), dicek 29 Desember 2026. Jumlah access point DevFest sengaja tidak ditulis: situs menyebut 7, dashboard di foto menampilkan 5.
