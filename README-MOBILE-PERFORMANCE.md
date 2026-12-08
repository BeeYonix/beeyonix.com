# BeeYonix mobile performance update

This update focuses on the first mobile visit while preserving the existing page content, routes, enquiry flow, chatbot answers, and desktop presentation.

## Changes

- Converted the footer background from PNG to WebP. The original 1,578,060-byte image is now served from `public/assets/images/hero-image.webp` (about 42,706 bytes in this build, approximately 97% smaller).
- Added transparent WebP variants for the header/footer logos and decorative BeeYonix mark, and updated the website references to use them.
- Made the decorative home, services, AI Tools and contact hero videos desktop-only. Mobile, reduced-motion and data-saver users get the static hero artwork instead of an autoplay video request.
- Disabled non-essential animated artwork, blur surfaces and glow filters at mobile widths to reduce paint/compositing work.
- Split the chatbot knowledge base into a separate JavaScript chunk that loads only when the chatbot is opened.
- Split the enquiry form out of the initial application chunk; it loads when the enquiry modal is opened. The Contact page still loads its form as part of its own lazy route.
- Removed the duplicate early Google Analytics tag from `index.html`. The existing marketing initializer now loads GA4 once after the React app mounts, retaining `G-2XQT05FH1M` as the default while allowing the environment variable to override it.
- Extended below-the-fold rendering containment to the homepage CTA section.

## Validation completed

- `npm run audit:static` passes (65 checks, 0 issues).
- JavaScript/JSX parse validation passed for all 10 source files.
- CSS parse validation passed for all 10 stylesheets.
- All rewritten local asset references were checked against the project files.

## Production build and Lighthouse retest

A full `npm ci` could not complete in the build environment because the npm registry was unreachable; the offline retry confirmed that the Vite package was not cached. Therefore a production Vite build and a fresh mobile Lighthouse run could not be completed here.

Use Node.js 22.12 or newer, then run:

```bash
npm ci
npm run audit:static
npm run build
npm run preview
```

After deployment, run PageSpeed Insights again for `https://www.beeyonix.com/` with the Mobile tab selected. Lighthouse scores vary with device emulation, network conditions, third-party services and live content; a score of 100 cannot be guaranteed from source changes alone. Use the updated report's Opportunities and Diagnostics to address any remaining measured bottlenecks.
