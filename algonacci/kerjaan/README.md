# Algonacci · Kerjaan Eric Julianto

Dua gambar dengan latar putih: FHD 1920 × 1080 dan IG Story 1080 × 1920. Isinya potongan profil, judul paper, figure, dan logo asli yang disusun langsung, tanpa gambar atau teks buatan sendiri.

Render dari root repo:

```sh
node ~/Documents/GitHub/Omniflow-Skills/skills/promo-asset-render/scripts/render_html.mjs algonacci/kerjaan/2026-12-29_kolase_fhd.html --out output/algonacci/kerjaan --size 1920x1080
node ~/Documents/GitHub/Omniflow-Skills/skills/promo-asset-render/scripts/render_html.mjs algonacci/kerjaan/2026-12-29_kolase_story.html --out output/algonacci/kerjaan --size 1080x1920
```

Berkas `_2k` (2560 × 1440 dan 1440 × 2560) dirender dengan tambahan `--scale 1.3333333333333333`, lalu diberi nama `_2k`. Potongan halaman cukup tajam sampai ukuran itu; di atasnya mulai buram.

## Aturan isi

- Paper dan figure hanya dari karya dengan Eric sebagai penulis pertama. Baris lain di daftar Scholar disembunyikan sebelum dipotong.
- Angka 99 kutipan di Scholar adalah total profil, termasuk paper dengan penulis pertama lain.
- Story hanya memuat empat paper dan empat figure supaya teksnya terbaca di HP. Semua isi berada di y 210 sampai 1670.
- Panel boleh menimpa panel lain hanya di bagian yang kosong.

## Aset

| Berkas | Sumber |
|---|---|
| `scholar-*.png` | [Google Scholar](https://scholar.google.com/citations?user=HqgguLkAAAAJ&hl=id), 29 Desember 2026. Tombol milik pemilik akun disembunyikan, profil dan logo diperbesar di browser sebelum dipotong |
| `ieee-*.png` | [IEEE Xplore](https://ieeexplore.ieee.org/author/248855342300943), 29 Desember 2026. |
| `story-*.png` | Halaman yang sama, diperbesar di browser sebelum dipotong. Daftar penulis IEEE hanya baris pertamanya |
| `hati.png`, `glaukoma.png` | Figure dua paper ICITRI 2026 |
| `saham-shap.png` | Figure paper SIML 2026 (saham bank) |
| `warna.png` | Figure paper ICCRAIDS 2026 |
| `baterai-soc.png`, `baterai-ga.png` | Figure paper EECCIS 2026 |
| `omniflow-modul.png` | Figure paper ICVEE 2026 |
| `text-to-sql.png` | Figure paper SIML 2026 (Text-to-SQL) |
| `mcp-er.png` | Figure paper IC3INA 2026 |
| `omniflow.svg` | [`img/omniflow/logo-blue.svg`](../../img/omniflow/logo-blue.svg) |
| `ironline.svg` | Repo `Web-Compro-Project`, `ironline-id/logo/svg/horizontal-primary-light.svg` |
| Logo lain | Repo `logo`, folder `cleaned/<brand>/svg/` |
