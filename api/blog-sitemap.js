import { fetchPublishedPosts } from './_blog-helpers.js';

const SITE = 'https://www.beeyonix.com';
const STATIC_ROUTES = [
  '/', '/about', '/services', '/custom-apps', '/websites', '/low-code-websites',
  '/maintenance-websites', '/hosting', '/ai-tools', '/roadmap', '/work', '/faq',
  '/contact', '/privacy-policy', '/terms', '/blog',
];
const xmlEscape = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&apos;');

export default async function handler(req, res) {
  if (req.method !== 'GET') { res.setHeader('Allow', 'GET'); return res.status(405).send('Method not allowed.'); }
  try {
    const posts = await fetchPublishedPosts({ limit: 1000 });
    const staticXml = STATIC_ROUTES.map(route => `<url><loc>${SITE}${route === '/' ? '/' : route}</loc></url>`).join('');
    const postXml = posts.map(post => `<url><loc>${xmlEscape(post.canonical_url || `${SITE}/blog/${post.slug}`)}</loc>${post.updated_at ? `<lastmod>${new Date(post.updated_at).toISOString()}</lastmod>` : ''}</url>`).join('');
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=86400');
    return res.status(200).send(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${staticXml}${postXml}</urlset>`);
  } catch (error) {
    console.error('BeeYonix sitemap error:', error);
    // Keep the sitemap useful for existing site pages during a temporary CMS outage.
    const fallbackXml = STATIC_ROUTES.map(route => `<url><loc>${SITE}${route === '/' ? '/' : route}</loc></url>`).join('');
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.setHeader('Cache-Control', 'no-store');
    return res.status(200).send(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${fallbackXml}</urlset>`);
  }
}
