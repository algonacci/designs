# Braincore · 8 dataset publik

Enam slide 1080 × 1350 dan satu Story 1080 × 1920. Garis kontur dan jalur putihnya menyambung dari slide 1 sampai 6, lalu berakhir di slide ajakan konsultasi.

- `lanskap.js` menghitung satu permukaan selebar 6.480 px, memotongnya per slide, dan meredupkan garis di belakang teks. Render gagal kalau jalur putih menimpa teks.
- `glyph.js` menggambar ikon tiap dataset.

Render dari root repo: `node render-ig.mjs braincore/ig-dataset-portofolio-2027`. Skrip memotret tiap `<section>` jadi JPEG q92 di [output](../../output/braincore/ig-dataset-portofolio-2027/) dan gagal kalau teks keluar area aman, bertabrakan, di bawah 24 px, atau tidak tercetak. Kalau Chromium Playwright belum terpasang, isi `CHROME_PATH` dengan lokasi Chrome.

## Aset

| Berkas | Sumber | Lisensi |
|---|---|---|
| `braincore-horizontal-white.svg` | Repo `logo`, `cleaned/braincore/svg/horizontal-white.svg` | Milik grup |
| `jost-500.woff2`, `jost-600.woff2` | [Jost](https://fontsource.org/fonts/jost) | OFL 1.1 |
| `serif-400.woff2`, `serif-600.woff2` | [Source Serif 4](https://fontsource.org/fonts/source-serif-4) | OFL 1.1 |

## Klaim

| Isi | Sumber |
|---|---|
| CORD: 1.000 struk, CC BY 4.0 | [clovaai/cord](https://github.com/clovaai/cord) |
| TrashNet: 2.527 foto, 6 kelas, MIT | [garythung/trashnet](https://github.com/garythung/trashnet) |
| MVTec AD: lebih dari 5.000 gambar, 15 kategori, CC BY-NC-SA 4.0 | [mvtec.com](https://www.mvtec.com/company/research/datasets/mvtec-ad) |
| PlantDoc: 2.598 data, 13 spesies, 17 kelas, CC BY 4.0 | [arXiv 1911.10317](https://arxiv.org/abs/1911.10317), [repo](https://github.com/pratikkayal/PlantDoc-Dataset) |
| EuroSAT: 27.000 citra, 10 kelas, 13 pita, MIT | [phelber/EuroSAT](https://github.com/phelber/EuroSAT) |
| COCO: 330 ribu gambar, 80 kategori, foto ikut ketentuan Flickr | [cocodataset.org](https://cocodataset.org/#termsofuse) |
| NusaX: 12 bahasa, CC BY-SA | [IndoNLP/nusax](https://github.com/IndoNLP/nusax) |
| Online Retail II: 1.067.371 baris, CC BY 4.0 | [UCI 502](https://archive.ics.uci.edu/dataset/502/online+retail+ii) |

Semua angka dan lisensi dicek di sumber resminya pada 28 Desember 2026.
