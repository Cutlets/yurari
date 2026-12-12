# Yurari

แม่แบบบล็อกแบบสแตติกที่ต่อยอดจาก [Fuwari](https://github.com/saicaca/fuwari) และสร้างด้วย [Astro](https://astro.build) ผ่านการทดสอบด้วย Node.js 26.15.0 LTS และ pnpm 12.29.0

[ตัวอย่างเว็บไซต์ Yurari (Cloudflare)](https://yurari-demo.dotguin.io/) · [ตัวอย่างเว็บไซต์ Fuwari ต้นฉบับ](https://fuwari.vercel.app)

![ภาพตัวอย่าง Fuwari](https://raw.githubusercontent.com/saicaca/resource/main/fuwari/home.png)

## ✨ คุณสมบัติ

- [x] สร้างด้วย [Astro](https://astro.build) และ [Tailwind CSS](https://tailwindcss.com)
- [x] มีอนิเมชั่นและการเปลี่ยนหน้าอย่างลื่นไหล
- [x] โหมดสว่าง / โหมดมืด
- [x] ปรับแต่งสีธีมและแบนเนอร์ได้
- [x] Responsive design (หน้าตาเว็บปรับเปลี่ยนตามขนาดจอ)
- [x] ฟังก์ชันการค้นหา ขับเคลื่อนด้วย [Pagefind](https://pagefind.app/)
- [x] [คุณสมบัติเพิ่มเติมสำหรับมาร์กดาวน์](../src/content/posts/markdown-extended.md)
- [x] สารบัญ
- [x] RSS feed

## 🚀 เริ่มต้นใช้งาน

1. โคลน [Yurari](https://github.com/Cutlets/yurari) แล้วเปิดโฟลเดอร์ของโปรเจกต์
2. ใช้ Node.js รุ่นที่ระบุใน [`.nvmrc`](../.nvmrc) หากยังไม่มี pnpm ให้ติดตั้งด้วย `npm install -g pnpm@12.29.0` แล้วรัน `pnpm install --frozen-lockfile`
   - ไบนารี Node.js สำหรับ Linux จากโครงการ Node.js อาจต้องใช้แพ็กเกจ `libatomic` จากดิสทริบิวชันที่ใช้อยู่ [บันทึกการเผยแพร่ Node.js 26 LTS](https://nodejs.org/en/blog/release/v26.13.0)
3. ปรับแต่งบล็อกใน [`src/config.ts`](../src/config.ts) แล้วรัน `pnpm dev`
4. รัน `pnpm new-post <filename>` เพื่อสร้างโพสต์ Markdown แล้วแก้ไขไฟล์ใน `src/content/posts/`
5. ตั้งค่าตัวแปรสภาพแวดล้อม `SITE_URL` ตอนบิลด์ให้เป็น URL ของเว็บไซต์จริง หากเผยแพร่ในเส้นทางย่อย เช่น `/journal/` ให้กำหนดเส้นทางนั้นใน `base` ของ [`astro.config.mjs`](../astro.config.mjs) รัน `pnpm build` แล้วอัปโหลด `dist/` ไปยังโฮสต์แบบสแตติก [คู่มือการเผยแพร่ Astro](https://docs.astro.build/en/guides/deploy/)

หากต้องการลองค้นหาด้วย Pagefind ในเครื่อง ให้รัน `pnpm build` แล้วตามด้วย `pnpm preview`

## 📝 Frontmatter (ส่วนหัวไฟล์) ของโพสต์

```yaml
---
title: โพสต์แรกของฉัน
published: 2023-09-09
description: นี่คือโพสต์แรกของเว็บบล็อก Astro อันใหม่ของฉัน
image: ./cover.jpg
tags: [Foo, Bar]
category: Front-end
draft: false
lang: ja      # เขียนค่านี้เมื่อภาษาของโพสต์นั้น ๆ แตกต่างจากภาษาของเว็บไซต์ที่ตั้งค่าไว้ใน src/config.ts เท่านั้น
---
```

วาง `cover.jpg` ไว้ในโฟลเดอร์เดียวกับไฟล์ Markdown หากไม่ใช้ภาพปก ให้เว้นฟิลด์ `image` ได้

## 🧩 Markdown Extended Syntax

Yurari รองรับ [GitHub Flavored Markdown](https://github.github.com/gfm/) และส่วนขยายต่อไปนี้

- Admonitions หรือ กล่องข้อมูลพิเศษ ([ดูตัวอย่างและการใช้งาน](../src/content/posts/markdown-extended.md#admonitions))
- การ์ด GitHub Repository ([ดูตัวอย่างและการใช้งาน](../src/content/posts/markdown-extended.md#github-repository-cards))
- บล็อกโค้ดขั้นสูง ด้วย Expressive Code ([ดูตัวอย่าง](../src/content/posts/expressive-code.md) / [เอกสารประกอบ](https://expressive-code.com/))
- สูตรคณิตศาสตร์แบบในบรรทัดและแบบแยกบล็อกด้วย KaTeX [ตัวอย่าง](../src/content/posts/markdown.md)

## ⚡ คำสั่ง

คำสั่งที่รันได้ใน terminal จาก root ของโปรเจกต์:

| คำสั่ง                       | การทำงาน                                               |
|:---------------------------|:-------------------------------------------------------|
| `pnpm install --frozen-lockfile` | ติดตั้ง dependencies ตามไฟล์ล็อก |
| `pnpm dev`                 | เปิดเซิร์ฟเวอร์สำหรับการพัฒนาแบบ local ที่ `localhost:4321`    |
| `pnpm build` | สร้างเว็บสแตติกและดัชนี Pagefind ใน `dist/` |
| `pnpm preview`             | ดูตัวอย่าง build ของคุณแบบ local ก่อนที่จะ deploy จริง         |
| `pnpm check` | รันการตรวจสอบของ Astro |
| `pnpm type-check` | สร้างชนิดข้อมูลของ Astro และตรวจสอบการประกาศชนิดของ TypeScript |
| `pnpm format`              | จัดรูปแบบโค้ดของคุณด้วย Biome                               |
| `pnpm new-post <filename>` | สร้างโพสต์ใหม่                                            |
| `pnpm astro ...`           | รันคำสั่ง CLI เช่น `astro add`, `astro check`              |
| `pnpm astro --help`        | แสดงวิธีใช้งาน Astro CLI                                  |

## 📄 สัญญาอนุญาต

โปรเจกต์นี้เผยแพร่ภายใต้สัญญาอนุญาตแบบ MIT License
