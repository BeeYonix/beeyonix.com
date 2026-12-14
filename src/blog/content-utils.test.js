import { describe, expect, it } from 'vitest';
import { estimateReadingMinutes, markdownToHtml, slugify } from './content-utils.js';

describe('blog content utilities', () => {
  it('creates stable URL-safe slugs', () => {
    expect(slugify('  Building Better Apps: A Practical Guide! ')).toBe('building-better-apps-a-practical-guide');
  });

  it('converts supported markdown into editor HTML', () => {
    const html = markdownToHtml('# A title\n\nA **useful** guide.\n\n- One\n- Two');
    expect(html).toContain('<h2>A title</h2>');
    expect(html).toContain('<strong>useful</strong>');
    expect(html).toContain('<ul>');
    expect(html).toContain('<li>Two</li>');
  });

  it('estimates at least one reading minute', () => {
    expect(estimateReadingMinutes('<p>Short article</p>')).toBe(1);
    expect(estimateReadingMinutes(`<p>${'word '.repeat(420)}</p>`)).toBe(2);
  });
});
