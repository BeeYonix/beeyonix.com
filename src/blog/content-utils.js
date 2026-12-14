export function escapeHtml(value = '') {
  return String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');
}

function safeHref(value = '') {
  const url = String(value).trim();
  if (/^(https?:|mailto:|tel:|\/|#)/i.test(url) && !/^\/\//.test(url)) return url;
  return '';
}

export function sanitizeEditorHtml(input = '') {
  if (typeof window === 'undefined' || !window.DOMParser) return String(input || '');
  const parser = new DOMParser();
  const doc = parser.parseFromString(`<div>${String(input || '')}</div>`, 'text/html');
  const root = doc.body.firstElementChild;
  const allowed = new Set(['P','H1','H2','H3','H4','H5','H6','STRONG','B','EM','I','U','S','UL','OL','LI','BLOCKQUOTE','A','IMG','TABLE','THEAD','TBODY','TR','TH','TD','HR','BR','PRE','CODE','FIGURE','FIGCAPTION']);
  const cleanNode = (node) => {
    [...node.childNodes].forEach((child) => {
      if (child.nodeType === Node.COMMENT_NODE) { child.remove(); return; }
      if (child.nodeType !== Node.ELEMENT_NODE) return;
      if (!allowed.has(child.tagName)) {
        const moved = [...child.childNodes];
        child.replaceWith(...moved);
        cleanNode(node);
        return;
      }
      const originalHref = child.getAttribute('href') || '';
      const originalSrc = child.getAttribute('src') || '';
      const originalAlt = child.getAttribute('alt') || '';
      [...child.attributes].forEach((attr) => child.removeAttribute(attr.name));
      if (child.tagName === 'A') {
        const href = safeHref(originalHref);
        if (href) {
          child.setAttribute('href', href);
          child.setAttribute('rel', 'noopener noreferrer');
          if (/^https?:/i.test(href)) child.setAttribute('target', '_blank');
        }
      }
      if (child.tagName === 'IMG') {
        const src = originalSrc;
        if (!/^https:\/\//i.test(src)) { child.remove(); return; }
        child.setAttribute('src', src);
        child.setAttribute('alt', originalAlt);
        child.setAttribute('loading', 'lazy');
        child.setAttribute('decoding', 'async');
      }
      if (child.tagName === 'TH') child.setAttribute('scope', 'col');
      cleanNode(child);
    });
  };
  cleanNode(root);
  return root.innerHTML;
}

function inlineMarkdown(text) {
  let result = escapeHtml(text);
  result = result.replace(/`([^`]+)`/g, '<code>$1</code>');
  result = result.replace(/!\[([^\]]*)\]\((https?:\/\/[^\s)]+)\)/g, '<img src="$2" alt="$1" loading="lazy" />');
  result = result.replace(/\[([^\]]+)\]\(([^\s)]+)\)/g, (_m, label, href) => {
    const safe = safeHref(href.replaceAll('&amp;', '&'));
    return safe ? `<a href="${escapeHtml(safe)}" target="_blank" rel="noopener noreferrer">${label}</a>` : label;
  });
  result = result.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  result = result.replace(/__([^_]+)__/g, '<strong>$1</strong>');
  result = result.replace(/(^|[^*])\*([^*]+)\*/g, '$1<em>$2</em>');
  result = result.replace(/~~([^~]+)~~/g, '<s>$1</s>');
  return result;
}

function parseTableRow(line) {
  return line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(cell => cell.trim());
}

export function markdownToHtml(markdown = '') {
  const lines = String(markdown).replace(/\r\n?/g, '\n').split('\n');
  const output = [];
  let i = 0;
  let listType = null;
  const closeList = () => { if (listType) { output.push(`</${listType}>`); listType = null; } };
  while (i < lines.length) {
    const line = lines[i];
    if (/^\s*```/.test(line)) {
      closeList();
      const language = line.trim().slice(3).trim();
      i++;
      const code = [];
      while (i < lines.length && !/^\s*```/.test(lines[i])) code.push(lines[i++]);
      if (i < lines.length) i++;
      output.push(`<pre><code${language ? ` data-language="${escapeHtml(language)}"` : ''}>${escapeHtml(code.join('\n'))}</code></pre>`);
      continue;
    }
    if (/^\s*$/.test(line)) { closeList(); i++; continue; }
    if (/^\s*\|/.test(line) && i + 1 < lines.length && /^\s*\|?\s*:?-{3,}/.test(lines[i + 1])) {
      closeList();
      const headers = parseTableRow(line);
      i += 2;
      const rows = [];
      while (i < lines.length && /^\s*\|/.test(lines[i])) rows.push(parseTableRow(lines[i++]));
      output.push(`<table><thead><tr>${headers.map(h => `<th>${inlineMarkdown(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(row => `<tr>${headers.map((_h, index) => `<td>${inlineMarkdown(row[index] || '')}</td>`).join('')}</tr>`).join('')}</tbody></table>`);
      continue;
    }
    const heading = line.match(/^\s{0,3}(#{1,6})\s+(.+)$/);
    if (heading) {
      closeList();
      const sourceLevel = heading[1].length;
      const level = Math.min(6, sourceLevel === 1 ? 2 : sourceLevel);
      output.push(`<h${level}>${inlineMarkdown(heading[2])}</h${level}>`);
      i++; continue;
    }
    if (/^\s*(---+|\*\*\*+|___+)\s*$/.test(line)) { closeList(); output.push('<hr>'); i++; continue; }
    const quote = line.match(/^\s*>\s?(.*)$/);
    if (quote) { closeList(); output.push(`<blockquote><p>${inlineMarkdown(quote[1])}</p></blockquote>`); i++; continue; }
    const unordered = line.match(/^\s*[-*+]\s+(.+)$/);
    const ordered = line.match(/^\s*\d+[.)]\s+(.+)$/);
    if (unordered || ordered) {
      const nextType = unordered ? 'ul' : 'ol';
      if (listType !== nextType) { closeList(); listType = nextType; output.push(`<${listType}>`); }
      const itemText = (unordered || ordered)[1].replace(/^\[[ xX]\]\s*/, '');
      output.push(`<li>${inlineMarkdown(itemText)}</li>`);
      i++; continue;
    }
    closeList();
    const paragraph = [line.trim()];
    i++;
    while (i < lines.length && lines[i].trim() && !/^\s*(#{1,6}\s|```|\||[-*+]\s|\d+[.)]\s|>|---+$)/.test(lines[i])) paragraph.push(lines[i++].trim());
    output.push(`<p>${inlineMarkdown(paragraph.join(' '))}</p>`);
  }
  closeList();
  return output.join('\n');
}

export function slugify(value = '') {
  return String(value).normalize('NFKD').toLowerCase().replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 120);
}

function parseFrontMatter(source) {
  const match = source.match(/^---\s*\n([\s\S]*?)\n---\s*\n?/);
  if (!match) return { meta: {}, body: source };
  const meta = {};
  for (const line of match[1].split('\n')) {
    const index = line.indexOf(':');
    if (index < 0) continue;
    const key = line.slice(0, index).trim();
    let value = line.slice(index + 1).trim();
    if (!key) continue;
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) value = value.slice(1, -1);
    if (value.startsWith('[') && value.endsWith(']')) {
      value = value.slice(1, -1).split(',').map(item => item.trim().replace(/^['"]|['"]$/g, '')).filter(Boolean);
    }
    meta[key] = value;
  }
  return { meta, body: source.slice(match[0].length) };
}

function extractFaqs(body) {
  const marker = /^##\s+Frequently Asked Questions\s*$/im;
  const match = marker.exec(body);
  if (!match) return [];
  const section = body.slice(match.index + match[0].length).split(/^##\s+/m)[0];
  const chunks = section.split(/^###\s+/m).slice(1);
  return chunks.map((chunk) => {
    const [questionLine, ...rest] = chunk.split('\n');
    return { question: questionLine.trim(), answer: rest.join('\n').trim().replace(/\n+/g, ' ') };
  }).filter(item => item.question && item.answer);
}

export function importMarkdown(markdown) {
  const { meta, body: rawBody } = parseFrontMatter(markdown);
  const notesStart = rawBody.search(/^##\s+SEO\s*&\s*Publishing Notes/m);
  const body = notesStart >= 0 ? rawBody.slice(0, notesStart).trim() : rawBody.trim();
  const schemaMatch = rawBody.match(/Schema\s*\(JSON-LD\)[\s\S]*?```json\s*([\s\S]*?)```/i);
  let customSchema = null;
  if (schemaMatch) {
    try { customSchema = JSON.parse(schemaMatch[1]); } catch { customSchema = null; }
  }
  const titleFromBody = body.match(/^#\s+(.+)$/m)?.[1]?.trim() || '';
  const titleTag = rawBody.match(/\*\*Title tag(?:\s*\([^)]*\))?:\*\*\s*(.+)/i)?.[1]?.trim() || '';
  const notesMetaDescription = rawBody.match(/\*\*Meta description(?:\s*\([^)]*\))?:\*\*\s*(.+)/i)?.[1]?.trim() || '';
  const canonicalFromNotes = rawBody.match(/\*\*URL:\*\*\s*`?(https?:\/\/[^`\s]+)`?/i)?.[1]?.trim() || '';
  const quickAnswer = body.match(/^>\s*\*\*Quick answer:\*\*\s*(.+)$/im)?.[1]?.trim() || '';
  const cleanExcerpt = quickAnswer.replace(/\*\*/g, '').replace(/\s+/g, ' ').trim();
  const rawSlug = String(meta.slug || '').replace(/^\/?blog\//, '').replace(/^\//, '');
  return {
    title: String(meta.title || titleFromBody || '').trim(),
    slug: slugify(rawSlug || titleFromBody || meta.title || ''),
    excerpt: cleanExcerpt.length > 220 ? `${cleanExcerpt.slice(0, 217).replace(/\s+\S*$/, '')}…` : cleanExcerpt,
    category: String(meta.category || 'General'),
    author: String(meta.author || 'BeeYonix Team'),
    published_at: meta.published ? `${meta.published}T09:00` : '',
    seo_title: String(titleTag || meta.title || titleFromBody || '').trim(),
    meta_description: String(meta.meta_description || notesMetaDescription || '').replace(/^`|`$/g, ''),
    canonical_url: canonicalFromNotes,
    primary_keyword: String(meta.primary_keyword || ''),
    secondary_keywords: Array.isArray(meta.secondary_keywords) ? meta.secondary_keywords.join(', ') : String(meta.secondary_keywords || ''),
    content_html: sanitizeEditorHtml(markdownToHtml(body)),
    faqs: extractFaqs(body),
    custom_schema: customSchema,
    schema_mode: 'auto',
  };
}

export function estimateReadingMinutes(html = '') {
  const text = String(html).replace(/<[^>]*>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ');
  return Math.max(1, Math.ceil(text.trim().split(/\s+/).filter(Boolean).length / 210));
}

export function formatBlogDate(value) {
  if (!value) return 'Unscheduled';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'Unscheduled';
  return new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }).format(date);
}
