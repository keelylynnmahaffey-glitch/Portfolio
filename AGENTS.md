# Project Rules: Photography Portfolio (Astro)

## 1. Project Overview
- **GOAL:** Fast-loading, minimalist photography portfolio website.
- **Image Performance:** All gallery images must use `loading="lazy"`, responsive `srcset`, and WebP / JPEG formats under 1 MB. No unoptimized 10 MB files in the build.
- **Tech Stack:**: Astro (static output, zero unnecessary JavaScript).
- **Styling:** Clean, responsive CSS that puts the photography first (mobile-first layout, comfortable spacing, lightweight lightbox only).

## 2. Content & Folder Structure
- Organize photos using **Astro Content Collections** with one folder per gallery section and **one single `index.md`** file inside each folder to manage photo order and alt text:
  ```text
  src/content/galleries/
  └── <section-name>/
      ├── index.md          # Lists section title, description, and photos (filename + alt text)
      ├── photo-01.jpg
      └── photo-02.jpg```