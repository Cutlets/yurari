# Yurari

基于 [Fuwari](https://github.com/saicaca/fuwari) 的 [Astro](https://astro.build) 静态博客模板，已在 Node.js 26.15.0 LTS 和 pnpm 12.29.0 下验证。

[Yurari 演示 (Cloudflare)](https://yurari-demo.dotguin.io/) · [原版 Fuwari 演示](https://fuwari.vercel.app)

![Fuwari 预览](https://raw.githubusercontent.com/saicaca/resource/main/fuwari/home.png)

## ✨ 功能特性

- [x] 基于 Astro 和 Tailwind CSS 开发
- [x] 流畅的动画和页面过渡
- [x] 亮色 / 暗色模式
- [x] 自定义主题色和横幅图片
- [x] 响应式设计
- [x] [Pagefind](https://pagefind.app/) 搜索
- [x] [Markdown 扩展](../src/content/posts/markdown-extended.md)
- [x] 文内目录
- [x] RSS 订阅

## 🚀 开始使用

1. 克隆 [Yurari](https://github.com/Cutlets/yurari)，然后进入仓库目录。
2. 使用 [`.nvmrc`](../.nvmrc) 指定的 Node.js。如需安装 pnpm，运行 `npm install -g pnpm@12.29.0`，再执行 `pnpm install --frozen-lockfile`。
   - Linux 官方二进制文件可能需要发行版提供的 `libatomic` 软件包。[Node.js 26 LTS 发布说明](https://nodejs.org/en/blog/release/v26.13.0)
3. 编辑 [`src/config.ts`](../src/config.ts) 自定义博客，然后执行 `pnpm dev`。
4. 执行 `pnpm new-post <filename>` 创建 Markdown 文章，并在 `src/content/posts/` 中编辑。
5. 将构建环境变量 `SITE_URL` 设为正式站点的 URL。如果部署到 `/journal/` 等子路径，请在 [`astro.config.mjs`](../astro.config.mjs) 中设置 `base`。执行 `pnpm build` 后，将 `dist/` 发布到静态托管服务。[Astro 部署指南](https://docs.astro.build/zh-cn/guides/deploy/)

要在本地试用 Pagefind 搜索，请先运行 `pnpm build`，再运行 `pnpm preview`。

## ⚙️ 文章 Frontmatter

```yaml
---
title: My First Blog Post
published: 2023-09-09
description: This is the first post of my new Astro blog.
image: ./cover.jpg
tags: [Foo, Bar]
category: Front-end
draft: false
lang: ja      # 仅当文章语言与 src/config.ts 中的网站语言不同时需要设置
---
```

将 `cover.jpg` 放在 Markdown 文件旁边。文章无需封面时可省略 `image`。

## 🧞 指令

下列指令均需要在项目根目录执行：

| Command                           | Action                            |
|:----------------------------------|:----------------------------------|
| `pnpm install --frozen-lockfile` | 按照锁文件安装依赖 |
| `pnpm dev`                        | 在 `localhost:4321` 启动本地开发服务器      |
| `pnpm build` | 在 `dist/` 中生成静态站点和 Pagefind 索引 |
| `pnpm preview`                    | 本地预览已构建的网站                        |
| `pnpm check` | 运行 Astro 诊断 |
| `pnpm type-check` | 生成 Astro 类型并检查 TypeScript 声明 |
| `pnpm new-post <filename>`        | 创建新文章                             |
| `pnpm astro ...`                  | 执行 `astro add`, `astro check` 等指令 |
| `pnpm astro --help`               | 显示 Astro CLI 帮助                   |
