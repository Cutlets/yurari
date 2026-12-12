# Yurari

[Fuwari](https://github.com/saicaca/fuwari) をベースに [Astro](https://astro.build) で構築した静的ブログテンプレートです。Node.js 26.15.0 LTS と pnpm 12.29.0 で動作を確認しています。

[Yurari のデモ (Cloudflare)](https://yurari-demo.dotguin.io/) · [元の Fuwari のデモ](https://fuwari.vercel.app)

![Fuwari のプレビュー](https://raw.githubusercontent.com/saicaca/resource/main/fuwari/home.png)

## ✨ 特徴

- [x] [Astro](https://astro.build) 及び [Tailwind CSS](https://tailwindcss.com) で構築
- [x] スムーズなアニメーションとページ遷移
- [x] ライト/ダークテーマ対応
- [x] カスタマイズ可能なテーマカラーとバナー
- [x] レスポンシブデザイン
- [x] [Pagefind](https://pagefind.app/) による検索
- [x] [Markdown 拡張機能](../src/content/posts/markdown-extended.md)
- [x] 目次
- [x] RSS フィード

## 🚀 はじめに

1. [Yurari](https://github.com/Cutlets/yurari) をクローンし、リポジトリのディレクトリを開きます。
2. [`.nvmrc`](../.nvmrc) に記載の Node.js を使います。必要に応じて `npm install -g pnpm@12.29.0` で pnpm を入れ、`pnpm install --frozen-lockfile` を実行します。
   - Linux 向け公式バイナリには、ディストリビューションの `libatomic` パッケージが必要な場合があります。[Node.js 26 LTS のリリースノート](https://nodejs.org/en/blog/release/v26.13.0)
3. [`src/config.ts`](../src/config.ts) でブログ設定を変更し、`pnpm dev` を実行します。
4. `pnpm new-post <filename>` で Markdown 記事を作成し、`src/content/posts/` 内のファイルを編集します。
5. ビルド時の環境変数 `SITE_URL` に公開 URL を指定します。`/journal/` のようなサブパスで公開する場合は、[`astro.config.mjs`](../astro.config.mjs) の `base` にそのパスを設定します。`pnpm build` を実行し、`dist/` を静的ホスティングに公開します。[Astro のデプロイガイド](https://docs.astro.build/ja/guides/deploy/)

Pagefind の検索をローカルで試すには、`pnpm build` の後に `pnpm preview` を実行します。

## ⚙️ 記事のフロントマター

```yaml
---
title: My First Blog Post
published: 2023-09-09
description: This is the first post of my new Astro blog.
image: ./cover.jpg
tags: [Foo, Bar]
category: Front-end
draft: false
---
```

`cover.jpg` は Markdown ファイルと同じディレクトリに置きます。カバー画像の指定は任意です。

## 🧞 コマンド

すべてのコマンドは、ターミナルでプロジェクトのルートから実行する必要があります:

| Command                             | Action                                      |
|:------------------------------------|:--------------------------------------------|
| `pnpm install --frozen-lockfile` | ロックファイルに従って依存関係をインストール |
| `pnpm dev`                          | `localhost:4321` で開発用ローカルサーバーを起動            |
| `pnpm build` | 静的サイトと Pagefind のインデックスを `dist/` に生成 |
| `pnpm preview`                      | デプロイ前の内容をローカルでプレビュー                         |
| `pnpm check` | Astro の診断を実行 |
| `pnpm type-check` | Astro の型を生成し、TypeScript の型宣言を検査 |
| `pnpm new-post <filename>`          | 新しい投稿を作成                                    |
| `pnpm astro ...`                    | `astro add`, `astro check` の様なコマンドを実行する際に使用 |
| `pnpm astro --help`                 | Astro CLIのヘルプを表示                            |
