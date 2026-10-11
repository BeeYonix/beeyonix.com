# BeeYonix homepage replacement patch

This patch reworks the homepage hero to follow the supplied AiVORA PHP homepage's composition: full-width moving dashboard backdrop, dark layered overlay, four-line headline, paired pill CTAs, animated capability hub on the right, lower glass panel, fixed side rail and a pale decorative section transition. BeeYonix copy and yellow/black styling replace AiVORA's brand-specific content.

## Replace these files

Copy the files from this patch into the existing React/Vite BeeYonix project, preserving the folder paths:

- `src/main.jsx`
- `src/overrides.css`
- `src/marketing.js` (new)
- `index.html`
- `public/assets/images/beeyonix-hero.mp4` and `public/assets/images/beeyonix-hero-poster.webp` (homepage motion background and loading poster)
- `api/submit-enquiry.js` (new optional Vercel function for reCAPTCHA verification and Google Forms forwarding)
- `.env.example` (configuration reference; do not rename it to `.env` without supplying your own keys)

Other routes and their components remain in `src/main.jsx` and are not visually redesigned in this phase.

## Enable reCAPTCHA v3 on BeeYonix

1. Register `beeyonix.com` (and `www.beeyonix.com`, if used) in Google reCAPTCHA Admin and create a **new BeeYonix key pair**.
2. Set `VITE_RECAPTCHA_SITE_KEY` in the Vercel project's build environment and `RECAPTCHA_SECRET_KEY` as a server-only environment variable. Never prefix the secret with `VITE_` or place it in client code.
3. For lead submission that mirrors the PHP source, create a BeeYonix-owned Google Form and map the six fields in its `formResponse` request. Set `GOOGLE_FORMS_RESPONSE_URL` and `GOOGLE_FORMS_ENTRY_NAME`, `GOOGLE_FORMS_ENTRY_PHONE`, `GOOGLE_FORMS_ENTRY_EMAIL`, `GOOGLE_FORMS_ENTRY_SERVICE`, `GOOGLE_FORMS_ENTRY_MESSAGE`, and `GOOGLE_FORMS_ENTRY_CONSENT` in Vercel's server environment. Each entry mapping must look like `entry.123456789`. The response URL must end in `/formResponse`.
4. Deploy to Vercel so `/api/submit-enquiry` can verify the token and submit the lead. Standard `vite dev` does not run Vercel serverless functions; use `vercel dev` for end-to-end local verification.
5. If reCAPTCHA keys are not configured, the WhatsApp enquiry path remains usable, but the site does **not** claim reCAPTCHA protection and no Google reCAPTCHA badge will be shown. If keys are configured but no BeeYonix Google Form is set up yet, it verifies the token and falls back to the WhatsApp hand-off.

The server endpoint validates the reCAPTCHA v3 hostname, action and risk score before submitting to the configured BeeYonix-owned Google Form. No AiVORA reCAPTCHA secrets, Analytics IDs, or Google Form IDs are reused.

## Enable measurement for Ads

Set only the IDs BeeYonix actually owns:

- `VITE_GA4_MEASUREMENT_ID` — GA4 ID such as `G-XXXXXXXXXX`
- `VITE_GOOGLE_ADS_ID` — Google Ads ID such as `AW-XXXXXXXXX`
- `VITE_GOOGLE_ADS_CONVERSION_LABEL` — the conversion label for the enquiry/contact action
- `VITE_META_PIXEL_ID` — BeeYonix Meta Pixel ID

The homepage patch sends page views when IDs are configured. When an enquiry is accepted by the configured form destination or handed off to WhatsApp, it records a `contact_initiated` GA4 event, a configured Google Ads conversion (if a conversion label exists), and a Meta `Contact` event. For the WhatsApp fallback, this means the contact journey started—not proof that a message was sent or a sale occurred. Keep tracking IDs blank until the corresponding accounts and privacy/consent settings are ready.

## SEO approach

The homepage uses a concise title and description, canonical URL, index/follow directives, Open Graph and X/Twitter preview metadata, and Organization / WebSite / service-list structured data. It avoids a stuffed `meta keywords` tag. Existing sitemap, robots and `llms.txt` files are retained; verify the final production URLs and Search Console ownership after deployment.

## Run

```bash
npm install
npm run dev
npm run build
```
