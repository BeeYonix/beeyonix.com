import { readFile } from 'node:fs/promises';
import path from 'node:path';

export default async function handler(req, res) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD');
    return res.status(405).send('Method not allowed.');
  }
  try {
    const candidates = [path.join(process.cwd(), 'dist', 'index.html'), path.join(process.cwd(), 'index.html')];
    let html = '';
    for (const file of candidates) {
      try { html = await readFile(file, 'utf8'); break; } catch { /* Try the next expected location. */ }
    }
    if (!html) throw new Error('Could not load the BeeYonix application HTML template.');
    html = html.replace(/<title>[\s\S]*?<\/title>/i, '<title>BeeYonix Admin</title>');
    const robots = '<meta name="robots" content="noindex,nofollow,noarchive" />';
    if (/<meta\s+name="robots"[^>]*>/i.test(html)) html = html.replace(/<meta\s+name="robots"[^>]*>/i, robots);
    else html = html.replace('</head>', `  ${robots}\n  </head>`);
    html = html.replace(/<script\b[^>]*type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/gi, '');
    html = html.replace(/<link\s+rel="canonical"[^>]*>/i, '');
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('X-Robots-Tag', 'noindex, nofollow, noarchive');
    if (req.method === 'HEAD') return res.status(200).send('');
    return res.status(200).send(html);
  } catch (error) {
    console.error('BeeYonix admin shell error:', error);
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('X-Robots-Tag', 'noindex, nofollow, noarchive');
    return res.status(503).send('BeeYonix Admin is temporarily unavailable.');
  }
}
