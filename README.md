# BeeYonix Website (React + Vite)

A React/Vite rebuild of the supplied AiVORA Techlabs PHP site's visual approach, adapted to BeeYonix's yellow-and-black identity and Stage 1 / Stage 2 plan.

## Run locally

```bash
npm install
npm run dev
```

## Build for production

```bash
npm run build
npm run preview
```

## Routes

- `/` — Home
- `/about` — About BeeYonix
- `/services` — Stage 1 service directory
- `/custom-apps` — Custom application development
- `/websites` — Website design and development
- `/low-code-websites` — WordPress / Shopify
- `/maintenance-websites` — Maintenance and landing pages
- `/hosting` — Hosting and deployment
- `/ai-tools` — Planned AI product concepts
- `/roadmap` — Stage 1 and Stage 2 roadmap
- `/work` — Delivery approach
- `/faq` — Frequently asked questions
- `/contact` — Contact and enquiry form
- `/privacy-policy` and `/terms` — Legal pages

## Enquiries

The form validates the key fields and opens a pre-filled WhatsApp message to +91 6362638317. The visitor must press Send in WhatsApp. The website does not include a private email-sending backend. For automated server-side delivery, connect a serverless endpoint or form service before launch.

## Deployment

A Vercel rewrite and Netlify `_redirects` fallback are included so client-side routes resolve on direct visits. Update the domain in `public/sitemap.xml`, `public/robots.txt`, canonical URLs and metadata if the final domain convention changes.

## Product roadmap note

AI Lead Recovery / Receptionist, AI Tender Intelligence, AI Compliance / ISO OS, CRM and Inventory are presented as planned concepts. No live signup, billing, or product dashboard is claimed.
