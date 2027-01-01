# Revolta · Perkenalan

Satu gambar 4:5 (2160 × 2700) dan satu Story 9:16 (2160 × 3840, PNG tanpa kompresi), dibuat sebagai unggahan pertama @revolta_id. Lima kabel layanan masuk ke satu switch, karena pesannya "semua diurus satu tim". Kabel dan satu warna cyan yang menyala mengikuti hero [revolta.id](https://revolta.id). Palet dan font sama dengan [`ig-wifi-vlan-kantor`](../ig-wifi-vlan-kantor/).

Render dari root repo:

```sh
node render-ig.mjs revolta/ig-perkenalan              # teks dan tata letak
node revolta/ig-perkenalan/render-kabel.mjs           # hanya kalau kabel.js berubah, butuh internet
```

Kalau Chromium Playwright belum terpasang, isi `CHROME_PATH` dengan lokasi Chrome. `render-kabel.mjs` mencetak titik label tiap port; samakan `left` di `style.css` kalau kameranya digeser.

## Aset

| Berkas | Sumber | Lisensi |
|---|---|---|
| `kabel.jpg`, `kabel-story.jpg` | Digambar dari `kabel.js` dengan [three.js](https://threejs.org) 0.180 | Buatan sendiri |
| `revolta-horizontal-primary.svg` | Repo `logo`, `cleaned/revolta/svg/horizontal-primary.svg` | Milik grup |
| `jakarta.woff2` | [Plus Jakarta Sans](https://fontsource.org/fonts/plus-jakarta-sans) | OFL 1.1 |

## Klaim

Semua dari [revolta.id](https://revolta.id), dicek 29 Desember 2026.

| Isi | Halaman |
|---|---|
| Layanan, dokumen serah terima, konsultasi awal gratis | Beranda |
| Kunjungan Jabodetabek dan sekitarnya, jarak jauh seluruh Indonesia | Tentang |
| Nomor WhatsApp (feed dan caption; Story sengaja hanya mengarah ke situs) | Tombol WhatsApp di situs |
