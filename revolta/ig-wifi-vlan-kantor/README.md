# Revolta · Wi-Fi kantor dan VLAN tamu

Enam slide 1080 × 1350 dan satu Story 1080 × 1920. Palet dan font mengikuti [`wifi-kantor`](../wifi-kantor/). Kantor 3D digambar dari kode di `kantor.js` dan hanya ilustrasi. Gedung yang sama dipakai di slide 2, 3, 4, dan Story; yang berubah cuma ruang yang terputus dan jalur kabelnya.

Render dari root repo: `node render-ig.mjs revolta/ig-wifi-vlan-kantor`. Skrip memotret tiap `<section>` jadi JPEG q92 di [output](../../output/revolta/ig-wifi-vlan-kantor/) dan gagal kalau teks keluar area aman, bertabrakan, di bawah 24 px, atau tidak tercetak. Kalau Chromium Playwright belum terpasang, isi `CHROME_PATH` dengan lokasi Chrome.

## Aset

| Berkas | Sumber | Lisensi |
|---|---|---|
| `sable.jpg` | [Sable Flow, Unsplash](https://images.unsplash.com/photo-1681949287382-052ea3954a51) | Unsplash |
| `patch.jpg` | [Jordan Harrison, Unsplash](https://images.unsplash.com/photo-1544197150-b99a580bb7a8) | Unsplash |
| `revolta-horizontal-primary.svg` | Repo `logo`, `cleaned/revolta/svg/horizontal-primary.svg` | Milik grup |
| `jakarta.woff2` | [Plus Jakarta Sans](https://fontsource.org/fonts/plus-jakarta-sans) | OFL 1.1 |

## Klaim

| Isi | Sumber |
|---|---|
| Urutan cek satu ruangan, lalu jalur bersama | Artikel `wifi-kantor-putus-saat-rapat` di [revolta.id/blog](https://revolta.id/blog) |
| VLAN 10, 20, 30 dan perlunya aturan firewall | Artikel `cara-setting-mikrotik` di [revolta.id/blog](https://revolta.id/blog) |
| Dukungan jaringan di lokasi mulai Rp1.500.000, 2 kunjungan, di luar perangkat | [revolta.id](https://revolta.id) |
| Isi laporan gangguan di slide 5 | Contoh, dilabeli di slide |
