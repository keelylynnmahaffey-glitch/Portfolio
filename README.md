# Photography Portfolio

A minimal, static photography portfolio built with Astro. Gallery sections are managed through Astro Content Collections, so adding a gallery folder adds its category navigation and page automatically.

## Run locally

Requirements: Node.js and npm.

```powershell
npm.cmd install
$env:ASTRO_TELEMETRY_DISABLED = "1"
npm.cmd run dev
```

Open the local URL printed by Astro, usually `http://localhost:4321/`. Keep the terminal running while you browse and press **Ctrl+C** to stop the server.

To create a production build:

```powershell
npm.cmd run build
```

The generated static site is written to `dist/`.

## Deploy to GitHub Pages

The project is configured for the repository site at `https://keelylynnmahaffey-glitch.github.io/Portfolio/`. The workflow in `.github/workflows/deploy.yml` builds and deploys whenever a commit reaches `main`, and it can also be started manually from the repository's **Actions** tab.

To enable Pages the first time, open the repository on GitHub and go to **Settings → Pages**. Under **Build and deployment**, set **Source** to **GitHub Actions**. Then push the project changes to `main`. When the workflow finishes successfully, open the deployed URL above; workflow status and any build errors are available in the **Actions** tab.

## Add a gallery

Create one folder per category under `src/content/galleries/`. Each folder must contain one `index.md` and the image files it lists:

```text
src/content/galleries/
└── wildlife/
    ├── index.md
    ├── forest.jpg
    └── heron.webp
```

Use this format in `index.md`:

```md
---
title: Wildlife
description: Optional short introduction to this collection.
photos:
  - filename: forest.jpg
    alt: Morning light falling through a quiet forest
    caption: Optional visible caption
  - filename: heron.webp
    alt: A heron standing in shallow water
---
```

- Keep `photos` in the desired display order. The first item becomes the category card image and the category page hero.
- Every photo needs descriptive, nonempty alt text. Captions are optional.
- Use `.jpg`, `.jpeg`, or `.webp` source files. Keep gallery images under 1 MB.
- The folder name becomes the URL slug. The title in `index.md` is used for the visible category name.
- No route or navigation edits are needed; Astro discovers the new section from the content collection.

The current starter galleries are `portraits`, `nature`, and `sports`. Replace their empty `photos: []` lists as images and descriptions become available.

## Update the About section

Edit `src/content/about/index.md`. Its Markdown body is the About text, and its frontmatter controls the heading and optional photo:

```md
---
title: About me
photo:
  filename: portrait.jpg
  alt: The photographer standing beside a window
---

Write the biography here. Markdown paragraphs are supported.
```

Put the optional image beside `index.md` in `src/content/about/`. If no image is supplied, the page shows a neutral placeholder.

## Image delivery

Astro generates responsive WebP variants for gallery and About images. Gallery photo references are checked during the static build for a matching file and the 1 MB size limit. More image notes are in [IMAGE_WORKFLOW.md](IMAGE_WORKFLOW.md).
