import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, CalendarDays, Clock3, FileText } from 'lucide-react';
import { isSupabaseConfigured, selectRows } from '../lib/supabase.js';
import { formatBlogDate, sanitizeEditorHtml, slugify } from './content-utils.js';
import './blog.css';

const LISTING_FIELDS = 'id,title,slug,excerpt,category,published_at,meta_description,cover_image_url,cover_image_alt';
const ARTICLE_FIELDS = 'id,title,slug,excerpt,content_html,category,author,published_at,updated_at,seo_title,meta_description,canonical_url,cover_image_url,cover_image_alt,faqs,reading_minutes,primary_keyword,secondary_keywords,schema_mode,custom_schema';

function prepareArticleContent(html = '', articleTitle = '') {
  const clean = sanitizeEditorHtml(html);
  if (typeof window === 'undefined' || !window.DOMParser) return { html: clean, headings: [] };
  const doc = new DOMParser().parseFromString(`<div>${clean}</div>`, 'text/html');
  const root = doc.body.firstElementChild;
  let toc = null;
  const guideLabel = Array.from(root?.children || []).find(node => node.tagName === 'P' && /^in this guide$/i.test(node.textContent.trim()));
  const guideList = guideLabel?.nextElementSibling;
  if (guideLabel && guideList?.tagName === 'OL') {
    const items = Array.from(guideList.querySelectorAll('a[href^="#"]')).map(link => ({ id: decodeURIComponent(link.getAttribute('href').slice(1)), label: link.textContent.trim() })).filter(item => item.id && item.label);
    if (items.length) {
      toc = { label: guideLabel.textContent.trim(), items };
      guideLabel.remove();
      guideList.remove();
    }
  }
  const firstHeading = root?.querySelector('h2');
  if (articleTitle && firstHeading?.textContent.trim() === articleTitle.trim()) firstHeading.remove();
  const bodyByline = Array.from(root?.querySelectorAll('p') || []).find(node => /^By the BeeYonix Team\s*[·•]/i.test(node.textContent.trim()));
  bodyByline?.remove();
  const headings = [];
  const used = new Set();
  root?.querySelectorAll('h2,h3').forEach((heading) => {
    const label = heading.textContent.trim();
    const base = slugify(label) || 'section';
    let id = base;
    let suffix = 2;
    while (used.has(id)) id = `${base}-${suffix++}`;
    used.add(id);
    heading.id = id;
    headings.push({ id, label, level: Number(heading.tagName.slice(1)) });
  });
  return { html: root?.innerHTML || clean, headings, toc };
}

function takeServerPayload(id) {
  if (typeof document === 'undefined') return null;
  const node = document.getElementById(id);
  if (!node) return null;
  try { return JSON.parse(node.textContent || 'null'); }
  catch { return null; }
  finally { node.remove(); }
}

function setMeta(post, path) {
  const title = post.seo_title || post.title;
  const description = post.meta_description || post.excerpt || `Read ${post.title} from BeeYonix.`;
  const canonical = post.canonical_url || `https://www.beeyonix.com${path}`;
  document.title = `${title} | BeeYonix`;
  const set = (selector, attr, value) => document.querySelector(selector)?.setAttribute(attr, value);
  set('meta[name="description"]', 'content', description);
  set('link[rel="canonical"]', 'href', canonical);
  set('meta[property="og:title"]', 'content', title);
  set('meta[property="og:description"]', 'content', description);
  set('meta[property="og:url"]', 'content', canonical);
  set('meta[property="og:type"]', 'content', 'article');
  set('meta[property="og:image"]', 'content', post.cover_image_url || 'https://www.beeyonix.com/assets/images/beeyonix-og.jpg');
  set('meta[property="og:image:alt"]', 'content', post.cover_image_alt || post.title);
  const keywords = [post.primary_keyword, ...(Array.isArray(post.secondary_keywords) ? post.secondary_keywords : [])].filter(Boolean).join(', ');
  if (keywords) {
    let keywordMeta = document.querySelector('meta[name="keywords"]');
    if (!keywordMeta) { keywordMeta = document.createElement('meta'); keywordMeta.setAttribute('name', 'keywords'); document.head.appendChild(keywordMeta); }
    keywordMeta.setAttribute('content', keywords);
  }
  set('meta[name="twitter:title"]', 'content', title);
  set('meta[name="twitter:description"]', 'content', description);
  set('meta[name="twitter:image"]', 'content', post.cover_image_url || 'https://www.beeyonix.com/assets/images/beeyonix-og.jpg');
  set('meta[name="twitter:card"]', 'content', 'summary_large_image');
  set('meta[property="article:published_time"]', 'content', post.published_at || '');
  set('meta[property="article:modified_time"]', 'content', post.updated_at || post.published_at || '');
  set('meta[name="robots"]', 'content', 'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1');
}

function BlogCard({ post }) {
  return <article className="by-blog-card">
    <Link to={`/blog/${post.slug}`} className="by-blog-card-image" aria-label={`Read ${post.title}`}>
      {post.cover_image_url ? <img src={post.cover_image_url} alt={post.cover_image_alt || post.title} loading="lazy"/> : <div className="by-blog-image-fallback"><FileText size={34}/></div>}
    </Link>
    <div className="by-blog-card-body">
      <div className="by-blog-meta"><span>{post.category || 'Insights'}</span><i>·</i><span>{formatBlogDate(post.published_at)}</span></div>
      <h2><Link to={`/blog/${post.slug}`}>{post.title}</Link></h2>
      <p>{post.excerpt || post.meta_description || 'Explore practical ideas, guidance and insights from the BeeYonix team.'}</p>
      <Link className="by-blog-read" to={`/blog/${post.slug}`}>Read article <ArrowUpRight size={16}/></Link>
    </div>
  </article>;
}

export function BlogListingPage() {
  const [serverPosts] = useState(() => { const payload = takeServerPayload('beeyonix-blog-list-data'); return Array.isArray(payload) ? payload : null; });
  const [posts, setPosts] = useState(serverPosts || []);
  const [loading, setLoading] = useState(!serverPosts);
  const [error, setError] = useState('');
  useEffect(() => {
    if (serverPosts) return;
    document.title = 'BeeYonix Blog | Software, Websites & Digital Growth';
    document.querySelector('meta[name="description"]')?.setAttribute('content', 'Insights from BeeYonix on custom software, website development, digital products, WordPress, Shopify and business technology.');
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', 'https://www.beeyonix.com/blog');
    let active = true;
    (async () => {
      try {
        if (!isSupabaseConfigured()) throw new Error('The blog is not connected yet. Please configure the Supabase public environment variables.');
        const data = await selectRows('blog_posts', {
          select: LISTING_FIELDS,
          status: 'eq.published',
          published_at: `lte.${new Date().toISOString()}`,
          order: 'published_at.desc',
        }, { token: null });
        if (active) setPosts(data || []);
      } catch (err) {
        if (active) setError(err.message || 'Could not load articles.');
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => { active = false; };
  }, [serverPosts]);

  const categories = useMemo(() => ['All', ...new Set(posts.map(post => post.category).filter(Boolean))], [posts]);
  const [category, setCategory] = useState('All');
  const visiblePosts = category === 'All' ? posts : posts.filter(post => post.category === category);

  return <div className="by-blog-page">
    <section className="by-blog-hero"><div className="shell">
      <div className="by-blog-eyebrow"><span/> BEEYONIX JOURNAL</div>
      <h1>Ideas for building<br/><span>what’s next.</span></h1>
      <p>Practical perspectives on software, websites, digital products and the technology helping businesses move forward.</p>
    </div></section>
    <section className="by-blog-content shell">
      <div className="by-blog-section-heading"><div><span className="by-blog-kicker">LATEST THINKING</span><h2>Insights & articles</h2></div><span className="by-blog-count">{posts.length} {posts.length === 1 ? 'article' : 'articles'}</span></div>
      {!loading && categories.length > 1 && <div className="by-blog-categories" aria-label="Filter by category">{categories.map(item => <button key={item} type="button" className={category === item ? 'active' : ''} onClick={() => setCategory(item)}>{item}</button>)}</div>}
      {loading && <div className="by-blog-state"><span className="by-blog-spinner"/>Loading articles…</div>}
      {!loading && error && <div className="by-blog-state by-blog-error">{error}</div>}
      {!loading && !error && visiblePosts.length > 0 && <div className="by-blog-grid">{visiblePosts.map(post => <BlogCard key={post.id} post={post}/>)}</div>}
      {!loading && !error && posts.length === 0 && <div className="by-blog-empty"><FileText size={34}/><h3>New ideas are on the way.</h3><p>BeeYonix articles will appear here once they are published.</p></div>}
      {!loading && !error && posts.length > 0 && visiblePosts.length === 0 && <div className="by-blog-empty"><h3>No articles in this category yet.</h3></div>}
      {!loading && !error && posts.length > 0 && <section className="by-blog-listing-cta"><div><span className="by-blog-kicker">BUILDING A WEBSITE?</span><h2>Plan your next digital project with BeeYonix.</h2><p>Explore our website services or tell us what you are planning.</p></div><Link to="/websites">Explore website services <ArrowRight size={17}/></Link></section>}
    </section>
  </div>;
}

export function BlogPostPage() {
  const { slug } = useParams();
  const [serverPost] = useState(() => { const payload = takeServerPayload('beeyonix-blog-post-data'); return payload?.slug === slug ? payload : null; });
  const [post, setPost] = useState(serverPost);
  const [loading, setLoading] = useState(!serverPost);
  const [error, setError] = useState('');
  const articleContent = useMemo(() => prepareArticleContent(post?.content_html || '', post?.title || ''), [post?.content_html, post?.title]);
  const initialSlug = React.useRef(serverPost?.slug || '');
  useEffect(() => {
    if (initialSlug.current === slug) { initialSlug.current = ''; return; }
    let active = true;
    (async () => {
      setLoading(true); setError(''); setPost(null);
      try {
        if (!isSupabaseConfigured()) throw new Error('The blog is not connected yet.');
        const rows = await selectRows('blog_posts', {
          select: ARTICLE_FIELDS,
          slug: `eq.${slug}`,
          status: 'eq.published',
          published_at: `lte.${new Date().toISOString()}`,
          limit: '1',
        }, { token: null });
        if (!rows?.length) throw new Error('We couldn’t find this article. It may have moved or is no longer published.');
        if (active) setPost(rows[0]);
      } catch (err) {
        if (active) setError(err.message || 'Could not load this article.');
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => { active = false; };
  }, [slug]);

  useEffect(() => {
    if (!post) return;
    const path = `/blog/${post.slug}`;
    setMeta(post, path);
    const nodeId = 'beeyonix-blog-article-schema';
    document.getElementById('beeyonix-blog-server-schema')?.remove();
    document.getElementById(nodeId)?.remove();
    const article = {
      '@type': 'Article',
      '@id': `https://www.beeyonix.com${path}#article`,
      headline: post.title,
      description: post.meta_description || post.excerpt || post.title,
      author: { '@type': 'Organization', name: post.author || 'BeeYonix Team', url: 'https://www.beeyonix.com' },
      publisher: { '@type': 'Organization', name: 'BeeYonix', url: 'https://www.beeyonix.com', logo: { '@type': 'ImageObject', url: 'https://www.beeyonix.com/assets/images/beeyonix-logo-transparent.webp' } },
      datePublished: post.published_at,
      dateModified: post.updated_at || post.published_at,
      mainEntityOfPage: post.canonical_url || `https://www.beeyonix.com${path}`,
      image: post.cover_image_url || 'https://www.beeyonix.com/assets/images/beeyonix-og.jpg',
      articleSection: post.category || 'Insights',
      keywords: [post.primary_keyword, ...(Array.isArray(post.secondary_keywords) ? post.secondary_keywords : [])].filter(Boolean),
      inLanguage: 'en-IN',
    };
    const graph = post.schema_mode === 'custom' && post.custom_schema ? post.custom_schema : {
      '@context': 'https://schema.org',
      '@graph': [article,
        ...(Array.isArray(post.faqs) && post.faqs.length ? [{ '@type': 'FAQPage', mainEntity: post.faqs.filter(faq => faq.question && faq.answer).map(faq => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })) }] : []),
        { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.beeyonix.com/' }, { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.beeyonix.com/blog' }, { '@type': 'ListItem', position: 3, name: post.title, item: post.canonical_url || `https://www.beeyonix.com${path}` }] },
      ],
    };
    const script = document.createElement('script'); script.id = nodeId; script.type = 'application/ld+json'; script.textContent = JSON.stringify(graph); document.head.appendChild(script);
    return () => document.getElementById(nodeId)?.remove();
  }, [post]);

  if (loading) return <div className="by-blog-state by-blog-post-loading"><span className="by-blog-spinner"/>Loading article…</div>;
  if (error || !post) return <section className="by-blog-not-found shell"><FileText size={38}/><span className="by-blog-kicker">ARTICLE UNAVAILABLE</span><h1>This article isn’t available.</h1><p>{error}</p><Link className="by-blog-back" to="/blog"><ArrowLeft size={16}/> Back to all articles</Link></section>;

  const hasVisibleFaqHeading = /<h[2-4]\b[^>]*>[^<]*frequently asked questions[^<]*<\/h[2-4]>/i.test(post.content_html || '');
  const visibleFaqs = !hasVisibleFaqHeading && Array.isArray(post.faqs) ? post.faqs.filter(faq => faq?.question && faq?.answer) : [];
  const contents = articleContent.toc?.items?.length ? articleContent.toc.items : articleContent.headings.filter(item => item.level === 2);

  return <article className="by-blog-article">
    <header className="by-blog-article-hero"><div className="shell">
      <Link to="/blog" className="by-blog-back"><ArrowLeft size={16}/> All articles</Link>
      <div className="by-blog-meta"><span>{post.category || 'Insights'}</span><i>·</i><span><CalendarDays size={14}/> {formatBlogDate(post.published_at)}</span><i>·</i><span><Clock3 size={14}/> {post.reading_minutes || 1} min read</span></div>
      <h1>{post.title}</h1>
      {post.excerpt && <p className="by-blog-article-excerpt">{post.excerpt}</p>}
      <p className="by-blog-author">By {post.author || 'BeeYonix Team'}</p>
      <Link className="by-blog-hero-cta" to="/contact">Get a website project estimate <ArrowRight size={16}/></Link>
    </div></header>
    {post.cover_image_url && <div className="shell by-blog-cover"><img src={post.cover_image_url} alt={post.cover_image_alt || post.title}/></div>}
    <div className="shell by-blog-article-layout">
      <div className="by-blog-article-body">{contents.length > 0 && <div className="by-blog-contents-card"><span className="by-blog-kicker">{articleContent.toc?.label || 'IN THIS GUIDE'}</span><nav aria-label="Article contents"><ol>{contents.map(item => <li key={item.id}><a href={`#${item.id}`}>{item.label}</a></li>)}</ol></nav></div>}<div className="by-blog-article-rich" dangerouslySetInnerHTML={{ __html: articleContent.html }}/>{visibleFaqs.length > 0 && <section className="by-blog-faqs"><h2>Frequently Asked Questions</h2>{visibleFaqs.map((faq, index) => <div className="by-blog-faq-item" key={`${index}-${faq.question}`}><h3>{faq.question}</h3><p>{faq.answer}</p></div>)}</section>}<section className="by-blog-inline-cta"><div><span className="by-blog-kicker">PLANNING A WEBSITE?</span><h2>Get a clear scope before you commit.</h2><p>Tell us what you’re building. We’ll help map the right approach, features and next steps for your budget.</p></div><Link to="/contact">Discuss your project <ArrowRight size={17}/></Link></section></div>
      <aside className="by-blog-article-aside"><div><span className="by-blog-kicker">NEED A DIGITAL PARTNER?</span><h3>Let’s turn your idea into something useful.</h3><p>Talk with BeeYonix about a business website, ecommerce store or custom application.</p><Link to="/contact">Request a project estimate <ArrowRight size={16}/></Link><Link className="by-blog-aside-secondary" to="/websites">Explore website services <ArrowRight size={15}/></Link><Link className="by-blog-aside-secondary" to="/custom-apps">Explore custom apps <ArrowRight size={15}/></Link></div></aside>
    </div>
    <section className="by-blog-article-footer"><div className="shell"><Link to="/blog"><ArrowLeft size={16}/> Back to all articles</Link></div></section>
  </article>;
}
