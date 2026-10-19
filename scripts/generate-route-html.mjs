import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { seoData } from '../src/seo-data.js';

const outDir = path.resolve('dist');
const template = await readFile(path.join(outDir, 'index.html'), 'utf8');
const escapeAttr = (value) => String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const canonicalFor = (route) => `https://www.beeyonix.com${route === '/' ? '/' : route}`;
function replaceMeta(html, regex, replacement) {
  if (!regex.test(html)) throw new Error(`Expected metadata tag not found: ${regex}`);
  return html.replace(regex, replacement);
}
function htmlForRoute(route, [title, description]) {
  const canonical = canonicalFor(route);
  let html = template;
  html = html.replace(/<title>[^<]*<\/title>/i, `<title>${escapeAttr(title)}</title>`);
  html = replaceMeta(html, /<meta\s+name="description"[^>]*>/i, `<meta name="description" content="${escapeAttr(description)}" />`);
  html = replaceMeta(html, /<link\s+rel="canonical"[^>]*>/i, `<link rel="canonical" href="${canonical}" />`);
  html = replaceMeta(html, /<meta\s+property="og:title"[^>]*>/i, `<meta property="og:title" content="${escapeAttr(title)}" />`);
  html = replaceMeta(html, /<meta\s+property="og:description"[^>]*>/i, `<meta property="og:description" content="${escapeAttr(description)}" />`);
  html = replaceMeta(html, /<meta\s+property="og:url"[^>]*>/i, `<meta property="og:url" content="${canonical}" />`);
  html = replaceMeta(html, /<meta\s+name="twitter:title"[^>]*>/i, `<meta name="twitter:title" content="${escapeAttr(title)}" />`);
  html = replaceMeta(html, /<meta\s+name="twitter:description"[^>]*>/i, `<meta name="twitter:description" content="${escapeAttr(description)}" />`);
  const twitterUrl = /<meta\s+name="twitter:url"[^>]*>/i;
  if (twitterUrl.test(html)) html = html.replace(twitterUrl, `<meta name="twitter:url" content="${canonical}" />`);
  else html = html.replace('</head>', `    <meta name="twitter:url" content="${canonical}" />\n  </head>`);
  // The first HTML response gets a WebPage node. Dedicated React pages add richer schema on load.
  // Only pages without their own runtime schema get a static breadcrumb node, avoiding duplicate graph IDs.
  if (route === '/' || route === '/privacy-policy' || route === '/terms') {
    const pageId = `${canonical}#webpage`;
    const graph = [{ '@type': route === '/' ? 'HomePage' : 'WebPage', '@id': pageId, url: canonical, name: title, description, isPartOf: { '@id': 'https://www.beeyonix.com/#website' }, about: { '@id': 'https://www.beeyonix.com/#organization' }, inLanguage: 'en-IN' }];
    if (route !== '/') {
      const currentLabel = route === '/terms' ? 'Terms & Conditions' : 'Privacy Policy';
      graph.push({ '@type': 'BreadcrumbList', '@id': `${canonical}#breadcrumb`, itemListElement: [ { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.beeyonix.com/' }, { '@type': 'ListItem', position: 2, name: currentLabel, item: canonical } ] });
    }
    const staticSchema = `<script id="beeyonix-prerender-page-schema" type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })}</script>`;
    html = html.replace('</head>', `  ${staticSchema}\n  </head>`);
  }
  return html;
}
for (const [route, metadata] of Object.entries(seoData)) {
  const routeHtml = htmlForRoute(route, metadata);
  if (route === '/') {
    await writeFile(path.join(outDir, 'index.html'), routeHtml);
  } else {
    const folder = path.join(outDir, route.replace(/^\//, ''));
    await mkdir(folder, { recursive: true });
    await writeFile(path.join(folder, 'index.html'), routeHtml);
  }
}
console.log(`Generated SEO-aware entry HTML for ${Object.keys(seoData).length} BeeYonix routes.`);
