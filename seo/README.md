# Banner OG situs

Semua banner OG diproduksi di repo ini, lalu hasil jadinya dicopy ke repo situs. Situs tidak bergantung ke `designs`.

| Situs | Sumber | Buat HTML | Copy ke situs |
|---|---|---|---|
| bizzagi.com | `bizzagi/seo/generate.ts`, data dari `Bizzagi/data` | `bun run bizzagi/seo/generate.ts` | `bun run bizzagi/seo/convert.ts --force` |
| orvix.id | `orvix/seo/compro.ts`, artikel dari `orvix-id` | `bun run orvix/seo/compro.ts` | `bun run orvix/seo/convert.ts --force` |
| platform dan docs Orvix | `orvix/seo/data.toml` | `bun run orvix/seo/generate.ts` | `bun run orvix/seo/convert.ts --platform --force` atau `--docs --force` |
| omniflow.id | `omniflow/seo/data.toml` | `bun run omniflow/seo/generate.ts` | `bun run omniflow/seo/convert.ts` |
| braincore.id | `braincore/seo/*.html` | – | `bun run seo/copy.ts braincore` |
| ironline.id | `ironline/seo/*.html` | – | `bun run seo/copy.ts ironline` |
| revolta.id | `revolta/seo/banner_home.html` | – | `bun run seo/copy.ts revolta` |
| megalogic.id | `megalogic/seo/banner_home.html` | – | `bun run seo/copy.ts megalogic` |
| algonetwork.id | `algonetwork/seo/banner_home.html` | – | `bun run seo/copy.ts algonetwork` |

## Gaya per brand

Tiap brand punya gaya sendiri yang diambil dari situsnya. Jangan samakan antar brand (keputusan owner, 23 Desember 2026).

Selera owner (24 Desember 2026): elegan, yaitu satu gambar kuat yang berkaitan dengan isi, banyak ruang kosong, judul sedang, dan
garis halus. Yang ditolak: kolase foto, diagram padat penuh label, dan banner yang hanya berisi teks.

| Brand | Gaya |
|---|---|
| Braincore | Biru tua, garis data yang dihitung sungguhan (`braincore/seo/art.js`), satu gambar per topik |
| Bizzagi | Hijau penuh, harga paling besar |
| Omniflow | Putih dengan ilustrasi ruko |
| Revolta | Biru gelap, kabel patch tertata rapi, satu kabel menyala |
| AlgoNetwork | Bola dunia dan daftar unit bisnis |
| Orvix | Gelap, teks di tengah |
| Megalogic | Putih, lapisan database, web, dan mobile dalam gambar isometrik |
| Ironline | Gelap, rata kiri, logo besar samar |

## Render

Bizzagi, Orvix, dan Omniflow punya `render.ts` sendiri. Tambahkan `--force` kalau PNG lama harus ditimpa. Yang lain:

```bash
node render.mjs --width 1200 --height 630 --scale 1 --png megalogic/seo/banner_home.html
```

Hasilnya masuk ke `output/<brand>/seo/`.

## Letak repo situs

Skrip mencari repo situs di samping `designs`, lalu di `Web-Compro-Project/`. Untuk uji coba tanpa menulis ke repo asli,
arahkan `SITES_DIR` ke folder berisi salinannya.

## Yang perlu diingat

- Banner Ironline memakai Segoe UI dan Consolas, jadi render di Windows. PNG di `output/ironline/seo` sama dengan yang live.
- `revolta/revolta_og.html` adalah desain lama dan tidak dipakai lagi.
