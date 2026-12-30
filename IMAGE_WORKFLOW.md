# Gallery image workflow

For complete setup and content examples, see [README.md](README.md).

Keep each gallery's images beside its `index.md` in `src/content/galleries/<section>/`.

1. Prepare each gallery image as `.jpg`, `.jpeg`, or `.webp` and keep the source file under 1 MB.
2. Add the filename and descriptive alt text to the `photos` list in that section's `index.md`. Keep entries in the order you want them displayed. Add `caption` only when one should be visible.
3. Astro builds responsive WebP variants from these source images for the home page, category covers, and gallery pages.

The static build checks that listed image files exist, use an allowed extension, and stay under 1 MB. The first item in `photos` controls both the category cover and category hero.
