import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { slugify } from '../src/blog/content-utils.js';

const SITE = 'https://www.beeyonix.com';
const LIST_FIELDS = 'id,title,slug,excerpt,category,published_at,updated_at,meta_description,canonical_url,cover_image_url,cover_image_alt';
const ARTICLE_FIELDS = 'id,title,slug,excerpt,content_html,category,author,published_at,updated_at,seo_title,meta_description,primary_keyword,secondary_keywords,canonical_url,cover_image_url,cover_image_alt,faqs,reading_minutes,schema_mode,custom_schema';

function envValue(...names) {
  for (const name of names) if (process.env[name]) return process.env[name];
  return '';
}

function escapeHtml(value = '') {
  return String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');
}

function safeUrl(value = '', type = 'href') {
  const url = String(value).trim();
  if (type === 'src') return /^https:\/\//i.test(url) ? url : '';
  if (/^(https?:|mailto:|tel:|\/|#)/i.test(url) && !/^\/\//.test(url)) return url;
  return '';
}

export function sanitizeHtml(input = '') {
  let html = String(input || '');
  html = html.replace(/<!--[\s\S]*?-->/g, '');
  html = html.replace(/<(script|style|iframe|object|embed|form|input|button|textarea|select|svg|math)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, '');
  html = html.replace(/<(script|style|iframe|object|embed|form|input|button|textarea|select|svg|math)\b[^>]*\/?>/gi, '');
  const allowed = new Set(['p','h1','h2','h3','h4','h5','h6','strong','b','em','i','u','s','ul','ol','li','blockquote','a','img','table','thead','tbody','tr','th','td','hr','br','pre','code','figure','figcaption']);
  return html.replace(/<\/?([a-zA-Z0-9-]+)([^>]*)>/g, (full, rawTag, rawAttrs) => {
    const tag = rawTag.toLowerCase();
    if (!allowed.has(tag)) return '';
    const closing = full.startsWith('</');
    if (closing) return `</${tag}>`;
    const attributes = [];
    if (tag === 'a') {
      const href = rawAttrs.match(/\bhref\s*=\s*(["'])(.*?)\1/i)?.[2] || '';
      const safe = safeUrl(href);
      if (safe) {
        attributes.push(`href="${escapeHtml(safe)}"`);
        attributes.push('rel="noopener noreferrer"');
        if (/^https?:/i.test(safe)) attributes.push('target="_blank"');
      }
    }
    if (tag === 'img') {
      const src = rawAttrs.match(/\bsrc\s*=\s*(["'])(.*?)\1/i)?.[2] || '';
      const alt = rawAttrs.match(/\balt\s*=\s*(["'])(.*?)\1/i)?.[2] || '';
      const safe = safeUrl(src, 'src');
      if (!safe) return '';
      attributes.push(`src="${escapeHtml(safe)}"`, `alt="${escapeHtml(alt)}"`, 'loading="lazy"', 'decoding="async"');
    }
    if (tag === 'th') attributes.push('scope="col"');
    return `<${tag}${attributes.length ? ` ${attributes.join(' ')}` : ''}>`;
  });
}

export async function fetchPublishedPosts({ slug, limit = 100 } = {}) {
  const url = envValue('SUPABASE_URL', 'VITE_SUPABASE_URL') || (process.env.SUPABASE_PROJECT_ID ? `https://${process.env.SUPABASE_PROJECT_ID}.supabase.co` : '');
  const key = envValue('SUPABASE_PUBLISHABLE_KEY', 'VITE_SUPABASE_PUBLISHABLE_KEY');
  if (!url || !key) throw new Error('Supabase public environment variables are missing.');
  const query = new URLSearchParams({
    select: slug ? ARTICLE_FIELDS : LIST_FIELDS,
    status: 'eq.published',
    published_at: `lte.${new Date().toISOString()}`,
    order: 'published_at.desc',
    limit: String(limit),
  });
  if (slug) query.set('slug', `eq.${slug}`);
  const response = await fetch(`${url.replace(/\/$/, '')}/rest/v1/blog_posts?${query.toString()}`, {
    headers: { apikey: key },
  });
  const text = await response.text();
  let data;
  try { data = text ? JSON.parse(text) : []; } catch { data = []; }
  if (!response.ok) throw new Error(data?.message || data?.hint || `Supabase returned ${response.status}.`);
  return data || [];
}

function jsonScript(value) {
  return JSON.stringify(value).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026');
}

function plainHtmlText(html = '') {
  return String(html).replace(/<[^>]*>/g, '').replaceAll('&amp;', '&').replaceAll('&nbsp;', ' ').replaceAll('&quot;', '"').replaceAll('&#39;', "'").replaceAll('&lt;', '<').replaceAll('&gt;', '>').trim();
}

function prepareArticleBody(post) {
  let content = sanitizeHtml(post.content_html || '');
  const firstHeading = content.match(/<h2\b[^>]*>([\s\S]*?)<\/h2>/i);
  if (firstHeading && plainHtmlText(firstHeading[1]) === post.title) content = content.replace(firstHeading[0], '');
  content = content.replace(/<p>\s*(?:<strong>|<b>)?By the BeeYonix Team\b[\s\S]*?<\/p>/i, '');

  const headings = [];
  const used = new Set();
  content = content.replace(/<h([23])\b[^>]*>([\s\S]*?)<\/h\1>/gi, (_match, level, inner) => {
    const label = plainHtmlText(inner);
    const base = slugify(label) || 'section';
    let id = base;
    let suffix = 2;
    while (used.has(id)) id = base + '-' + suffix++;
    used.add(id);
    headings.push({ id, label, level: Number(level) });
    return '<h' + level + ' id="' + escapeHtml(id) + '">' + inner + '</h' + level + '>';
  });

  const manualToc = content.match(/<p>\s*(?:<strong>|<b>)?In this guide(?:<\/strong>|<\/b>)?\s*<\/p>\s*(<ol\b[^>]*>[\s\S]*?<\/ol>)/i);
  let tocItems = [];
  if (manualToc) {
    tocItems = Array.from(manualToc[1].matchAll(/<li\b[^>]*>\s*<a\b[^>]*href="#([^"]+)"[^>]*>([\s\S]*?)<\/a>\s*<\/li>/gi), match => ({ id: match[1], label: plainHtmlText(match[2]) })).filter(item => item.id && item.label);
    if (tocItems.length) content = content.replace(manualToc[0], '');
  }
  if (!tocItems.length) tocItems = headings.filter(item => item.level === 2).map(({ id, label }) => ({ id, label }));
  const toc = tocItems.length ? '<div class="by-blog-contents-card"><span class="by-blog-kicker">IN THIS GUIDE</span><nav aria-label="Article contents"><ol>' + tocItems.map(item => '<li><a href="#' + escapeHtml(item.id) + '">' + escapeHtml(item.label) + '</a></li>').join('') + '</ol></nav></div>' : '';
  return toc + content;
}

function schemaFor(post) {
  if (post.schema_mode === 'custom' && post.custom_schema && typeof post.custom_schema === 'object') return post.custom_schema;
  const article = {
    '@type': 'Article',
    '@id': `${SITE}/blog/${post.slug}#article`,
    headline: post.title,
    description: post.meta_description || post.excerpt || post.title,
    author: { '@type': 'Organization', name: post.author || 'BeeYonix Team', url: SITE },
    publisher: { '@type': 'Organization', name: 'BeeYonix', url: SITE, logo: { '@type': 'ImageObject', url: `${SITE}/assets/images/beeyonix-logo-transparent.webp` } },
    datePublished: post.published_at,
    dateModified: post.updated_at || post.published_at,
    mainEntityOfPage: post.canonical_url || `${SITE}/blog/${post.slug}`,
    image: post.cover_image_url || `${SITE}/assets/images/beeyonix-og.jpg`,
    articleSection: post.category || 'Insights',
    keywords: [post.primary_keyword, ...(Array.isArray(post.secondary_keywords) ? post.secondary_keywords : [])].filter(Boolean),
    inLanguage: 'en-IN',
  };
  const graph = [article];
  if (Array.isArray(post.faqs) && post.faqs.length) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${SITE}/blog/${post.slug}#faq`,
      mainEntity: post.faqs.filter(faq => faq?.question && faq?.answer).map(faq => ({
        '@type': 'Question', name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      })),
    });
  }
  graph.push({ '@type': 'BreadcrumbList', '@id': `${SITE}/blog/${post.slug}#breadcrumb`, itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE}/blog` },
    { '@type': 'ListItem', position: 3, name: post.title, item: post.canonical_url || `${SITE}/blog/${post.slug}` },
  ] });
  return { '@context': 'https://schema.org', '@graph': graph };
}

function replaceMeta(html, regex, replacement) {
  if (regex.test(html)) return html.replace(regex, replacement);
  return html.replace('</head>', `  ${replacement}\n  </head>`);
}

async function getTemplate() {
  const candidates = [path.join(process.cwd(), 'dist', 'index.html'), path.join(process.cwd(), 'index.html')];
  for (const file of candidates) {
    try { return await readFile(file, 'utf8'); } catch { /* Try the next expected deployment location. */ }
  }
  throw new Error('Could not load the production HTML template. Check that the Vercel build includes dist/index.html.');
}

function injectRoot(template, content) {
  const start = template.indexOf('<div id="root">');
  const noscript = template.indexOf('<noscript', start);
  const end = noscript >= 0 ? template.lastIndexOf('</div>', noscript) : -1;
  if (start < 0 || end < start) throw new Error('The BeeYonix HTML root element could not be located.');
  return `${template.slice(0, start)}<div id="root">${content}</div>${template.slice(end + 6)}`;
}

function pageHtml(template, { title, description, canonical, image, imageAlt = '', keywords = [], type = 'website', root, schema, robots = 'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1', status = 200 }) {
  let html = injectRoot(template, root);
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(title)}</title>`);
  html = replaceMeta(html, /<meta\s+name="description"[^>]*>/i, `<meta name="description" content="${escapeHtml(description)}" />`);
  html = replaceMeta(html, /<meta\s+name="robots"[^>]*>/i, `<meta name="robots" content="${escapeHtml(robots)}" />`);
  html = replaceMeta(html, /<link\s+rel="canonical"[^>]*>/i, `<link rel="canonical" href="${escapeHtml(canonical)}" />`);
  html = replaceMeta(html, /<meta\s+property="og:title"[^>]*>/i, `<meta property="og:title" content="${escapeHtml(title)}" />`);
  html = replaceMeta(html, /<meta\s+property="og:description"[^>]*>/i, `<meta property="og:description" content="${escapeHtml(description)}" />`);
  html = replaceMeta(html, /<meta\s+property="og:url"[^>]*>/i, `<meta property="og:url" content="${escapeHtml(canonical)}" />`);
  html = replaceMeta(html, /<meta\s+property="og:type"[^>]*>/i, `<meta property="og:type" content="${type}" />`);
  html = replaceMeta(html, /<meta\s+property="og:image"[^>]*>/i, `<meta property="og:image" content="${escapeHtml(image)}" />`);
  if (imageAlt) html = replaceMeta(html, /<meta\s+property="og:image:alt"[^>]*>/i, `<meta property="og:image:alt" content="${escapeHtml(imageAlt)}" />`);
  if (keywords.length) html = replaceMeta(html, /<meta\s+name="keywords"[^>]*>/i, `<meta name="keywords" content="${escapeHtml(keywords.join(', '))}" />`);
  html = replaceMeta(html, /<meta\s+name="twitter:title"[^>]*>/i, `<meta name="twitter:title" content="${escapeHtml(title)}" />`);
  html = replaceMeta(html, /<meta\s+name="twitter:description"[^>]*>/i, `<meta name="twitter:description" content="${escapeHtml(description)}" />`);
  html = replaceMeta(html, /<meta\s+name="twitter:image"[^>]*>/i, `<meta name="twitter:image" content="${escapeHtml(image)}" />`);
  html = replaceMeta(html, /<meta\s+name="twitter:card"[^>]*>/i, '<meta name="twitter:card" content="summary_large_image" />');
  html = replaceMeta(html, /<meta\s+name="twitter:url"[^>]*>/i, `<meta name="twitter:url" content="${escapeHtml(canonical)}" />`);
  if (schema) html = html.replace('</head>', `  <script id="beeyonix-blog-server-schema" type="application/ld+json">${jsonScript(schema)}</script>\n  </head>`);
  return { html, status };
}

function listingContent(posts) {
  const cards = posts.map(post => {
    const date = post.published_at ? new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(post.published_at)) : '';
    const image = post.cover_image_url ? `<img src="${escapeHtml(post.cover_image_url)}" alt="${escapeHtml(post.cover_image_alt || post.title)}" loading="lazy" />` : '<div class="by-blog-image-fallback">BeeYonix Insights</div>';
    return `<article class="by-blog-card"><a class="by-blog-card-image" href="/blog/${escapeHtml(post.slug)}">${image}</a><div class="by-blog-card-body"><div class="by-blog-meta"><span>${escapeHtml(post.category || 'Insights')}</span><i>·</i><span>${escapeHtml(date)}</span></div><h2><a href="/blog/${escapeHtml(post.slug)}">${escapeHtml(post.title)}</a></h2><p>${escapeHtml(post.excerpt || post.meta_description || '')}</p><a class="by-blog-read" href="/blog/${escapeHtml(post.slug)}">Read article →</a></div></article>`;
  }).join('');
  return `<div class="by-blog-page"><section class="by-blog-hero"><div class="shell"><div class="by-blog-eyebrow">BEEYONIX JOURNAL</div><h1>Ideas for building<br><span>what’s next.</span></h1><p>Practical perspectives on software, websites, digital products and the technology helping businesses move forward.</p></div></section><section class="by-blog-content shell"><div class="by-blog-section-heading"><div><span class="by-blog-kicker">LATEST THINKING</span><h2>Insights &amp; articles</h2></div></div>${posts.length ? `<div class="by-blog-grid">${cards}</div>` : '<div class="seo-static-content"><h2>New ideas are on the way.</h2><p>BeeYonix articles will appear here once they are published.</p></div>'}<section class="by-blog-listing-cta"><div><span class="by-blog-kicker">BUILDING A WEBSITE?</span><h2>Plan your next digital project with BeeYonix.</h2><p>Explore our website services or tell us what you are planning.</p></div><a href="/websites">Explore website services →</a></section></section></div>`;
}

function articleContent(post) {
  const title = escapeHtml(post.title);
  const excerpt = escapeHtml(post.excerpt || '');
  const date = post.published_at ? new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(post.published_at)) : '';
  const cover = post.cover_image_url ? `<div class="shell by-blog-cover"><img src="${escapeHtml(post.cover_image_url)}" alt="${escapeHtml(post.cover_image_alt || post.title)}" fetchpriority="high" /></div>` : '';
  const content = prepareArticleBody(post);
  const hasVisibleFaqHeading = /<h[2-4]\b[^>]*>[^<]*frequently asked questions[^<]*<\/h[2-4]>/i.test(content);
  const faqSection = !hasVisibleFaqHeading && Array.isArray(post.faqs) && post.faqs.some(faq => faq?.question && faq?.answer)
    ? `<section class="by-blog-faqs"><h2>Frequently Asked Questions</h2>${post.faqs.filter(faq => faq?.question && faq?.answer).map(faq => `<div class="by-blog-faq-item"><h3>${escapeHtml(faq.question)}</h3><p>${escapeHtml(faq.answer)}</p></div>`).join('')}</section>`
    : '';
  return `<article class="by-blog-article"><header class="by-blog-article-hero"><div class="shell"><a class="by-blog-back" href="/blog">← All articles</a><div class="by-blog-meta"><span>${escapeHtml(post.category || 'Insights')}</span><i>·</i><span>${escapeHtml(date)}</span><i>·</i><span>${Number(post.reading_minutes || 1)} min read</span></div><h1>${title}</h1>${excerpt ? `<p class="by-blog-article-excerpt">${excerpt}</p>` : ''}<p class="by-blog-author">By ${escapeHtml(post.author || 'BeeYonix Team')}</p><a class="by-blog-hero-cta" href="/contact">Get a website project estimate →</a></div></header>${cover}<div class="shell by-blog-article-layout"><div class="by-blog-article-body"><div class="by-blog-article-rich">${content}</div>${faqSection}<section class="by-blog-inline-cta"><div><span class="by-blog-kicker">PLANNING A WEBSITE?</span><h2>Get a clear scope before you commit.</h2><p>Tell us what you are building. We will help map the right approach, features and next steps for your budget.</p></div><a href="/contact">Discuss your project →</a></section></div><aside class="by-blog-article-aside"><div><span class="by-blog-kicker">NEED A DIGITAL PARTNER?</span><h3>Let’s turn your idea into something useful.</h3><p>Talk with BeeYonix about a business website, ecommerce store or custom application.</p><a href="/contact">Request a project estimate →</a><a class="by-blog-aside-secondary" href="/websites">Explore website services →</a><a class="by-blog-aside-secondary" href="/custom-apps">Explore custom apps →</a></div></aside></div></article>`;
}

export async function handleBlogPage(req, res) {
  try {
    const template = await getTemplate();
    const rawSlug = Array.isArray(req.query?.slug) ? req.query.slug[0] : req.query?.slug;
    const slug = String(rawSlug || '').trim();
    if (!slug) {
      const posts = await fetchPublishedPosts({ limit: 100 });
      const description = 'Practical insights from BeeYonix on website development, custom software, WordPress, Shopify and digital growth.';
      const listingSchema = { '@context': 'https://schema.org', '@graph': [
        { '@type': 'CollectionPage', '@id': `${SITE}/blog#webpage`, url: `${SITE}/blog`, name: 'BeeYonix Blog | Website & Software Insights', description, isPartOf: { '@id': `${SITE}/#website` }, inLanguage: 'en-IN' },
        { '@type': 'ItemList', '@id': `${SITE}/blog#articles`, itemListElement: posts.map((post, index) => ({ '@type': 'ListItem', position: index + 1, name: post.title, url: `${SITE}/blog/${post.slug}` })) },
      ] };
      const { html: page } = pageHtml(template, {
        title: 'BeeYonix Blog | Software, Websites & Digital Growth',
        description,
        canonical: `${SITE}/blog`, image: `${SITE}/assets/images/beeyonix-og.jpg`, imageAlt: 'BeeYonix insights on websites and software', type: 'website', root: listingContent(posts), schema: listingSchema,
      });
      // Seed the client route with the server-fetched rows to prevent a loading flash after React mounts.
      const html = page.replace('</body>', `<script id="beeyonix-blog-list-data" type="application/json">${jsonScript(posts)}</script>\n</body>`);
      res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=86400');
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      return res.status(200).send(html);
    }
    const posts = await fetchPublishedPosts({ slug, limit: 1 });
    const post = posts?.[0];
    if (!post) {
      const { html } = pageHtml(template, {
        title: 'Article Not Found | BeeYonix', description: 'The requested BeeYonix article could not be found.', canonical: `${SITE}/blog/${encodeURIComponent(slug)}`,
        image: `${SITE}/assets/images/beeyonix-og.jpg`, root: '<main class="seo-static-content"><h1>Article not found</h1><p>This article may have moved or is no longer available.</p><a href="/blog">Back to the BeeYonix blog</a></main>', robots: 'noindex,follow',
      });
      res.setHeader('Cache-Control', 'no-store');
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      return res.status(404).send(html);
    }
    const title = post.seo_title || post.title;
    const description = post.meta_description || post.excerpt || `Read ${post.title} from BeeYonix.`;
    const canonical = post.canonical_url || `${SITE}/blog/${post.slug}`;
    const image = post.cover_image_url || `${SITE}/assets/images/beeyonix-og.jpg`;
    const keywords = [post.primary_keyword, ...(Array.isArray(post.secondary_keywords) ? post.secondary_keywords : [])].filter(Boolean);
    const { html: page } = pageHtml(template, { title: `${title} | BeeYonix`, description, canonical, image, imageAlt: post.cover_image_alt || post.title, keywords, type: 'article', root: articleContent(post), schema: schemaFor(post) });
    // The JSON payload lets the React route display the same article immediately after mounting.
    const html = page.replace('</body>', `<script id="beeyonix-blog-post-data" type="application/json">${jsonScript(post)}</script>\n</body>`);
    res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=86400');
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    return res.status(200).send(html);
  } catch (err) {
    console.error('BeeYonix blog page render error:', err);
    res.setHeader('Cache-Control', 'no-store');
    return res.status(503).send('BeeYonix blog is temporarily unavailable.');
  }
}

export { SITE, LIST_FIELDS, ARTICLE_FIELDS };
