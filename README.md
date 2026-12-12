# Yurari

A static blog template built with [Astro](https://astro.build) and based on [Fuwari](https://github.com/saicaca/fuwari). The current build has been verified with Node.js 26.15.0 LTS and pnpm 12.29.0.

[Dependency upgrade plan (한국어)](docs/dependency-upgrade-plan.md)

[**Yurari demo (Cloudflare)**](https://yurari-demo.dotguin.io/) · [**Upstream Fuwari demo**](https://fuwari.vercel.app)

![Fuwari preview](https://raw.githubusercontent.com/saicaca/resource/main/fuwari/home.png)

🌏 README in
[**中文**](docs/README.zh-CN.md) /
[**日本語**](docs/README.ja.md) /
[**한국어**](docs/README.ko.md) /
[**Español**](docs/README.es.md) /
[**ไทย**](docs/README.th.md) /
[**Tiếng Việt**](docs/README.vi.md) /
[**Bahasa Indonesia**](docs/README.id.md) (Provided by the community and may not always be up-to-date)

## ✨ Features

- [x] Built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com)
- [x] Smooth animations and page transitions
- [x] Light / dark mode
- [x] Customizable theme colors & banner
- [x] Responsive design
- [x] Search functionality with [Pagefind](https://pagefind.app/)
- [x] [Markdown extensions](src/content/posts/markdown-extended.md)
- [x] Table of contents
- [x] RSS feed

## 🚀 Getting Started

1. Clone [Yurari](https://github.com/Cutlets/yurari) and open the repository directory.
2. Use the Node.js version in [`.nvmrc`](.nvmrc). Install pnpm with `npm install -g pnpm@12.29.0` if needed, then run `pnpm install --frozen-lockfile`.
   - The official Node.js binary for Linux may require your distribution's `libatomic` package. [Node.js 26 LTS release notes](https://nodejs.org/en/blog/release/v26.13.0)
3. Edit [`src/config.ts`](src/config.ts) to customize your blog, then run `pnpm dev`.
4. Run `pnpm new-post <filename>` to create a Markdown post and edit it in `src/content/posts/`.
5. Set the `SITE_URL` build environment variable to your production URL. If you publish under a subpath such as `/journal/`, set `base` in [`astro.config.mjs`](astro.config.mjs). Run `pnpm build` and publish `dist/` to a static host. [Astro deployment guide](https://docs.astro.build/en/guides/deploy/)

To try Pagefind search locally, run `pnpm build` and then `pnpm preview`.

## Migrating from Fuwari

- Use the Node.js version pinned in [`.nvmrc`](.nvmrc) and pnpm 12.29.0. Install dependencies from Yurari’s lockfile with `pnpm install --frozen-lockfile`.
- Set `SITE_URL` to your public URL at build time so Yurari generates the sitemap and uses your domain in RSS links.
- Move custom Tailwind 3 settings from `tailwind.config.cjs` and `postcss.config.mjs` to the [global stylesheet](src/styles/global.css) or Vite configuration. Tailwind 4 targets Chrome 111+, Safari 16.4+, and Firefox 128+. [Tailwind upgrade guide](https://tailwindcss.com/docs/upgrade-guide)
- Move custom Astro collections to `src/content.config.ts` with a content loader. Replace `entry.slug` with `entry.id` and `entry.render()` with `render(entry)`. Put custom Markdown plugins inside `unified()` in `astro.config.mjs`. [Astro content collection migration](https://docs.astro.build/en/guides/upgrade-to/v6/#removed-legacy-content-collections)
- Update hardcoded `/pagefind/` URLs to the versioned `/pagefind-<version>/` path. If you parse RSS body HTML, check your selectors against the new output.

## 📝 Frontmatter of Posts

```yaml
---
title: My First Blog Post
published: 2023-09-09
description: This is the first post of my new Astro blog.
image: ./cover.jpg
tags: [Foo, Bar]
category: Front-end
draft: false
lang: ja      # Set when the post's language differs from the site's language in src/config.ts
---
```

Put `cover.jpg` beside the Markdown file, or omit `image` for a post without a cover.

## 🧩 Markdown Extended Syntax

Yurari supports [GitHub Flavored Markdown](https://github.github.com/gfm/) and these extensions.

- Admonitions, including GitHub-style alerts. [Examples](src/content/posts/markdown-extended.md#admonitions)
- GitHub repository cards. [Examples](src/content/posts/markdown-extended.md#github-repository-cards)
- Enhanced code blocks with Expressive Code. [Examples](src/content/posts/expressive-code.md) · [Documentation](https://expressive-code.com/)
- Inline and display math with KaTeX. [Examples](src/content/posts/markdown.md)

## ⚡ Commands

Run these commands from the project root.

| Command                    | Action                                              |
|:---------------------------|:----------------------------------------------------|
| `pnpm install --frozen-lockfile` | Installs dependencies from the lockfile          |
| `pnpm dev`                 | Starts local dev server at `localhost:4321`         |
| `pnpm build`               | Builds the static site and Pagefind index in `dist/` |
| `pnpm preview`             | Preview your build locally, before deploying        |
| `pnpm check`               | Runs Astro diagnostics                              |
| `pnpm type-check`          | Generates Astro types and checks TypeScript declarations |
| `pnpm format`              | Format your code using Biome                        |
| `pnpm new-post <filename>` | Create a new post                                   |
| `pnpm astro ...`           | Run CLI commands like `astro add`, `astro check`    |
| `pnpm astro --help`        | Get help using the Astro CLI                        |

## 📄 License

This project is licensed under the MIT License.
