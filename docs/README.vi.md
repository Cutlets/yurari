# Yurari

Mẫu blog tĩnh dựa trên [Fuwari](https://github.com/saicaca/fuwari) và được xây dựng bằng [Astro](https://astro.build). Đã kiểm tra với Node.js 26.15.0 LTS và pnpm 12.29.0.

[Bản demo Yurari (Cloudflare)](https://yurari-demo.dotguin.io/) · [Bản demo Fuwari gốc](https://fuwari.vercel.app)

![Hình ảnh xem trước của Fuwari](https://raw.githubusercontent.com/saicaca/resource/main/fuwari/home.png)

## ✨ Tính năng

- [x] Được xây dựng bằng [Astro](https://astro.build) và [Tailwind CSS](https://tailwindcss.com)
- [x] Có hoạt ảnh đổi chuyển trang mượt mà
- [x] Chế độ sáng / tối
- [x] Màu sắc và biểu ngữ có thể tùy chỉnh được
- [x] Thiết kế nhanh nhạy
- [x] Có chức năng tìm kiếm với [Pagefind](https://pagefind.app/)
- [x] [Có các tính năng mở rộng của Markdown](../src/content/posts/markdown-extended.md)
- [x] Có mục lục
- [x] Nguồn cấp dữ liệu RSS

## 🚀 Bắt đầu

1. Clone [Yurari](https://github.com/Cutlets/yurari) rồi mở thư mục kho mã.
2. Dùng phiên bản Node.js trong [`.nvmrc`](../.nvmrc). Cài pnpm bằng `npm install -g pnpm@12.29.0` nếu cần, rồi chạy `pnpm install --frozen-lockfile`.
   - Tệp nhị phân Node.js chính thức cho Linux có thể cần gói `libatomic` của bản phân phối. [Ghi chú phát hành Node.js 26 LTS](https://nodejs.org/en/blog/release/v26.13.0)
3. Chỉnh sửa [`src/config.ts`](../src/config.ts) để tùy chỉnh blog, rồi chạy `pnpm dev`.
4. Chạy `pnpm new-post <filename>` để tạo bài viết Markdown và chỉnh sửa trong `src/content/posts/`.
5. Đặt biến môi trường `SITE_URL` khi build thành URL chính thức của trang web. Nếu xuất bản trên đường dẫn con như `/journal/`, hãy đặt `base` trong [`astro.config.mjs`](../astro.config.mjs). Chạy `pnpm build` rồi triển khai `dist/` lên dịch vụ lưu trữ tĩnh. [Hướng dẫn triển khai Astro](https://docs.astro.build/en/guides/deploy/)

Để thử tìm kiếm Pagefind trên máy cục bộ, chạy `pnpm build` rồi `pnpm preview`.

## 📝 Tiêu đề đầy đủ của bài viết

```yaml
---
title: Blog đầu tiên của mình
published: 2023-09-09
description: Đây là bài viết đầu tiên vủa mình trên trang blog tạo bằng Astro này.
image: ./cover.jpg
tags: [Foo, Bar]
category: Front-end
draft: false
lang: ja      # Chỉ đặt nếu ngôn ngữ của bài viết khác với ngôn ngữ của trang web trong src/config.ts
---
```

Đặt `cover.jpg` cùng thư mục với tệp Markdown. Có thể bỏ trường `image` nếu bài viết không có ảnh bìa.

## 🧩 Cú pháp Markdown mở rộng

Yurari hỗ trợ [GitHub Flavored Markdown](https://github.github.com/gfm/) và các phần mở rộng sau.

- Chêm xen ([Xem trước và Cách sử dụng](../src/content/posts/markdown-extended.md#admonitions))
- Thẻ hiển thị kho lưu trữ GitHub ([Xem trước và Cách sử dụng](../src/content/posts/markdown-extended.md#github-repository-cards))
- Các khối mã nâng cao với Expressive Code ([Xem trước](../src/content/posts/expressive-code.md) / [Tài liệu](https://expressive-code.com/))
- Công thức trong dòng và dạng khối bằng KaTeX. [Ví dụ](../src/content/posts/markdown.md)

## ⚡ Lệnh

Tất cả các lệnh được chạy từ thư mục gốc của dự án, từ một bảng điều khiển:

| Lệnh                    | Mục đích                                              |
|:---------------------------|:----------------------------------------------------|
| `pnpm install --frozen-lockfile` | Cài đặt các gói phụ thuộc từ tệp khóa |
| `pnpm dev`                 | Khởi động máy chủ cục bộ tại `localhost:4321`         |
| `pnpm build` | Tạo trang web tĩnh và chỉ mục Pagefind trong `dist/` |
| `pnpm preview`             | Xem trước bản web cục bộ của bạn, trước khi triển khai        |
| `pnpm check` | Chạy chẩn đoán của Astro |
| `pnpm type-check` | Tạo kiểu Astro và kiểm tra khai báo TypeScript |
| `pnpm format`              | Định dạng mã của bạn bằng Biome                       |
| `pnpm new-post <filename>` | Tạo một bài viết mới                               |
| `pnpm astro ...`           | Chạy các lệnh CLI như `astro add`, `astro check`    |
| `pnpm astro --help`        | Nhận trợ giúp sử dụng Astro CLI                       |

## 📄 Giấy phép

Dự án này đã được cấp Giấy phép MIT.
