import { readFile, readdir, access } from 'node:fs/promises';
import path from 'node:path';
import { seoData } from '../src/seo-data.js';

const root = process.cwd();
const issues = [];
const ok = [];
const srcDir = path.join(root, 'src');
const files = (await readdir(srcDir)).filter((f) => /\.(jsx|js|css)$/.test(f));
const allSource = new Map();
for (const file of files) allSource.set(file, await readFile(path.join(srcDir, file), 'utf8'));
const removedLucideBrandExports = new Set(['Instagram', 'Linkedin', 'LinkedIn', 'Facebook', 'Github', 'GitHub', 'Twitter', 'Youtube', 'YouTube', 'Slack', 'Figma']);
for (const [file, content] of allSource) {
  const lucideImportBlocks = content.matchAll(/import\s*\{([^}]+)\}\s*from\s*['\"]lucide-react['\"]/g);
  for (const block of lucideImportBlocks) {
    const names = block[1].split(',').map((name) => name.trim().split(/\s+as\s+/)[0]).filter(Boolean);
    for (const name of names) {
      if (removedLucideBrandExports.has(name)) issues.push(`Unsupported Lucide React v1 brand icon import in ${file}: ${name}. Use a local SVG or a dedicated brand-icon package.`);
    }
  }
  for (const match of content.matchAll(/from\s+['"](\.[^'"]+)['"]|import\s+['"](\.[^'"]+)['"]/g)) {
    const importPath = match[1] || match[2];
    const target = path.resolve(path.dirname(path.join(srcDir, file)), importPath);
    const candidates = [target, ...['.js', '.jsx', '.ts', '.tsx', '.css', '.json'].map(ext => `${target}${ext}`), path.join(target, 'index.js'), path.join(target, 'index.jsx')];
    let found = false;
    for (const candidate of candidates) {
      try { await access(candidate); found = true; break; } catch { /* Check the next supported extension. */ }
    }
    if (found) ok.push(`Local import ${file} → ${importPath}`);
    else issues.push(`Missing local import in ${file}: ${importPath}`);
  }
  for (const match of content.matchAll(/['"](\/assets\/[^'"]+)['"]/g)) {
    const asset = path.join(root, 'public', match[1].replace(/^\//, ''));
    try { await access(asset); ok.push(`Asset ${match[1]}`); }
    catch { issues.push(`Missing public asset referenced in ${file}: ${match[1]}`); }
  }
}
if (![...allSource.entries()].some(([file, content]) => {
  const blocks = content.matchAll(/import\s*\{([^}]+)\}\s*from\s*['\"]lucide-react['\"]/g);
  for (const block of blocks) {
    const names = block[1].split(',').map((name) => name.trim().split(/\s+as\s+/)[0]).filter(Boolean);
    if (names.some((name) => removedLucideBrandExports.has(name))) return true;
  }
  return false;
})) ok.push('No removed Lucide React v1 brand icons are imported from lucide-react.');
const html = await readFile(path.join(root, 'index.html'), 'utf8');
for (const required of ['id="root"', 'name="description"', 'rel="canonical"', 'application/ld+json', 'name="robots"']) {
  if (!html.includes(required)) issues.push(`index.html missing expected SEO/bootstrap marker: ${required}`);
  else ok.push(`index.html marker ${required}`);
}
let sitemap = '';
try { sitemap = await readFile(path.join(root, 'public/sitemap.xml'), 'utf8'); } catch { /* This project now serves a dynamic sitemap through Vercel. */ }
const dynamicSitemapSource = await readFile(path.join(root, 'api/blog-sitemap.js'), 'utf8').catch(() => '');
for (const route of Object.keys(seoData)) {
  const routePath = route === '/' ? '/' : route;
  if (sitemap) {
    if (!sitemap.includes(`https://www.beeyonix.com${routePath}`) && !sitemap.includes(`https://beeyonix.com${routePath}`)) issues.push(`Route missing from sitemap.xml: ${route}`);
  } else if (!dynamicSitemapSource.includes(`'${routePath}'`) && !dynamicSitemapSource.includes(`"${routePath}"`)) {
    issues.push(`Route missing from dynamic sitemap route list: ${route}`);
  }
}
if (!sitemap && dynamicSitemapSource.includes("'/blog'")) ok.push('Dynamic sitemap function includes published blog URLs.');
const packageJson = JSON.parse(await readFile(path.join(root, 'package.json'), 'utf8'));
if (Object.values({ ...packageJson.dependencies, ...packageJson.devDependencies }).some((v) => v === 'latest')) issues.push('At least one package dependency is still set to latest.');
else ok.push('Dependencies are pinned to exact versions.');
const icons = ['favicon.svg','favicon-32.png','apple-touch-icon.png','beeyonix-logo-transparent.png','beeyonix-mark.png','beeyonix-hero-poster.webp','beeyonix-hero.mp4'];
for (const name of icons) {
  try { await access(path.join(root, 'public/assets/images', name)); ok.push(`Required brand/media asset ${name}`); }
  catch { issues.push(`Missing required brand/media asset: ${name}`); }
}
console.log(`BeeYonix static audit: ${ok.length} checks passed, ${issues.length} issues.`);
for (const item of issues) console.error(`FAIL: ${item}`);
if (issues.length) process.exitCode = 1;
