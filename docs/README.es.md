# Yurari

Una plantilla de blog estático basada en [Fuwari](https://github.com/saicaca/fuwari) y construida con [Astro](https://astro.build). Probada con Node.js 26.15.0 LTS y pnpm 12.29.0.

[Demo de Yurari (Cloudflare)](https://yurari-demo.dotguin.io/) · [Demo de Fuwari](https://fuwari.vercel.app)

![Vista previa de Fuwari](https://raw.githubusercontent.com/saicaca/resource/main/fuwari/home.png)

## ✨ Características

- [x] Construido con [Astro](https://astro.build) y [Tailwind CSS](https://tailwindcss.com)
- [x] Animaciones suaves y transiciones de página
- [x] Modo claro / oscuro
- [x] Colores del tema y banner personalizables
- [x] Diseño responsivo
- [x] Búsqueda con [Pagefind](https://pagefind.app/)
- [x] [Extensiones de Markdown](../src/content/posts/markdown-extended.md)
- [x] TOC (Tabla de Contenidos)
- [x] Fuente RSS

## 🚀 Primeros pasos

1. Clona [Yurari](https://github.com/Cutlets/yurari) y abre el directorio del repositorio.
2. Usa la versión de Node.js indicada en [`.nvmrc`](../.nvmrc). Si necesitas pnpm, instálalo con `npm install -g pnpm@12.29.0`. Ejecuta `pnpm install --frozen-lockfile`.
   - El binario oficial de Node.js para Linux puede requerir el paquete `libatomic` de tu distribución. [Notas de Node.js 26 LTS](https://nodejs.org/en/blog/release/v26.13.0)
3. Edita [`src/config.ts`](../src/config.ts) para personalizar el blog y ejecuta `pnpm dev`.
4. Ejecuta `pnpm new-post <nombre-de-archivo>` y edita la entrada Markdown en `src/content/posts/`.
5. Configura la variable de entorno de compilación `SITE_URL` con la URL de producción. Si publicas bajo una ruta como `/journal/`, configura `base` en [`astro.config.mjs`](../astro.config.mjs). Ejecuta `pnpm build` y publica `dist/` en un alojamiento estático. [Guía de despliegue de Astro](https://docs.astro.build/en/guides/deploy/)

Para probar la búsqueda de Pagefind en local, ejecuta `pnpm build` y luego `pnpm preview`.

## ⚙️ Cabecera de las Entradas

```yaml
---
title: Mi Primer Post en el Blog
published: 2023-09-09
description: Esta es la primera entrada de mi nuevo blog con Astro.
image: ./cover.jpg
tags: [Foo, Bar]
category: Front-end
draft: false
---
```

Coloca `cover.jpg` junto al archivo Markdown. Puedes omitir `image` si la entrada no lleva portada.

## 🧞 Comandos

Todos los comandos se ejecutan desde la raíz del proyecto, desde una terminal:

| Comando                             | Acción                                            |
|:------------------------------------|:--------------------------------------------------|
| `pnpm install --frozen-lockfile` | Instala las dependencias del archivo de bloqueo. |
| `pnpm dev`                          | Inicia el servidor de desarrollo local en `localhost:4321` |
| `pnpm build` | Genera el sitio estático y el índice de Pagefind en `dist/`. |
| `pnpm preview`                      | Previsualiza la web localmente, antes del despliegue |
| `pnpm check` | Ejecuta los diagnósticos de Astro. |
| `pnpm type-check` | Genera los tipos de Astro y comprueba las declaraciones TypeScript. |
| `pnpm new-post <nombre-de-archivo>` | Crea una nueva entrada                            |
| `pnpm astro ...`                    | Ejecuta comandos CLI como `astro add`, `astro check` |
| `pnpm astro --help`                 | Obtén ayuda para usar el CLI de Astro             |
