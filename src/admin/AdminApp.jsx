import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, Navigate, NavLink, Route, Routes, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft, ArrowRight, ArrowUpRight, Bell, BookOpen, Check, ChevronDown, CircleHelp, Clock3, CloudUpload,
  FileText, Filter, Inbox, ImagePlus, Link2, LoaderCircle, LogOut, Menu, MoreHorizontal,
  NotebookPen, Plus, Save, Search, Settings2, ShieldCheck, Trash2, Upload, X, Eye,
} from 'lucide-react';
import {
  deleteRows, getCurrentUser, getSession, insertRow, isSupabaseConfigured, selectRows,
  signInWithPassword, signOut, updateRows, uploadBlogImage,
} from '../lib/supabase.js';
import { estimateReadingMinutes, formatBlogDate, importMarkdown, sanitizeEditorHtml, slugify } from '../blog/content-utils.js';
import './admin.css';

function Notice({ type = 'error', children }) {
  if (!children) return null;
  return <div className={`by-admin-notice ${type}`} role={type === 'error' ? 'alert' : 'status'}>{type === 'success' ? <Check size={16}/> : <CircleHelp size={16}/>}<span>{children}</span></div>;
}

export function AdminLoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const user = await getCurrentUser();
        if (!active || !user) return;
        const rows = await selectRows('admin_users', { select: 'user_id,is_active', user_id: `eq.${user.id}`, limit: '1' });
        if (active && rows?.[0]?.is_active) navigate('/admin', { replace: true });
      } catch { /* A logged-out visitor is expected on this route. */ }
    })();
    return () => { active = false; };
  }, [navigate]);

  async function submit(event) {
    event.preventDefault();
    setBusy(true); setError('');
    try {
      if (!isSupabaseConfigured()) throw new Error('Supabase environment variables are missing. Configure the VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY values.');
      const session = await signInWithPassword(email, password);
      const rows = await selectRows('admin_users', { select: 'user_id,email,full_name,is_active', user_id: `eq.${session.user.id}`, limit: '1' });
      if (!rows?.[0]?.is_active) {
        await signOut();
        throw new Error('This account is not authorised for BeeYonix Admin. Ask the project owner to add this email to the admin allow-list in Supabase.');
      }
      navigate('/admin', { replace: true });
    } catch (err) {
      setError(err.message || 'Unable to sign in. Check your credentials and try again.');
    } finally { setBusy(false); }
  }

  return <main className="by-admin-login-page">
    <div className="by-admin-login-card">
      <Link to="/" className="by-admin-brand"><span className="by-admin-brand-mark">B<span>Y</span></span><span>BeeYonix <small>ADMIN</small></span></Link>
      <div className="by-admin-login-icon"><ShieldCheck size={25}/></div>
      <span className="by-admin-eyebrow">SECURE WORKSPACE</span>
      <h1>Welcome back.</h1>
      <p className="by-admin-login-subtitle">Sign in to manage website enquiries and publish BeeYonix articles.</p>
      <Notice>{error}</Notice>
      {!isSupabaseConfigured() && <Notice>Supabase has not been configured in this deployment yet.</Notice>}
      <form onSubmit={submit} className="by-admin-login-form">
        <label>Email address<input type="email" autoComplete="username" value={email} onChange={e => setEmail(e.target.value)} placeholder="admin@beeyonix.com" required/></label>
        <label>Password<div className="by-admin-password-field"><input type={showPassword ? 'text' : 'password'} autoComplete="current-password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter your password" required/><button type="button" onClick={() => setShowPassword(v => !v)}>{showPassword ? 'Hide' : 'Show'}</button></div></label>
        <button className="by-admin-primary-btn" type="submit" disabled={busy || !isSupabaseConfigured()}>{busy ? <><LoaderCircle className="spin" size={17}/> Checking access…</> : <>Sign in securely <ArrowRight size={17}/></>}</button>
      </form>
      <div className="by-admin-login-security"><ShieldCheck size={15}/> Access is limited to approved BeeYonix admin accounts.</div>
      <Link to="/" className="by-admin-back-site"><ArrowLeft size={14}/> Back to website</Link>
    </div>
  </main>;
}

function AdminSidebar({ onSignOut }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const nav = <>
    <div className="by-admin-side-label">WORKSPACE</div>
    <NavLink to="/admin/enquiries" className={({ isActive }) => `by-admin-nav-link ${isActive ? 'active' : ''}`} onClick={() => setMobileOpen(false)}><Inbox size={18}/><span>Enquiries</span></NavLink>
    <NavLink to="/admin/blog" className={({ isActive }) => `by-admin-nav-link ${isActive || window.location.pathname.includes('/admin/blog/') ? 'active' : ''}`} onClick={() => setMobileOpen(false)}><BookOpen size={18}/><span>Blog</span></NavLink>
  </>;
  return <>
    <aside className="by-admin-sidebar">
      <Link to="/" className="by-admin-brand"><span className="by-admin-brand-mark">B<span>Y</span></span><span>BeeYonix <small>ADMIN</small></span></Link>
      <div className="by-admin-side-nav">{nav}</div>
      <div className="by-admin-side-bottom"><div className="by-admin-side-secure"><ShieldCheck size={16}/><span>Protected workspace</span></div><button type="button" className="by-admin-signout" onClick={onSignOut}><LogOut size={17}/> Sign out</button><Link to="/" className="by-admin-site-link">Visit website <ArrowRight size={14}/></Link></div>
    </aside>
    <div className={`by-admin-mobile-bar ${mobileOpen ? 'open' : ''}`}><button type="button" onClick={() => setMobileOpen(v => !v)} aria-label="Toggle admin menu"><Menu size={20}/></button><span>BeeYonix Admin</span><button type="button" onClick={onSignOut} aria-label="Sign out"><LogOut size={18}/></button></div>
    {mobileOpen && <div className="by-admin-mobile-nav">{nav}<button type="button" onClick={onSignOut}><LogOut size={17}/> Sign out</button></div>}
  </>;
}

export function AdminApp() {
  const navigate = useNavigate();
  const [checking, setChecking] = useState(true);
  const [admin, setAdmin] = useState(null);
  const [authError, setAuthError] = useState('');

  const checkAccess = useCallback(async () => {
    setChecking(true); setAuthError('');
    try {
      const session = await getSession();
      if (!session) { setAdmin(null); navigate('/admin/login', { replace: true }); return; }
      const user = await getCurrentUser();
      if (!user) { setAdmin(null); navigate('/admin/login', { replace: true }); return; }
      const rows = await selectRows('admin_users', { select: 'user_id,email,full_name,is_active', user_id: `eq.${user.id}`, limit: '1' });
      if (!rows?.[0]?.is_active) {
        await signOut(); setAdmin(null); setAuthError('This account is not authorised for BeeYonix Admin.'); navigate('/admin/login', { replace: true }); return;
      }
      setAdmin({ ...rows[0], email: rows[0].email || user.email });
    } catch (err) {
      setAuthError(err.message || 'Could not verify admin access.');
      setAdmin(null);
    } finally { setChecking(false); }
  }, [navigate]);

  useEffect(() => { checkAccess(); }, [checkAccess]);

  async function handleSignOut() {
    await signOut(); setAdmin(null); navigate('/admin/login', { replace: true });
  }

  if (checking) return <div className="by-admin-loading"><span className="by-admin-spinner"/> Verifying admin access…</div>;
  if (!admin) return <div className="by-admin-loading"><ShieldCheck size={22}/><div><strong>Admin access required</strong><p>{authError || 'Please sign in with an approved account.'}</p><Link to="/admin/login">Go to login</Link></div></div>;

  return <div className="by-admin-app"><AdminSidebar onSignOut={handleSignOut}/><main className="by-admin-main"><header className="by-admin-topbar"><div><span className="by-admin-topbar-kicker">BEEYONIX CONTENT & ENQUIRY MANAGEMENT</span><strong>{admin.full_name || 'Administrator'}</strong></div><div className="by-admin-user"><span className="by-admin-user-avatar">{(admin.full_name || admin.email || 'B').slice(0, 1).toUpperCase()}</span><span>{admin.email}</span></div></header><div className="by-admin-workspace"><Routes>
    <Route path="/admin" element={<Navigate to="/admin/enquiries" replace/>}/>
    <Route path="/admin/enquiries" element={<EnquiriesModule/>}/>
    <Route path="/admin/blog" element={<BlogModule/>}/>
    <Route path="/admin/blog/new" element={<BlogEditor/>}/>
    <Route path="/admin/blog/:id" element={<BlogEditor/>}/>
    <Route path="*" element={<Navigate to="/admin/enquiries" replace/>}/>
  </Routes></div></main></div>;
}

function EnquiriesModule() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [status, setStatus] = useState('all');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState('');

  const load = useCallback(async () => {
    setLoading(true); setError('');
    try {
      const data = await selectRows('enquiries', { select: '*', order: 'created_at.desc', limit: '300' });
      setRows(data || []);
    } catch (err) { setError(err.message || 'Could not load enquiries.'); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { load(); }, [load]);

  const counts = useMemo(() => ({ all: rows.length, new: rows.filter(x => x.status === 'new').length, contacted: rows.filter(x => x.status === 'contacted').length, qualified: rows.filter(x => x.status === 'qualified').length, closed: rows.filter(x => x.status === 'closed').length }), [rows]);
  const filtered = useMemo(() => rows.filter(item => (status === 'all' || item.status === status) && `${item.name} ${item.email} ${item.phone} ${item.service} ${item.message}`.toLowerCase().includes(search.toLowerCase())), [rows, status, search]);

  async function updateStatus(id, nextStatus) {
    try {
      await updateRows('enquiries', { id: `eq.${id}` }, { status: nextStatus });
      setRows(current => current.map(row => row.id === id ? { ...row, status: nextStatus } : row));
      setSelected(current => current?.id === id ? { ...current, status: nextStatus } : current);
    } catch (err) { setError(err.message || 'Could not update enquiry status.'); }
  }

  async function saveNotes() {
    if (!selected) return;
    setSaving(true); setNotice('');
    try {
      await updateRows('enquiries', { id: `eq.${selected.id}` }, { admin_notes: selected.admin_notes || '' });
      setRows(current => current.map(row => row.id === selected.id ? { ...row, admin_notes: selected.admin_notes || '' } : row));
      setNotice('Internal notes saved.');
    } catch (err) { setNotice(err.message || 'Could not save notes.'); }
    finally { setSaving(false); }
  }

  async function removeEnquiry(row) {
    if (!window.confirm(`Delete the enquiry from ${row.name}? This cannot be undone.`)) return;
    try {
      await deleteRows('enquiries', { id: `eq.${row.id}` });
      setRows(current => current.filter(item => item.id !== row.id));
      setSelected(null);
    } catch (err) { setError(err.message || 'Could not delete enquiry.'); }
  }

  return <section className="by-admin-module">
    <div className="by-admin-page-heading"><div><span className="by-admin-eyebrow">INCOMING LEADS</span><h1>Enquiries</h1><p>Review project requests submitted through the BeeYonix website.</p></div><button className="by-admin-outline-btn" type="button" onClick={load}><Clock3 size={16}/> Refresh</button></div>
    <div className="by-admin-stat-grid">{[['All enquiries', counts.all, 'all'], ['New', counts.new, 'new'], ['Contacted', counts.contacted, 'contacted'], ['Qualified', counts.qualified, 'qualified']].map(([label, value, key]) => <button key={key} type="button" className={`by-admin-stat ${status === key ? 'selected' : ''}`} onClick={() => setStatus(key)}><span>{label}</span><strong>{value}</strong><small>{key === 'all' ? 'Total received' : 'Current status'}</small></button>)}</div>
    <div className="by-admin-panel"><div className="by-admin-panel-head"><div><h2>All enquiries</h2><p>Newest submissions appear first.</p></div><div className="by-admin-list-tools"><label className="by-admin-search"><Search size={16}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search name, email or service"/></label><label className="by-admin-filter"><Filter size={15}/><select value={status} onChange={e => setStatus(e.target.value)}><option value="all">All statuses</option><option value="new">New</option><option value="contacted">Contacted</option><option value="qualified">Qualified</option><option value="closed">Closed</option></select></label></div></div>
      <Notice>{error}</Notice>
      {loading ? <div className="by-admin-empty"><span className="by-admin-spinner"/> Loading enquiries…</div> : filtered.length === 0 ? <div className="by-admin-empty"><Inbox size={30}/><strong>No enquiries found</strong><span>New website submissions will appear here after Supabase storage is configured.</span></div> : <div className="by-admin-table-wrap"><table className="by-admin-table"><thead><tr><th>CONTACT</th><th>SERVICE</th><th>RECEIVED</th><th>STATUS</th><th></th></tr></thead><tbody>{filtered.map(row => <tr key={row.id} onClick={() => setSelected(row)}><td><strong>{row.name}</strong><small>{row.email} · {row.phone}</small></td><td>{row.service}</td><td>{formatBlogDate(row.created_at)}</td><td><span className={`by-admin-status ${row.status}`}>{row.status}</span></td><td><button className="by-admin-icon-btn" type="button" onClick={e => { e.stopPropagation(); setSelected(row); }} aria-label="View enquiry"><MoreHorizontal size={18}/></button></td></tr>)}</tbody></table></div>}
    </div>
    {selected && <div className="by-admin-modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) setSelected(null); }}><section className="by-admin-detail-modal"><div className="by-admin-modal-head"><div><span className="by-admin-eyebrow">ENQUIRY DETAILS</span><h2>{selected.name}</h2></div><button type="button" className="by-admin-icon-btn" onClick={() => setSelected(null)} aria-label="Close"><X size={19}/></button></div><div className="by-admin-detail-grid"><div><small>Email</small><a href={`mailto:${selected.email}`}>{selected.email}</a></div><div><small>Phone</small><a href={`tel:${selected.phone}`}>{selected.phone}</a></div><div><small>Service</small><strong>{selected.service}</strong></div><div><small>Received</small><strong>{new Date(selected.created_at).toLocaleString('en-IN')}</strong></div><div><small>Source page</small><strong>{selected.source_path || 'Contact'}</strong></div><div><small>Consent</small><strong>{selected.consent ? 'Accepted' : 'Not recorded'}</strong></div></div><div className="by-admin-message-block"><small>REQUIREMENT</small><p>{selected.message}</p></div><label className="by-admin-field-label">Update status<select value={selected.status} onChange={e => updateStatus(selected.id, e.target.value)}><option value="new">New</option><option value="contacted">Contacted</option><option value="qualified">Qualified</option><option value="closed">Closed</option></select></label><label className="by-admin-field-label">Internal notes<textarea rows="4" value={selected.admin_notes || ''} onChange={e => setSelected(current => ({ ...current, admin_notes: e.target.value }))} placeholder="Add follow-up notes for your team…"/></label><Notice type="success">{notice}</Notice><div className="by-admin-modal-actions"><button className="by-admin-danger-btn" type="button" onClick={() => removeEnquiry(selected)}><Trash2 size={16}/> Delete</button><button className="by-admin-primary-btn" type="button" onClick={saveNotes} disabled={saving}>{saving ? 'Saving…' : 'Save notes'} <Save size={16}/></button></div></section></div>}
  </section>;
}

function BlogModule() {
  const navigate = useNavigate();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [status, setStatus] = useState('all');
  const [search, setSearch] = useState('');
  const load = useCallback(async () => {
    setLoading(true); setError('');
    try { const data = await selectRows('blog_posts', { select: 'id,title,slug,category,status,published_at,updated_at,author,meta_description', order: 'updated_at.desc', limit: '300' }); setPosts(data || []); }
    catch (err) { setError(err.message || 'Could not load blog posts.'); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { load(); }, [load]);
  const counts = useMemo(() => ({ all: posts.length, published: posts.filter(x => x.status === 'published').length, draft: posts.filter(x => x.status === 'draft').length, archived: posts.filter(x => x.status === 'archived').length }), [posts]);
  const visible = useMemo(() => posts.filter(post => (status === 'all' || post.status === status) && `${post.title} ${post.slug} ${post.category}`.toLowerCase().includes(search.toLowerCase())), [posts, status, search]);
  async function remove(post) {
    if (!window.confirm(`Delete “${post.title}”? This cannot be undone.`)) return;
    try { await deleteRows('blog_posts', { id: `eq.${post.id}` }); setPosts(current => current.filter(item => item.id !== post.id)); }
    catch (err) { setError(err.message || 'Could not delete this article.'); }
  }
  return <section className="by-admin-module">
    <div className="by-admin-page-heading"><div><span className="by-admin-eyebrow">PUBLISHING WORKSPACE</span><h1>Blog</h1><p>Create search-ready articles and manage everything published on beeyonix.com/blog.</p></div><button className="by-admin-primary-btn" type="button" onClick={() => navigate('/admin/blog/new')}><Plus size={18}/> New article</button></div>
    <div className="by-admin-stat-grid by-admin-blog-stats">{[['All articles', counts.all, 'all'], ['Published', counts.published, 'published'], ['Drafts', counts.draft, 'draft'], ['Archived', counts.archived, 'archived']].map(([label, value, key]) => <button key={key} type="button" className={`by-admin-stat ${status === key ? 'selected' : ''}`} onClick={() => setStatus(key)}><span>{label}</span><strong>{value}</strong><small>{key === 'all' ? 'Content library' : 'Publication status'}</small></button>)}</div>
    <div className="by-admin-panel"><div className="by-admin-panel-head"><div><h2>All articles</h2><p>Drafts remain private. Published posts appear on the public blog.</p></div><div className="by-admin-list-tools"><label className="by-admin-search"><Search size={16}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search title or slug"/></label><label className="by-admin-filter"><Filter size={15}/><select value={status} onChange={e => setStatus(e.target.value)}><option value="all">All statuses</option><option value="published">Published</option><option value="draft">Drafts</option><option value="archived">Archived</option></select></label></div></div>
      <Notice>{error}</Notice>
      {loading ? <div className="by-admin-empty"><span className="by-admin-spinner"/> Loading articles…</div> : visible.length === 0 ? <div className="by-admin-empty"><BookOpen size={31}/><strong>No articles found</strong><span>Import a Markdown article or create your first post.</span><button className="by-admin-primary-btn" type="button" onClick={() => navigate('/admin/blog/new')}><Plus size={16}/> Create article</button></div> : <div className="by-admin-table-wrap"><table className="by-admin-table"><thead><tr><th>ARTICLE</th><th>CATEGORY</th><th>UPDATED</th><th>STATUS</th><th>ACTIONS</th></tr></thead><tbody>{visible.map(post => <tr key={post.id}><td><strong>{post.title}</strong><small>/blog/{post.slug}</small></td><td>{post.category || 'General'}</td><td>{formatBlogDate(post.updated_at)}</td><td><span className={`by-admin-status ${post.status}`}>{post.status}</span></td><td><div className="by-admin-row-actions"><button className="by-admin-small-btn" type="button" onClick={() => navigate(`/admin/blog/${post.id}`)}>Edit</button>{post.status === 'published' && <a className="by-admin-icon-btn" href={`/blog/${post.slug}`} target="_blank" rel="noreferrer" aria-label="View public article"><Eye size={17}/></a>}<button className="by-admin-icon-btn danger" type="button" onClick={() => remove(post)} aria-label="Delete article"><Trash2 size={16}/></button></div></td></tr>)}</tbody></table></div>}
    </div>
  </section>;
}

const EMPTY_BLOG = {
  title: '', slug: '', excerpt: '', category: 'Website Development', author: 'BeeYonix Team', status: 'draft',
  published_at: '', seo_title: '', meta_description: '', primary_keyword: '', secondary_keywords: '',
  canonical_url: '', cover_image_url: '', cover_image_alt: '', content_html: '', faqs: [],
  schema_mode: 'auto', custom_schema: null, reading_minutes: 1,
};
function localDateTime(value) {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 16);
}

function EditorToolbar({ editorRef, onUploadImage }) {
  const command = (name, value = null) => {
    editorRef.current?.focus();
    try { document.execCommand(name, false, value); } catch { /* Browser editor command may be unsupported. */ }
  };
  const insertHtml = html => { editorRef.current?.focus(); try { document.execCommand('insertHTML', false, html); } catch { /* Ignore unsupported command. */ } };
  const dispatchEditorInput = () => editorRef.current?.dispatchEvent(new Event('input', { bubbles: true }));
  const addTableRow = () => {
    const selectedNode = window.getSelection()?.anchorNode;
    const element = selectedNode?.nodeType === 1 ? selectedNode : selectedNode?.parentElement;
    const row = element?.closest('tr');
    if (!row) { window.alert('Place your cursor inside a table cell first.'); return; }
    const clone = row.cloneNode(true);
    [...clone.cells].forEach(cell => { cell.innerHTML = 'New cell'; });
    row.after(clone); dispatchEditorInput();
  };
  const addTableColumn = () => {
    const selectedNode = window.getSelection()?.anchorNode;
    const element = selectedNode?.nodeType === 1 ? selectedNode : selectedNode?.parentElement;
    const cell = element?.closest('td,th');
    const table = cell?.closest('table');
    if (!cell || !table) { window.alert('Place your cursor inside a table cell first.'); return; }
    const index = [...cell.parentElement.cells].indexOf(cell) + 1;
    [...table.rows].forEach((row, rowIndex) => {
      const newCell = document.createElement(rowIndex === 0 && row.parentElement.tagName === 'THEAD' ? 'th' : 'td');
      newCell.textContent = 'New cell';
      if (row.cells[index]) row.insertBefore(newCell, row.cells[index]); else row.appendChild(newCell);
    });
    dispatchEditorInput();
  };
  const link = () => { const value = window.prompt('Enter the full URL or internal path for this link:'); if (value) command('createLink', value); };
  const tools = [
    ['Bold', 'B', () => command('bold')], ['Italic', 'I', () => command('italic')], ['Underline', 'U', () => command('underline')],
    ['Heading 2', 'H2', () => command('formatBlock', 'h2')], ['Heading 3', 'H3', () => command('formatBlock', 'h3')],
    ['Bulleted list', '• List', () => command('insertUnorderedList')], ['Numbered list', '1. List', () => command('insertOrderedList')],
    ['Quote', '“ ”', () => command('formatBlock', 'blockquote')], ['Insert link', '↗ Link', link],
    ['Insert table', '▦ Table', () => insertHtml('<table><thead><tr><th>Heading 1</th><th>Heading 2</th></tr></thead><tbody><tr><td>Content</td><td>Content</td></tr></tbody></table><p></p>')],
    ['Add row to current table', '+ Row', addTableRow], ['Add column to current table', '+ Col', addTableColumn],
    ['Horizontal line', '—', () => command('insertHorizontalRule')],
  ];
  return <div className="by-editor-toolbar">{tools.map(([title, label, action]) => <button key={title} type="button" title={title} onMouseDown={e => e.preventDefault()} onClick={action}>{label}</button>)}<button type="button" title="Upload image" onMouseDown={e => e.preventDefault()} onClick={onUploadImage}><ImagePlus size={17}/> Image</button></div>;
}

function BlogEditor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const editorRef = useRef(null);
  const fileRef = useRef(null);
  const inlineImageRef = useRef(null);
  const [form, setForm] = useState(EMPTY_BLOG);
  const [loading, setLoading] = useState(Boolean(id));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [slugTouched, setSlugTouched] = useState(Boolean(id));
  const [preview, setPreview] = useState(false);
  const [customSchemaText, setCustomSchemaText] = useState('');

  const seoChecklist = useMemo(() => {
    const text = String(form.content_html || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
    const title = form.seo_title || form.title;
    const headings = (form.content_html.match(/<h2\b/gi) || []).length;
    const checks = [
      { label: 'Search title is 30–60 characters', pass: title.length >= 30 && title.length <= 60, hint: `${title.length} characters` },
      { label: 'Meta summary is 120–160 characters', pass: form.meta_description.length >= 120 && form.meta_description.length <= 160, hint: `${form.meta_description.length} characters` },
      { label: 'Excerpt is a concise 80–220 character summary', pass: form.excerpt.length >= 80 && form.excerpt.length <= 220, hint: `${form.excerpt.length} characters` },
      { label: 'Primary phrase appears in title and article', pass: !form.primary_keyword || (title.toLowerCase().includes(form.primary_keyword.toLowerCase()) && text.toLowerCase().includes(form.primary_keyword.toLowerCase())), hint: form.primary_keyword ? 'Primary keyword' : 'Add a primary keyword' },
      { label: 'Article has at least 3 section headings', pass: headings >= 3, hint: `${headings} H2 headings` },
      { label: 'Featured image has descriptive alt text', pass: Boolean(form.cover_image_url && form.cover_image_alt.trim().length >= 8), hint: form.cover_image_url ? (form.cover_image_alt ? 'Alt text added' : 'Add alt text') : 'Add a featured image' },
      { label: 'Article links to a relevant service and contact page', pass: /href=["'][^"']*\/(websites|custom-apps|low-code-websites)/i.test(form.content_html) && /href=["'][^"']*\/contact/i.test(form.content_html), hint: 'Internal service and enquiry links' },
    ];
    return checks;
  }, [form]);

  const update = (key, value) => setForm(current => ({ ...current, [key]: value }));

  useEffect(() => {
    if (!id) { setLoading(false); return; }
    let active = true;
    (async () => {
      try {
        // Keep this in sync with the blog_posts schema. Selecting every column
        // makes the whole editor fail if the database has an unrelated or
        // legacy column with a type PostgREST cannot serialize.
        const rows = await selectRows('blog_posts', { select: 'id,title,slug,excerpt,content_html,category,author,status,published_at,seo_title,meta_description,primary_keyword,secondary_keywords,canonical_url,cover_image_url,cover_image_alt,faqs,schema_mode,custom_schema,reading_minutes', id: `eq.${id}`, limit: '1' });
        if (!rows?.[0]) throw new Error('This blog post could not be found.');
        if (active) {
          const next = { ...EMPTY_BLOG, ...rows[0], published_at: localDateTime(rows[0].published_at), secondary_keywords: (rows[0].secondary_keywords || []).join(', '), faqs: Array.isArray(rows[0].faqs) ? rows[0].faqs : [] };
          setForm(next); setCustomSchemaText(rows[0].custom_schema ? JSON.stringify(rows[0].custom_schema, null, 2) : '');
        }
      } catch (err) { if (active) setError(err.message || 'Could not load this article.'); }
      finally { if (active) setLoading(false); }
    })();
    return () => { active = false; };
  }, [id]);

  useEffect(() => {
    if (editorRef.current && !loading) editorRef.current.innerHTML = sanitizeEditorHtml(form.content_html || '');
  }, [loading, id]);

  function updateTitle(value) {
    setForm(current => ({ ...current, title: value, ...(!slugTouched ? { slug: slugify(value) } : {}) }));
    if (!form.seo_title || form.seo_title === form.title) update('seo_title', value);
  }

  async function handleUpload(file, inline = false) {
    if (!file) return;
    setError(''); setNotice('Uploading image…');
    try {
      const url = await uploadBlogImage(file);
      if (inline) {
        editorRef.current?.focus();
        document.execCommand('insertHTML', false, `<p><img src="${url}" alt="${file.name.replace(/[<>"']/g, '')}" loading="lazy" /></p>`);
        update('content_html', sanitizeEditorHtml(editorRef.current?.innerHTML || ''));
      } else {
        update('cover_image_url', url);
        if (!form.cover_image_alt) update('cover_image_alt', file.name.replace(/\.[^.]+$/, '').replace(/[-_]/g, ' '));
      }
      setNotice('Image uploaded successfully.');
    } catch (err) { setNotice(''); setError(err.message || 'Image upload failed.'); }
  }

  function importFile(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = importMarkdown(String(reader.result || ''));
        setForm(current => ({ ...current, ...imported }));
        setSlugTouched(Boolean(imported.slug));
        setCustomSchemaText(imported.custom_schema ? JSON.stringify(imported.custom_schema, null, 2) : '');
        setNotice('Markdown imported. Review the content and SEO fields before saving.');
        setError('');
        if (editorRef.current) editorRef.current.innerHTML = imported.content_html;
      } catch (err) { setError(err.message || 'Could not import this Markdown file.'); }
    };
    reader.onerror = () => setError('Could not read this file.');
    reader.readAsText(file);
  }

  async function save(nextStatus) {
    setError(''); setNotice('');
    const cleanTitle = form.title.trim();
    const cleanSlug = slugify(form.slug);
    const html = sanitizeEditorHtml(editorRef.current?.innerHTML || form.content_html || '');
    if (cleanTitle.length < 5) { setError('Add a blog title with at least 5 characters.'); return; }
    if (!cleanSlug) { setError('Add a valid URL slug.'); return; }
    if (!html || html.replace(/<[^>]+>/g, '').trim().length < 30) { setError('Add the article content before saving.'); return; }
    if (form.meta_description.length > 320) { setError('Meta description must be 320 characters or fewer.'); return; }
    for (const [label, value] of [['Canonical URL', form.canonical_url], ['Cover image URL', form.cover_image_url]]) {
      if (!String(value || '').trim()) continue;
      try {
        const parsed = new URL(String(value).trim());
        if (parsed.protocol !== 'https:') throw new Error();
      } catch {
        setError(`${label} must be a valid HTTPS URL.`);
        return;
      }
    }
    let customSchema = null;
    if (customSchemaText.trim()) {
      try {
        customSchema = JSON.parse(customSchemaText);
        if (!customSchema || typeof customSchema !== 'object' || Array.isArray(customSchema)) throw new Error('Schema must be a JSON object.');
        if (customSchemaText.length > 50000) throw new Error('Keep custom JSON-LD below 50 KB.');
      } catch (err) {
        if (form.schema_mode === 'custom') { setError(`Custom JSON-LD is invalid: ${err.message}`); return; }
        customSchema = null;
      }
    }
    if (form.schema_mode === 'custom' && !customSchema) { setError('Add valid custom JSON-LD or switch to automatic schema.'); return; }
    const publishedAtInput = form.published_at ? new Date(form.published_at) : null;
    const publishedAt = nextStatus === 'published' ? (publishedAtInput && !Number.isNaN(publishedAtInput.getTime()) ? publishedAtInput.toISOString() : new Date().toISOString()) : null;
    const payload = {
      title: cleanTitle, slug: cleanSlug, excerpt: form.excerpt.trim(), category: form.category.trim() || 'General', author: form.author.trim() || 'BeeYonix Team',
      status: nextStatus, published_at: publishedAt, seo_title: form.seo_title.trim() || cleanTitle, meta_description: form.meta_description.trim(),
      primary_keyword: form.primary_keyword.trim(), secondary_keywords: String(form.secondary_keywords || '').split(',').map(x => x.trim()).filter(Boolean),
      canonical_url: form.canonical_url.trim(), cover_image_url: form.cover_image_url.trim(), cover_image_alt: form.cover_image_alt.trim(),
      content_html: html, faqs: (form.faqs || []).filter(item => item.question?.trim() && item.answer?.trim()),
      schema_mode: form.schema_mode, custom_schema: customSchema, reading_minutes: estimateReadingMinutes(html),
    };
    setSaving(true);
    try {
      if (id) {
        await updateRows('blog_posts', { id: `eq.${id}` }, payload);
        setForm(current => ({ ...current, status: nextStatus, published_at: publishedAt ? localDateTime(publishedAt) : '' }));
      } else {
        await insertRow('blog_posts', payload);
      }
      setNotice(nextStatus === 'published' ? 'Article published successfully.' : nextStatus === 'archived' ? 'Article archived.' : 'Draft saved successfully.');
      if (!id) navigate('/admin/blog', { replace: true });
    } catch (err) { setError(err.message || 'Could not save this article. Check the slug and database permissions.'); }
    finally { setSaving(false); }
  }

  function setFaq(index, field, value) { update('faqs', form.faqs.map((faq, i) => i === index ? { ...faq, [field]: value } : faq)); }

  if (loading) return <div className="by-admin-empty"><span className="by-admin-spinner"/> Loading article…</div>;
  return <section className="by-admin-module by-admin-editor-module">
    <div className="by-admin-editor-header"><div><Link className="by-admin-back-link" to="/admin/blog"><ArrowLeft size={16}/> Back to articles</Link><span className="by-admin-eyebrow">BLOG CONTENT STUDIO</span><h1>{id ? 'Edit article' : 'Create article'}</h1><p>Write once, then preview, optimise and publish to the BeeYonix website.</p></div><div className="by-admin-editor-actions"><button className="by-admin-outline-btn" type="button" onClick={() => setPreview(true)}><Eye size={16}/> Preview</button><button className="by-admin-outline-btn" type="button" onClick={() => save('draft')} disabled={saving}><Save size={16}/> Save draft</button>{id && <button className="by-admin-outline-btn" type="button" onClick={() => save('archived')} disabled={saving}>Archive</button>}<button className="by-admin-primary-btn" type="button" onClick={() => save('published')} disabled={saving}>{saving ? <LoaderCircle className="spin" size={16}/> : <CloudUpload size={17}/>} Publish</button></div></div>
    <Notice>{error}</Notice><Notice type="success">{notice}</Notice>
    <div className="by-admin-editor-grid">
      <div className="by-admin-editor-maincol">
        <section className="by-admin-editor-card"><div className="by-admin-editor-card-head"><div><h2>Article content</h2><p>Write and format the article exactly as it should appear on the website.</p></div><label className="by-admin-import-btn"><Upload size={15}/> Import Markdown<input type="file" ref={fileRef} accept=".md,.markdown,text/markdown,text/plain" onChange={e => { importFile(e.target.files?.[0]); e.target.value = ''; }}/></label></div>
          <label className="by-admin-field-label">Article title<input value={form.title} onChange={e => updateTitle(e.target.value)} placeholder="Enter a clear, search-friendly title" maxLength={180}/></label>
          <div className="by-admin-two-fields"><label className="by-admin-field-label">URL slug<div className="by-admin-slug-input"><span>/blog/</span><input value={form.slug} onChange={e => { setSlugTouched(true); update('slug', slugify(e.target.value)); }} placeholder="article-url-slug"/></div></label><label className="by-admin-field-label">Category<input value={form.category} onChange={e => update('category', e.target.value)} placeholder="Website Development"/></label></div>
          <label className="by-admin-field-label">Short excerpt<textarea rows="2" maxLength={500} value={form.excerpt} onChange={e => update('excerpt', e.target.value)} placeholder="A concise summary shown on the blog listing page…"/><small>{form.excerpt.length}/500</small></label>
          <div className="by-admin-content-label"><label className="by-admin-field-label">Main article body</label><span>Rich text · Tables · Links · Images · Lists</span></div>
          <EditorToolbar editorRef={editorRef} onUploadImage={() => inlineImageRef.current?.click()}/>
          <input className="by-admin-hidden-input" type="file" ref={inlineImageRef} accept="image/jpeg,image/png,image/webp,image/gif,image/avif" onChange={e => { handleUpload(e.target.files?.[0], true); e.target.value = ''; }}/>
          <div ref={editorRef} className="by-admin-rich-editor" contentEditable suppressContentEditableWarning role="textbox" aria-label="Blog article content" aria-multiline="true" data-placeholder="Start writing your article… Use the toolbar for headings, formatting, tables, links and images." onInput={e => update('content_html', sanitizeEditorHtml(e.currentTarget.innerHTML))}/>
          <div className="by-admin-editor-footnote">Tip: paste content from your writing tool, or import a complete Markdown file to populate the editor and SEO fields.</div>
        </section>
        <section className="by-admin-editor-card"><div className="by-admin-editor-card-head"><div><h2>Frequently asked questions</h2><p>Optional. These questions also feed the automatic structured data when using automatic schema.</p></div><button type="button" className="by-admin-small-btn" onClick={() => update('faqs', [...form.faqs, { question: '', answer: '' }])}><Plus size={15}/> Add FAQ</button></div>
          {form.faqs.length === 0 ? <div className="by-admin-inline-empty">No FAQs added. You can add them here or import them from Markdown.</div> : form.faqs.map((faq, index) => <div className="by-admin-faq-row" key={index}><div className="by-admin-faq-row-top"><strong>Question {index + 1}</strong><button type="button" className="by-admin-icon-btn danger" aria-label="Remove FAQ" onClick={() => update('faqs', form.faqs.filter((_x, i) => i !== index))}><Trash2 size={15}/></button></div><label className="by-admin-field-label">Question<input value={faq.question} onChange={e => setFaq(index, 'question', e.target.value)} placeholder="Enter question"/></label><label className="by-admin-field-label">Answer<textarea rows="3" value={faq.answer} onChange={e => setFaq(index, 'answer', e.target.value)} placeholder="Enter answer"/></label></div>)}
        </section>
        <section className="by-admin-editor-card"><div className="by-admin-editor-card-head"><div><h2>Structured data (Schema)</h2><p>Generate Article and FAQ schema automatically, or provide custom JSON-LD.</p></div><Settings2 size={19}/></div>
          <div className="by-admin-schema-options"><label className={`by-admin-schema-option ${form.schema_mode === 'auto' ? 'active' : ''}`}><input type="radio" name="schema_mode" checked={form.schema_mode === 'auto'} onChange={() => update('schema_mode', 'auto')}/><span><strong>Automatic schema</strong><small>Article metadata is generated from the fields above. FAQ data is added when available.</small></span></label><label className={`by-admin-schema-option ${form.schema_mode === 'custom' ? 'active' : ''}`}><input type="radio" name="schema_mode" checked={form.schema_mode === 'custom'} onChange={() => update('schema_mode', 'custom')}/><span><strong>Custom JSON-LD</strong><small>Use your own schema graph for advanced requirements.</small></span></label></div>
          {form.schema_mode === 'custom' && <label className="by-admin-field-label">Custom JSON-LD<textarea className="by-admin-code-input" rows="12" value={customSchemaText} onChange={e => setCustomSchemaText(e.target.value)} placeholder={'{\n  "@context": "https://schema.org",\n  "@type": "Article"\n}'}/></label>}
        </section>
      </div>
      <aside className="by-admin-editor-sidecol">
        <section className="by-admin-editor-card"><div className="by-admin-editor-card-head"><div><h2>Publishing</h2><p>Control how this article appears.</p></div></div><label className="by-admin-field-label">Author<input value={form.author} onChange={e => update('author', e.target.value)} placeholder="BeeYonix Team"/></label><label className="by-admin-field-label">Publication date and time<input type="datetime-local" value={form.published_at || ''} onChange={e => update('published_at', e.target.value)}/><small>Leave blank to publish immediately.</small></label><div className="by-admin-publish-state"><span>Status</span><span className={`by-admin-status ${form.status}`}>{form.status}</span></div><label className="by-admin-field-label">Status<select value={form.status} onChange={e => update('status', e.target.value)}><option value="draft">Draft</option><option value="published">Published</option><option value="archived">Archived</option></select></label>{id && form.status === 'published' && <a className="by-admin-public-link" href={`/blog/${form.slug}`} target="_blank" rel="noreferrer"><Eye size={15}/> View live article <ArrowUpRight size={14}/></a>}</section>
        <section className="by-admin-editor-card"><div className="by-admin-editor-card-head"><div><h2>Featured image</h2><p>Used in the article header and search previews.</p></div></div>{form.cover_image_url ? <div className="by-admin-cover-preview"><img src={form.cover_image_url} alt={form.cover_image_alt || ''}/><button type="button" onClick={() => update('cover_image_url', '')} aria-label="Remove image"><X size={15}/></button></div> : <button className="by-admin-image-upload" type="button" onClick={() => document.getElementById('by-cover-image-file')?.click()}><ImagePlus size={23}/><strong>Upload cover image</strong><small>JPG, PNG, WebP, GIF or AVIF · Max 8 MB</small></button>}<input className="by-admin-hidden-input" id="by-cover-image-file" type="file" accept="image/jpeg,image/png,image/webp,image/gif,image/avif" onChange={e => { handleUpload(e.target.files?.[0]); e.target.value = ''; }}/><label className="by-admin-field-label">Image URL<input value={form.cover_image_url} onChange={e => update('cover_image_url', e.target.value)} placeholder="https://…"/></label><label className="by-admin-field-label">Image alt text<input value={form.cover_image_alt} onChange={e => update('cover_image_alt', e.target.value)} placeholder="Describe the image for accessibility"/></label></section>
        <section className="by-admin-editor-card"><div className="by-admin-editor-card-head"><div><h2>SEO settings</h2><p>Search and social metadata for this article.</p></div></div><label className="by-admin-field-label">SEO title<input value={form.seo_title} onChange={e => update('seo_title', e.target.value)} maxLength={180} placeholder="Search title"/><small>{form.seo_title.length}/180 characters</small></label><label className="by-admin-field-label">Meta description<textarea rows="4" maxLength={320} value={form.meta_description} onChange={e => update('meta_description', e.target.value)} placeholder="Describe the article in search results…"/><small className={form.meta_description.length > 160 ? 'by-admin-counter-warn' : ''}>{form.meta_description.length}/160 recommended characters</small></label><label className="by-admin-field-label">Primary keyword<input value={form.primary_keyword} onChange={e => update('primary_keyword', e.target.value)} placeholder="Main target keyword"/></label><label className="by-admin-field-label">Secondary keywords<textarea rows="3" value={form.secondary_keywords} onChange={e => update('secondary_keywords', e.target.value)} placeholder="Separate keywords with commas"/></label><label className="by-admin-field-label">Canonical URL<input value={form.canonical_url} onChange={e => update('canonical_url', e.target.value)} placeholder={`https://www.beeyonix.com/blog/${form.slug || 'your-slug'}`}/><small>Leave blank to use this article’s standard URL.</small></label></section>
        <section className="by-admin-editor-tip by-admin-seo-checklist"><ShieldCheck size={18}/><div><strong>SEO & publishing check</strong><p>Use this checklist as a guide. These recommendations support a strong page; they do not guarantee rankings.</p><ul>{seoChecklist.map(item => <li key={item.label} className={item.pass ? 'is-ready' : 'needs-review'}><span>{item.pass ? '✓' : '•'}</span><div>{item.label}<small>{item.hint}</small></div></li>)}</ul><p>Schema is generated automatically. Keep headings useful, write for the reader and review every price or factual claim before publishing.</p></div></section>
      </aside>
    </div>
    {preview && <div className="by-admin-modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) setPreview(false); }}><section className="by-admin-preview-modal"><div className="by-admin-modal-head"><div><span className="by-admin-eyebrow">ARTICLE PREVIEW</span><h2>{form.title || 'Untitled article'}</h2></div><button type="button" className="by-admin-icon-btn" onClick={() => setPreview(false)} aria-label="Close preview"><X size={18}/></button></div><div className="by-admin-preview-content"><p className="by-admin-preview-meta">{form.category} · {form.author} · {form.published_at ? formatBlogDate(form.published_at) : 'Unpublished preview'}</p>{form.cover_image_url && <img className="by-admin-preview-cover" src={form.cover_image_url} alt={form.cover_image_alt}/>}<div className="by-admin-preview-rich" dangerouslySetInnerHTML={{ __html: sanitizeEditorHtml(editorRef.current?.innerHTML || form.content_html || '') }}/></div></section></div>}
  </section>;
}
