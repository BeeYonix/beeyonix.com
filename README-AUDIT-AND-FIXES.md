# BeeYonix Blank-Screen Fix & SEO Audit

This patch was prepared against the exact `BeeYonix-React-Vite(4).zip` supplied for the audit.

## What was checked

- Entry point and React mount: `index.html`, `src/main.jsx`
- Every JSX/JS source file and CSS stylesheet
- Local import paths, public image/video references and route wiring
- Shared contact form / reCAPTCHA hand-off and marketing initialization
- `package.json`, `package-lock.json`, Vite config and deployment fallbacks
- `robots.txt`, sitemap URL uniqueness and `llms.txt`
- Route-specific titles, descriptions, canonical URLs, social metadata and JSON-LD

## Changes made

1. Pinned dependencies to the exact versions already present in `package-lock.json` instead of using the non-deterministic `latest` range. Added an explicit Node engine requirement compatible with the locked Vite version.
2. Added a React error boundary. If a React render exception occurs, the visitor receives a branded recovery screen rather than an empty white view; the technical error is logged to the browser console and displayed in development mode.
3. Added an HTML startup fallback. If the app's module entry does not load, the visitor receives a visible startup message rather than a permanently blank root element.
4. Made the first-visit popup storage check tolerant of browsers that block session storage.
5. Wrapped optional marketing initialization/page-view tracking so tracking errors do not interfere with the core UI.
6. Normalized route paths for canonical metadata and set unknown routes to `noindex,follow` after the app starts.
7. Extracted route SEO data into `src/seo-data.js` and added `scripts/generate-route-html.mjs`. The build now creates route-specific HTML entry files with the correct title, meta description, canonical URL, Open Graph/Twitter metadata and suitable initial structured data.
8. Added explicit hosting rewrites for known routes, and added `scripts/audit-source.mjs` plus `npm run audit:static` for repeatable source/asset checks.
9. Added BeeYonix LinkedIn and Instagram URLs to the Organization structured data.

## Commands

Use Node.js `22.12.0` or newer.

```bash
npm ci
npm run audit:static
npm run dev
```

Before deploying:

```bash
npm run build
npm run preview
```

The build now runs `vite build` and then emits the SEO-aware route HTML files into `dist/`.

## Important diagnosis note

No deterministic JSX syntax error, missing local import, missing referenced asset, invalid CSS syntax, malformed JSON config or invalid sitemap was found in the uploaded source. The uploaded project did not include installed `node_modules`. Attempting to install dependencies in the audit environment failed because package tarball requests to the npm registry returned DNS errors (`EAI_AGAIN`), so a true Vite production build and interactive browser test could not be completed here. The additions above improve reliability and make startup/render failures visible, but the exact runtime exception that caused the reported white screen still needs confirmation from the browser console if it persists after a clean install.

## SEO boundary

The build now provides route-specific metadata in the initial HTML response. The visible page body is still rendered by React in the browser; this is not full server-side rendering. Google can render JavaScript, but a future prerender/SSR step would be the next upgrade if search engines or social crawlers are not reliably seeing page content. SEO improvements do not guarantee rankings or advertising performance.

## BeeYonix-owned production configuration

Keep BeeYonix's own reCAPTCHA keys, GA4 measurement ID, Google Ads conversion ID/label and Meta Pixel ID in its deployment environment. Do not use another company's private keys or tracking credentials. The contact form opens a WhatsApp hand-off unless reCAPTCHA and a lead destination are configured.
