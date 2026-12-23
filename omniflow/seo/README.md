# Banner OG omniflow.id

102 banner (34 halaman × 3 bahasa), 1200×630, WebP. Judul dan keterangan di kiri, ilustrasi ruko dari beranda omniflow.id di kanan.
Banner modul memakai potongan ilustrasi yang cocok, misalnya kasir untuk modul Kasir dan rak gudang untuk Inventaris.

| File | Isi |
|---|---|
| `data.toml` | Teks tiap halaman dan nama potongan gambarnya |
| `generate.ts` | `data.toml` menjadi `banner_*.html`, plus koordinat potongan gambar (`SCENES`) |
| `banner.css` | Tampilan |
| `render.ts` | HTML menjadi `output/omniflow/seo/*.webp` |
| `convert.ts` | Copy ke `Omniflow-id/public/og/`, file lama ditimpa |

```bash
cd designs
bun run omniflow/seo/generate.ts
bun run omniflow/seo/render.ts --force
bun run omniflow/seo/convert.ts
```

## Format data.toml

```toml
[module-hris]
scene = "kantor"
id = ["HRIS", "Rekrutmen, dokumen karyawan, cuti, dan kehadiran."]
en = ["HRIS", "Hiring, employee documents, leave and attendance."]
zh = ["HRIS", "招聘、员工文件、休假和考勤。"]
```

- `scene`: `ruko` untuk ilustrasi utuh, atau salah satu nama di `SCENES`.
- Keterangan kosong berarti banner hanya berisi judul.
- Nama file: `banner_<key>.webp` untuk Inggris, `-id` dan `-zh` untuk bahasa lain. Beranda Inggris memakai `banner_home-en.webp`.

## How SEOHead.tsx resolves banners at runtime

The mapping lives in `Omniflow-id/src/components/SEOHead.tsx` (`resolveOGImage` function):

```
/en                           → /og/banner_home-en.webp
/id                           → /og/banner_home-id.webp
/en/modules                   → /og/banner_modules.webp
/en/modules/hris              → /og/banner_module-hris.webp
/id/modules/accounting        → /og/banner_module-accounting-id.webp
/en/industries                → /og/banner_industries.webp
/en/blog                      → /og/banner_blog.webp
/en/contact                   → /og/banner_contact.webp
/en/affiliate                 → /og/banner_affiliate.webp
/en/blog/some-post            → /og/banner_blog.webp   (fallback, blog posts use explicit image)
```

If a route doesn't match any known static/module path, it falls back to `banner_home-{lang}.webp`.

## Menambah halaman

1. Tambah satu bagian di `data.toml`, lalu jalankan tiga perintah di atas.
2. Daftarkan key-nya di `STATIC_BANNER_KEYS` pada `SEOHead.tsx`.
