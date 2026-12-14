# BeeYonix Website (React + Vite)

A React/Vite rebuild of the supplied AiVORA Techlabs PHP site's visual approach, adapted to BeeYonix's yellow-and-black identity and Stage 1 / Stage 2 plan.

## Run locally

```bash
npm install
npm run dev
```

## Supabase setup

The admin panel and public blog use Supabase directly. Before running the app, copy `.env.example` to `.env` and set:

- `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` for browser authentication, blog reads and admin operations.
- `SUPABASE_URL` and `SUPABASE_SECRET_KEY` for the server-side enquiry endpoint. Keep the secret key server-only. Public contact form submissions are saved to `public.enquiries` and appear in `/admin/enquiries`.

Run [`supabase/migrations/202612140001_beeyonix_admin_blog.sql`](./supabase/migrations/202612140001_beeyonix_admin_blog.sql) in the Supabase SQL Editor. Then create an Auth user and run [`supabase/provision-first-admin.example.sql`](./supabase/provision-first-admin.example.sql) after replacing the email placeholder. The `blog-media` storage bucket and row-level security policies are created by the migration.

The admin login is available at `/admin/login`. It requires an active row in `public.admin_users`; the two modules are `/admin/enquiries` and `/admin/blog`.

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
