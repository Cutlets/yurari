# Yurari

Templat blog statis berbasis [Fuwari](https://github.com/saicaca/fuwari) yang dibangun dengan [Astro](https://astro.build). Telah diuji dengan Node.js 26.15.0 LTS dan pnpm 12.29.0.

[Demo Yurari (Cloudflare)](https://yurari-demo.dotguin.io/) · [Demo Fuwari asli](https://fuwari.vercel.app)

![Pratinjau Fuwari](https://raw.githubusercontent.com/saicaca/resource/main/fuwari/home.png)

🌏 README dalam
[**中文**](README.zh-CN.md) /
[**日本語**](README.ja.md) /
[**한국어**](README.ko.md) /
[**Español**](README.es.md) /
[**ไทย**](README.th.md) /
[**Tiếng Việt**](README.vi.md) /
**Bahasa Indonesia (ini)** (Disediakan oleh komunitas, mungkin tidak selalu paling mutakhir)

## ✨ Fitur

- [x] Dibangun dengan [Astro](https://astro.build) dan [Tailwind CSS](https://tailwindcss.com)
- [x] Animasi dan transisi halaman yang halus
- [x] Mode terang / gelap
- [x] Warna tema & banner yang bisa dikustomisasi
- [x] Desain responsif
- [x] Fitur pencarian dengan [Pagefind](https://pagefind.app/)
- [x] [Fitur markdown tambahan](../src/content/posts/markdown-extended.md)
- [x] Daftar isi (Table of Contents)
- [x] RSS feed

## 🚀 Memulai

1. Klon [Yurari](https://github.com/Cutlets/yurari) dan buka direktori repositori.
2. Gunakan versi Node.js di [`.nvmrc`](../.nvmrc). Jika perlu, instal pnpm dengan `npm install -g pnpm@12.29.0`, lalu jalankan `pnpm install --frozen-lockfile`.
   - Biner resmi Node.js untuk Linux mungkin memerlukan paket `libatomic` dari distribusi yang kamu gunakan. [Catatan rilis Node.js 26 LTS](https://nodejs.org/en/blog/release/v26.13.0)
3. Edit [`src/config.ts`](../src/config.ts) untuk menyesuaikan blog, lalu jalankan `pnpm dev`.
4. Jalankan `pnpm new-post <nama-file>` untuk membuat postingan Markdown, lalu edit di `src/content/posts/`.
5. Atur variabel lingkungan build `SITE_URL` ke URL produksi. Jika situs dipublikasikan di subpath seperti `/journal/`, atur `base` di [`astro.config.mjs`](../astro.config.mjs). Jalankan `pnpm build` dan publikasikan `dist/` ke hosting statis. [Panduan deployment Astro](https://docs.astro.build/en/guides/deploy/)

Untuk mencoba pencarian Pagefind secara lokal, jalankan `pnpm build` lalu `pnpm preview`.

## 📝 Frontmatter Postingan

```yaml
---
title: Judul Postingan Pertama Saya
published: 2023-09-09
description: Ini adalah postingan pertama blog Astro saya.
image: ./cover.jpg
tags: [Foo, Bar]
category: Front-end
draft: false
lang: id   # Isi hanya jika bahasa postingan berbeda dari bahasa default di src/config.ts
---
```

Simpan `cover.jpg` di folder yang sama dengan berkas Markdown. Kolom `image` bersifat opsional.

## 🧩 Markdown Sintaks Ekstensi

Yurari mendukung [GitHub Flavored Markdown](https://github.github.com/gfm/) dan ekstensi berikut.

- Admonisi ([Pratinjau & Cara Pakai](../src/content/posts/markdown-extended.md#admonitions))
- Kartu repositori GitHub ([Pratinjau & Cara Pakai](../src/content/posts/markdown-extended.md#github-repository-cards))
- Kode blok ekspresif lewat Expressive Code ([Pratinjau](../src/content/posts/expressive-code.md) / [Dokumentasi](https://expressive-code.com/))
- Rumus inline dan blok dengan KaTeX. [Contoh](../src/content/posts/markdown.md)

## ⚡ Perintah

Semua perintah dijalankan dari root proyek, via terminal:

| Perintah                     | Aksi                                                      |
|:-----------------------------|:----------------------------------------------------------|
| `pnpm install --frozen-lockfile` | Instal dependensi berdasarkan lockfile |
| `pnpm dev`                   | Menjalankan server dev lokal di `localhost:4321`          |
| `pnpm build` | Membuat situs statis dan indeks Pagefind di `dist/` |
| `pnpm preview`               | Pratinjau hasil build sebelum deploy                      |
| `pnpm check` | Menjalankan diagnostik Astro |
| `pnpm type-check` | Menghasilkan tipe Astro dan memeriksa deklarasi TypeScript |
| `pnpm format`                | Format kode dengan Biome                                  |
| `pnpm new-post <nama-file>`  | Membuat postingan baru                                    |
| `pnpm astro ...`             | Jalankan perintah CLI seperti `astro add`, `astro check`  |
| `pnpm astro --help`          | Bantuan menggunakan Astro CLI                             |

## 📄 Lisensi

Proyek ini dilisensikan di bawah MIT License.

---

> Dokumentasi ini tersedia dalam Bahasa Indonesia. Untuk bahasa lain, lihat README di direktori docs.
