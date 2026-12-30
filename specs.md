# Photography Portfolio Website Specification

## 1. Product summary

Create a fast, minimalist photography portfolio that lets a mixed audience browse the photographer’s work by subject. The site is a showcase, not a booking or sales funnel. Contact features are out of scope for the first release, while the structure should leave a clear path to add them later.

## 2. Goals and success criteria

### Goals

- Put photography at the center of every page and interaction.
- Make it easy to move between portfolio categories and browse each collection.
- Provide a concise introduction to the photographer on the home page.
- Allow new gallery sections to appear in portfolio navigation through the content structure, without manually rebuilding navigation labels in multiple places.
- Keep the experience responsive, accessible, and quick to load.

### Out of scope for the initial release

- Contact forms, booking flows, commerce, print sales, and pricing.
- Account creation, comments, or other visitor-generated content.
- Analytics unless requested later.

## 3. Audience and primary use

The audience is mixed: people who want to explore the photography, as well as potential clients and peers. The main user journey is to arrive at the home page, get an immediate impression of the work, browse one or more portfolio categories, and optionally read the About section.

## 4. Information architecture

### Home

- A top navigation bar, ordered from left to right as: **Home – Portfolio dropdown – logo – About**. The logo sits centrally between the navigation links and links to Home. On smaller screens, preserve the same destinations and logo prominence while adapting spacing or menu presentation to fit.
- The navigation bar has a blurred, translucent background so its controls remain distinct over the photography. Keep labels legible against all hero images.
- Directly beneath and visually behind the navigation is a rotating, full-width photo gallery/hero. It has previous and next arrows at the sides and pagination dots along the bottom to show the current position in the sequence. Visitors can traverse the images manually with either control; the gallery also rotates automatically. Rotation timing and pause behavior remain to be finalized.
- Below the hero, show selectable areas for each portfolio category. Each area displays the category name and the first image ordered in that category’s content file. Selecting an area opens that category page.
- About section on the same page. Selecting “About” in navigation scrolls to this section and updates the URL fragment where practical.
- Footer with basic site identity and navigation. Do not show contact or social calls to action until those are requested and supplied.

### Portfolio category pages

Initial categories:

- Portraits
- Nature
- Sports

Each category has its own gallery page and is listed in the portfolio navigation/dropdown. Additional categories should be discovered from the gallery content folders and included automatically. Category display names should be derived from explicit section metadata where available, with a readable title-cased folder name as fallback.

Category page layout:

- Reuse the shared top navigation, with the same order and blurred, translucent treatment.
- Begin with a large hero area using the first image in that category’s ordered image list. Center the category name over the image.
- Place the category’s masonry image gallery after the hero.
- The category hero and home category selection area must use the first image according to the order in the category’s `index.md`, so the displayed cover is predictable and editorially controlled.

### Navigation

- Main links, in the home header’s left-to-right order: Home, Portfolio dropdown, centered logo, About.
- Portfolio opens or reveals links to each available gallery category. On narrow screens, provide an accessible compact menu with the same destinations.
- Navigation must remain usable with keyboard and touch. Clearly indicate the current page/category.

## 5. Gallery experience

- Display photos in a responsive masonry-style layout that preserves each image’s natural aspect ratio.
- Keep ordering controlled by the gallery’s content file; do not reorder photos by filename or randomize them.
- Each image must have descriptive alt text provided with the gallery content. Do not rely on filenames as alt text.
- Captions are optional and should only appear when supplied. Avoid adding visible labels that compete with the images.
- The layout should adapt to available width, reducing column count on smaller screens without horizontal overflow.
- A lightweight image lightbox may be used, consistent with the project rules. If included, support closing with Escape, clear previous/next controls, keyboard navigation, focus handling, and a usable touch experience. Do not add heavy client-side behavior solely for the gallery.
- Images must use lazy loading, responsive `srcset`, and WebP/JPEG variants under 1 MB. Avoid shipping unoptimized originals in the production build.

## 6. Visual direction

Use the supplied [Santrizos Photography portfolio reference](https://www.santrizosphotography.com/portfolio/) as a directional reference for a photography-first portfolio and clear category browsing. The site should feel restrained and let the photographs provide most of the color and visual character. The home page’s image hero, blurred navigation, category selection areas, and category hero layout are defined above. Do not reproduce the reference site’s branding or exact layout.

Specific colors, typography, logo, and photographer branding are not yet provided. Use a quiet, high-contrast neutral foundation, comfortable spacing, and minimal decoration until final brand materials are supplied. Favor legible typography and avoid motion or overlays that distract from viewing images.

## 7. Content management and organization

Use Astro Content Collections. Store each gallery section in its own folder under `src/content/galleries/`, with one `index.md` in each folder containing the section title, description, and ordered photo entries with filenames and alt text. Keep the image files alongside that index file, following the project’s `AGENTS.md` structure.

The content model should support:

- Section title and optional description.
- Ordered list of image filename and required alt text entries.
- Optional caption per image.
- The first ordered photo is the category cover image for both the home-page category selection area and that category hero; no separate cover-image field is needed for the initial release.

Adding a gallery folder with its `index.md` and images should make the category available to the portfolio navigation and gallery routing. Validate content so missing image files or required alt text are caught during the build.

## 8. Responsive design and accessibility

- Design mobile-first and ensure pages work across phone, tablet, and desktop widths.
- Use semantic landmarks and headings, visible keyboard focus, descriptive link names, and sufficient text/background contrast.
- Ensure the navigation and any lightbox can be operated by keyboard and touch.
- Respect reduced-motion preferences if transitions are used.
- Keep text readable and avoid using color alone to signal current navigation state.
- Provide meaningful alt text for every gallery image; use empty alt only for genuinely decorative imagery.

## 9. Performance and technical constraints

- Build with Astro static output and avoid unnecessary JavaScript.
- All gallery images must use `loading="lazy"`, responsive `srcset`, and WebP/JPEG formats under 1 MB, per `AGENTS.md`.
- Do not include unoptimized 10 MB originals in the build.
- Keep any lightbox lightweight and progressively enhance the static gallery.
- Optimize images for their rendered sizes and ensure the first visible content is not delayed by below-the-fold images.

## 10. SEO and sharing

- Provide a unique page title and description for the home page and each gallery page.
- Use meaningful page headings and clean, readable URLs based on gallery slugs.
- Include basic social sharing metadata when brand/title/content details are available.
- Do not invent photographer identity, location, or service claims; those details will be provided with the content.

## 11. Future extension: contact

Keep navigation, page layout, and content structure easy to extend with a Contact destination later. No contact UI should appear in the initial release. A future contact feature may include a dedicated page or section and an inquiry form, but field requirements, delivery method, and spam protection are undecided and must be specified before implementation.

## 12. Open content inputs

The following can be supplied later and should not block the initial design structure:

- Photographer/brand name and logo, if any.
- Home-page featured images and gallery photographs.
- About biography and any preferred tone.
- Per-image alt text, ordering, and optional captions.
- Final color and typography preferences, if different from the neutral default.
- Page title/description wording and any social profile links.

