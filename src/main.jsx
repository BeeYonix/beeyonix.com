import React, { lazy, Suspense, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { ArrowDownRight, ArrowRight, ArrowUp, ArrowUpRight, Check, ChevronDown, Code2, Globe2, Layers3, MessageCircle, Phone, ShieldCheck, Sparkles, Workflow, X, Zap, Bot, Database, Rocket, Clock3, Mail, CircleCheck, Braces, Building2, MousePointer2, Server, WandSparkles, Search, Send, Home as HomeIcon, Users, Map, CircleHelp, Wrench, FileText } from 'lucide-react';
import './overrides.css';
import './blog/blog.css';
const AboutPage = lazy(() => import('./AboutPage.jsx'));
const ServiceExperience = lazy(() => import('./ServiceExperience.jsx').then((module) => ({ default: module.ServiceExperience })));
const ServicesLanding = lazy(() => import('./ServiceExperience.jsx').then((module) => ({ default: module.ServicesLanding })));
const ContactForm = lazy(() => import('./ContactForm.jsx'));
const ContactPage = lazy(() => import('./ContactPage.jsx'));
const AiToolsPage = lazy(() => import('./AiToolsPage.jsx'));
const BlogListingPage = lazy(() => import('./blog/BlogPages.jsx').then(module => ({ default: module.BlogListingPage })));
const BlogPostPage = lazy(() => import('./blog/BlogPages.jsx').then(module => ({ default: module.BlogPostPage })));
const AdminApp = lazy(() => import('./admin/AdminApp.jsx').then(module => ({ default: module.AdminApp })));
const AdminLoginPage = lazy(() => import('./admin/AdminApp.jsx').then(module => ({ default: module.AdminLoginPage })));
import { initMarketing, trackPageView } from './marketing.js';
import './resource-pages.css';
import './hero-consistency.css';
import './footer-design.css';
import { seoData } from './seo-data.js';
import './chatbot-responsive.css';
import { useDesktopMotionVideo } from './performance.js';

const PHONE = '6362638317';
const EMAIL = 'contact@beeyonix.com';
const WA_URL = `https://wa.me/91${PHONE}`;

const services = [
  { n:'01', title:'Custom Applications', slug:'/custom-apps', desc:'Purpose-built software for the way your business works, from internal workflows to customer-facing platforms.', icon:Code2, tags:['Business applications','Portals & dashboards','Workflow automation'] },
  { n:'02', title:'Website Design & Development', slug:'/websites', desc:'Fast, accessible and conversion-focused websites shaped around your brand, audience and business goals.', icon:Globe2, tags:['Company websites','Landing pages','Web experiences'] },
  { n:'03', title:'Low-Code Websites', slug:'/low-code-websites', desc:'Manage everyday content with practical WordPress and Shopify builds that are easier to maintain.', icon:Layers3, tags:['WordPress','Shopify','CMS setup'] },
  { n:'04', title:'Maintenance & Optimisation', slug:'/maintenance-websites', desc:'Keep your website current, improve key pages, fix issues and deploy updates with care.', icon:Workflow, tags:['Updates','Performance','Landing pages'] },
  { n:'05', title:'Hosting & Deployment', slug:'/hosting', desc:'Get your website or application into production with domain, hosting and release support.', icon:Server, tags:['Cloud deployment','Domain setup','Release support'] },
  { n:'06', title:'AI Tools & Automation', slug:'/ai-tools', desc:'A product initiative focused on lead follow-up, tender intelligence and compliance workflows.', icon:Bot, tags:['AI assistants','Business automation','Product roadmap'] },
];
const toolIdeas = [
  { n:'01', title:'AI Lead Recovery / Receptionist', desc:'A concept to help businesses respond to missed enquiries, qualify leads and maintain consistent follow-up.', icon:MessageCircle, priority:'Very high opportunity' },
  { n:'02', title:'AI Tender Intelligence', desc:'A concept for tender discovery and review, structured summaries, eligibility cues and deadline visibility.', icon:Search, priority:'High opportunity' },
  { n:'03', title:'AI Compliance / ISO OS', desc:'A concept for compliance records, reminders, evidence and audit-readiness workflows.', icon:ShieldCheck, priority:'Very high opportunity' },
];

function Eyebrow({children, light=false}) { return <div className={`eyebrow ${light?'light':''}`}><span className="eyebrow-dot"/>{children}</div>; }
function Reveal({children,className=''}) { return <div className={`rv ${className}`}>{children}</div>; }
function SectionIntro({eyebrow,title,text,center=false}) { return <div className={`section-intro ${center?'center':''}`}><Eyebrow>{eyebrow}</Eyebrow><h2 className="sec-head">{title}</h2>{text&&<p className="lead">{text}</p>}</div>; }
function BeeLogo({ footer = false }) {
  return (
    <Link
      className={`brand${footer ? " footer-brand" : ""}`}
      to="/"
      aria-label="BeeYonix home"
    >
      <img
        loading={footer ? "lazy" : "eager"}
        decoding="async"
        className="brand-mark-full"
     
src={
  footer
    ? "/assets/images/white-yellow.webp"
    : "/assets/images/beeyonix-logo-transparent.webp"
}

        width="350"
        height="165"
        alt="BeeYonix"
      />
    </Link>
  );
}
function NavLink({to,children}) { const loc=useLocation(); return <Link className={loc.pathname===to?'on':''} to={to}>{children}</Link>; }

function Header({openEnquiry}) {
  const [menuOpen,setMenuOpen]=useState(false), [dropOpen,setDropOpen]=useState(false), [resOpen,setResOpen]=useState(false);
  const loc=useLocation();
  useEffect(()=>{setMenuOpen(false);setDropOpen(false);setResOpen(false);},[loc.pathname]);
  useEffect(()=>{document.body.classList.toggle('menu-open',menuOpen);return()=>document.body.classList.remove('menu-open');},[menuOpen]);
  return <>
    <a className="skip" href="#main">Skip to main content</a>
  
    
  {/*   <button className="pf-trigger" type="button" onClick={openEnquiry}>Talk to Our<br/>Experts</button> */}
   
    
    
    <header className="hdr" id="hdr"><div className="shell hdr-in"><BeeLogo/>
      <nav className="nav" aria-label="Primary navigation"><NavLink to="/">Home</NavLink><NavLink to="/about">About Us</NavLink>
        <div className={`nav-drop ${dropOpen?'open':''}`} onMouseEnter={()=>setDropOpen(true)} onMouseLeave={()=>setDropOpen(false)}><button type="button" aria-expanded={dropOpen} onClick={()=>setDropOpen(v=>!v)}>Services <ChevronDown size={14}/></button><div className="drop">{services.map(s=><Link key={s.slug} to={s.slug}><strong>{s.title}</strong><em>{s.desc}</em></Link>)}</div></div>
        <NavLink to="/ai-tools">AI Tools</NavLink><NavLink to="/blog">Blog</NavLink>
        <div className={`nav-drop ${resOpen?'open':''}`} onMouseEnter={()=>setResOpen(true)} onMouseLeave={()=>setResOpen(false)}><button type="button" aria-expanded={resOpen} onClick={()=>setResOpen(v=>!v)}>Resources <ChevronDown size={14}/></button><div className="drop resource-drop"><Link to="/roadmap"><strong>Product Roadmap</strong><em>What BeeYonix is building next</em></Link><Link to="/work"><strong>Our Approach</strong><em>How we think about design and delivery</em></Link><Link to="/faq"><strong>FAQ</strong><em>Answers before we get started</em></Link></div></div><NavLink to="/contact">Contact Us</NavLink>
      </nav><div className="hdr-cta"><a className="btn btn-primary btn-sm" href={`tel:+91${PHONE}`}><Phone size={15}/>+91 63626 38317</a></div>
      <button className="burger" aria-label={menuOpen?'Close menu':'Open menu'} aria-expanded={menuOpen} onClick={()=>setMenuOpen(v=>!v)} type="button"><i/><i/><i/></button>
    </div></header>
    <div className={`scrim ${menuOpen?'on':''}`} onClick={()=>setMenuOpen(false)}/>
    <aside className={`mnav ${menuOpen?'open':''}`} aria-label="Mobile navigation" aria-hidden={!menuOpen}><div className="mnav-top"><span className="mobile-wordmark">Bee<span>Yonix</span></span><button className="mnav-close" onClick={()=>setMenuOpen(false)} aria-label="Close menu"><X size={20}/></button></div>
      <nav className="mnav-body"><Link to="/">Home</Link><Link to="/about">About Us</Link><button className="mobile-accord" onClick={()=>setDropOpen(v=>!v)} aria-expanded={dropOpen}>Services <ChevronDown size={17}/></button>{dropOpen&&<div className="mobile-subnav">{services.map(s=><Link key={s.slug} to={s.slug}>{s.title}</Link>)}</div>}<Link to="/ai-tools">AI Tools</Link><Link to="/blog">Blog</Link><Link to="/roadmap">Roadmap</Link><Link to="/work">Our Approach</Link><Link to="/faq">FAQ</Link><Link to="/contact">Contact Us</Link>
        <div className="mnav-foot"><button className="btn btn-primary" onClick={openEnquiry}>Talk to Our Experts <ArrowRight size={17}/></button><div className="mnav-meta"><a href={`tel:+91${PHONE}`}>+91 {PHONE}</a><a href={`mailto:${EMAIL}`}>{EMAIL}</a></div></div></nav>
    </aside>
  </>;
}

const footerLinkIcons = {
  '/': HomeIcon,
  '/about': Users,
  '/work': Workflow,
  '/roadmap': Map,
  '/faq': CircleHelp,
  '/contact': Mail,
  '/custom-apps': Code2,
  '/websites': Globe2,
  '/low-code-websites': Layers3,
  '/maintenance-websites': Wrench,
  '/hosting': Server,
  '/ai-tools': Bot,
  '/services': Layers3,
  '/privacy-policy': ShieldCheck,
  '/terms': FileText,
};
function FooterColumn({title,links}) { return <nav className="ft-col" aria-label={`${title} links`}><p className="ft-title">{title}</p><ul>{links.map(([label,href])=>{ const Icon=footerLinkIcons[href] || ArrowRight; return <li key={label}><span className="ft-mini-icon" aria-hidden="true"><Icon size={15} strokeWidth={1.8}/></span><Link to={href}>{label}</Link></li>; })}</ul></nav>; }
function Footer() { return <footer className="ft"><div className="shell"><div className="ft-top"><div className="ft-brand"><BeeLogo footer /><p className="ft-about">BeeYonix turns business requirements into dependable digital products, from custom software and websites to practical AI tools being developed for the next stage.</p><div className="ft-contact-quick"><a href={`tel:+91${PHONE}`}><Phone size={15}/> +91 {PHONE}</a><a href={`mailto:${EMAIL}`}><Mail size={15}/>{EMAIL}</a></div></div>
  <FooterColumn title="Company" links={ [['Home','/'],['About Us','/about'],['Our Approach','/work'],['Roadmap','/roadmap'],['FAQ','/faq'],['Contact Us','/contact']] }/><FooterColumn title="Services" links={services.slice(0,5).map(s=>[s.title,s.slug])}/><FooterColumn title="Explore" links={ [['AI Tools','/ai-tools'],['Stage 1 Services','/services'],['Stage 2 Roadmap','/roadmap'],['Privacy Policy','/privacy-policy'],['Terms & Conditions','/terms']] }/></div><div className="ft-bot"><p>© {new Date().getFullYear()} BeeYonix. All rights reserved.</p><p>Designed around your next move.</p><div className="ft-legal"><Link to="/privacy-policy">Privacy Policy</Link><Link to="/terms">Terms &amp; Conditions</Link></div></div></div></footer>; }

/* Recognisable brand marks for the social rail. Inline SVGs keep the
   icons crisp at every zoom level and avoid third-party icon dependencies. */
function WhatsAppMark({ size = 20 }) {
  return <svg width={size * 0.875} height={size} viewBox="0 0 448 512" fill="currentColor" aria-hidden="true" focusable="false">
    <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-221.8 99.4-221.8 221.8 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.4 224.1-221.8 0-59.3-25.2-115-67.1-157.2zM223.9 438.7c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.9 18.3 18.7-68.1-4.4-7c-18.5-29.4-28.2-63.4-28.2-98.4 0-102.2 83.2-185.4 185.5-185.4 49.5 0 96 19.3 130.9 54.2 34.9 34.9 55.5 81.4 55.4 130.9 0 102.2-83.3 185.2-185.3 185.2zm101.5-138.2c-5.5-2.8-32.8-16.2-37.9-18s-8.8-2.8-12.5 2.8c-3.7 5.5-14.3 18-17.5 21.7-3.2 3.7-6.5 4.2-12 .1-5.5-2.8-23.3-8.6-44.4-27.5-16.4-14.6-27.5-32.6-30.7-38.2-3.2-5.5-.3-8.5 2.4-11.3 2.4-2.4 5.5-6.5 8.3-9.7 2.8-3.2 3.7-5.5 5.5-9.2 1.8-3.7.9-6.9-.5-9.7s-12.5-30.1-17.1-41.2c-4.5-10.8-9.2-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2s-9.7 1.4-14.8 6.9c-5.1 5.5-19.4 19-19.4 46.2 0 27.2 19.9 53.5 22.7 57.2 2.8 3.7 39.1 59.7 94.8 83.7 13.2 5.7 23.4 9.1 31.4 11.6 13.2 4.2 25.2 3.6 34.7 2.2 10.6-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.4-2.3-5.1-3.7-10.6-6.5z"/>
  </svg>;
}
function InstagramMark({ size = 19 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
    <path d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9zm4.5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm5.25-3.25a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5z"/>
  </svg>;
}
function LinkedInMark({ size = 19 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0z"/>
  </svg>;
}

function QuickRail() { return <nav className="quick-rail" aria-label="Quick contact links">
  <a className="rail-whatsapp" data-label="WhatsApp" href={`${WA_URL}?text=${encodeURIComponent('Hi BeeYonix, I would like to discuss a project.')}`} target="_blank" rel="noopener noreferrer" aria-label={`Message BeeYonix on WhatsApp at +91 ${PHONE}`} title="WhatsApp"><WhatsAppMark size={19}/></a>
  <a className="rail-phone" data-label="Phone Call" href={`tel:+91${PHONE}`} aria-label={`Call BeeYonix at +91 ${PHONE}`} title="Phone Call"><Phone size={18}/></a>
  <a className="rail-instagram" data-label="Instagram" href="https://www.instagram.com/bee.yonix?dlrf=MWczaGY5MGxscWRocQ==" target="_blank" rel="noopener noreferrer" aria-label="BeeYonix on Instagram" title="Instagram"><InstagramMark size={19}/></a>
  <a className="rail-linkedin" data-label="LinkedIn" href="https://www.linkedin.com/company/beeyonix" target="_blank" rel="noopener noreferrer" aria-label="BeeYonix on LinkedIn" title="LinkedIn"><LinkedInMark size={19}/></a>
  <a className="rail-mail" data-label="Mail" href="mailto:contact@beeyonix.com" aria-label="Email BeeYonix at contact@beeyonix.com" title="Mail"><Mail size={18}/></a>
</nav>; }

function EnquiryModal({open,close}) { useEffect(()=>{document.body.classList.toggle('pf-open',open);return()=>document.body.classList.remove('pf-open');},[open]);useEffect(()=>{if(!open)return;const f=e=>e.key==='Escape'&&close();window.addEventListener('keydown',f);return()=>window.removeEventListener('keydown',f);},[open,close]);if(!open)return null;return <div className="pf-overlay open" role="dialog" aria-modal="true" aria-label="Talk to our experts" onMouseDown={e=>e.target===e.currentTarget&&close()}><div className="pf-modal"><button className="pf-close" onClick={close} type="button" aria-label="Close enquiry form"><X size={18}/></button><div className="pf-head"><h3>Talk to Our Experts</h3></div><Suspense fallback={<div className="route-loading" role="status">Loading enquiry form…</div>}><ContactForm compact/></Suspense></div></div>; }

function TrustpilotReviewInvite() {
  const widgetRef = React.useRef(null);

  useEffect(() => {
    const widget = widgetRef.current;
    if (!widget) return;
    let cancelled = false;
    let script = document.querySelector('script[data-beeyonix-trustpilot]');
    const initialise = () => {
      if (!cancelled && window.Trustpilot && widget.isConnected) {
        window.Trustpilot.loadFromElement(widget, true);
      }
    };
    const load = () => {
      if (window.Trustpilot) { initialise(); return; }
      if (!script) {
        script = document.createElement('script');
        script.src = 'https://widget.trustpilot.com/bootstrap/v5/tp.widget.bootstrap.min.js';
        script.async = true;
        script.dataset.beeyonixTrustpilot = 'true';
        document.head.appendChild(script);
      }
      script.addEventListener('load', initialise, { once: true });
    };
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(entries => {
        if (entries.some(entry => entry.isIntersecting)) {
          observer.disconnect();
          load();
        }
      }, { rootMargin: '300px 0px' });
      observer.observe(widget);
      return () => { cancelled = true; observer.disconnect(); };
    }
    load();
    return () => { cancelled = true; };
  }, []);

  return (
    <section className="trustpilot-invite">
      <div className="shell trustpilot-invite-inner">
        <p className="trustpilot-eyebrow">
          YOUR EXPERIENCE MATTERS
        </p>

        <h2>Worked with BeeYonix?</h2>

        <p className="trustpilot-description">
          Your feedback helps us improve and helps other businesses
          make informed decisions. Share your honest experience with
          BeeYonix on Trustpilot.
        </p>

        <div
          ref={widgetRef}
          className="trustpilot-widget"
          data-locale="en-US"
          data-template-id="56278e9abfbbba0bdcd568bc"
          data-businessunit-id="6acd16a4eb5b17997e5eb3e5"
          data-style-height="52px"
          data-style-width="100%"
          data-token="c60e6e7d-bf85-4c64-94d3-66a892781c8d"
        >
          <a
            href="https://www.trustpilot.com/review/beeyonix.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            Trustpilot
          </a>
        </div>
      </div>
    </section>
  );
}


function renderChatAnswer(answer) {
  const text = String(answer || '');
  const linkPattern = /\[([^\]]+)\]\((\/[a-z0-9-]*|mailto:[^)\s]+|tel:\+?[0-9]+|https:\/\/[^\s)]+)\)/g;
  const nodes = [];
  let cursor = 0;
  let tokenIndex = 0;
  let match;

  const appendText = value => {
    value.split('\n').forEach((line, lineIndex, lines) => {
      nodes.push(<React.Fragment key={`chat-text-${tokenIndex++}`}>{line}{lineIndex < lines.length - 1 && <br />}</React.Fragment>);
    });
  };

  while ((match = linkPattern.exec(text)) !== null) {
    appendText(text.slice(cursor, match.index));
    const [, label, href] = match;
    if (href.startsWith('/')) {
      nodes.push(<Link key={`chat-link-${tokenIndex++}`} to={href}>{label}</Link>);
    } else {
      nodes.push(<a key={`chat-link-${tokenIndex++}`} href={href} target={href.startsWith('https://') ? '_blank' : undefined} rel={href.startsWith('https://') ? 'noopener noreferrer' : undefined}>{label}</a>);
    }
    cursor = linkPattern.lastIndex;
  }
  appendText(text.slice(cursor));
  return nodes;
}

function ChatBotWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([{ role: 'assistant', text: 'Welcome to BeeYonix. I can answer common questions about our services, company information, project process, contact details and planned AI tools.' }]);
  const [chatKnowledge, setChatKnowledge] = useState(null);
  const [knowledgeLoading, setKnowledgeLoading] = useState(false);
  const knowledgePromiseRef = React.useRef(null);
  const messagesRef = React.useRef(null);
  const inputRef = React.useRef(null);

  const loadKnowledge = React.useCallback(() => {
    if (!knowledgePromiseRef.current) {
      setKnowledgeLoading(true);
      knowledgePromiseRef.current = import('./chatbot-knowledge.js')
        .then(module => {
          setChatKnowledge(module);
          return module;
        })
        .catch(error => {
          knowledgePromiseRef.current = null;
          throw error;
        })
        .finally(() => setKnowledgeLoading(false));
    }
    return knowledgePromiseRef.current;
  }, []);

  useEffect(() => {
    if (open) loadKnowledge().catch(error => console.warn('BeeYonix chat knowledge could not be loaded:', error));
  }, [open, loadKnowledge]);

  useEffect(() => {
    if (open) {
      const frame = window.requestAnimationFrame(() => {
        if (messagesRef.current) messagesRef.current.scrollTop = messagesRef.current.scrollHeight;
        /* Do not raise the mobile keyboard automatically when the panel opens. */
        if (window.innerWidth > 680) inputRef.current?.focus({ preventScroll: true });
      });
      return () => window.cancelAnimationFrame(frame);
    }
  }, [open, messages]);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = event => { if (event.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const ask = async question => {
    const text = String(question || '').trim();
    if (!text) return;
    setInput('');
    try {
      const module = await loadKnowledge();
      setMessages(current => [...current, { role: 'user', text }, { role: 'assistant', text: module.getChatKnowledgeAnswer(text) }]);
    } catch (error) {
      console.warn('BeeYonix chat answer unavailable:', error);
      setMessages(current => [...current, { role: 'user', text }, { role: 'assistant', text: 'I could not load the website help content just now. Please contact BeeYonix directly for assistance.' }]);
    }
  };
  const handleSubmit = event => { event.preventDefault(); ask(input); };

  return <div className={`bx-chatbot${open ? ' is-open' : ''}`}>
    {open && <section id="bx-chatbot-panel" className="bx-chatbot-panel" role="dialog" aria-modal="false" aria-labelledby="bx-chatbot-title">
      <header className="bx-chatbot-header">
        <span className="bx-chatbot-avatar" aria-hidden="true"><Bot size={21}/><i/></span>
        <div className="bx-chatbot-heading"><strong id="bx-chatbot-title">BeeYonix Assistant</strong><span><i/> Starter knowledge base</span></div>
        <button className="bx-chatbot-close" type="button" onClick={() => setOpen(false)} aria-label="Close chatbot"><X size={19}/></button>
      </header>
      <div className="bx-chatbot-messages" ref={messagesRef} aria-live="polite" aria-relevant="additions text">
        {messages.map((message, index) => <div className={`bx-chat-message ${message.role}`} key={`${index}-${message.role}`}>
          {message.role === 'assistant' && <span className="bx-chat-message-icon" aria-hidden="true"><Sparkles size={13}/></span>}
          <p>{renderChatAnswer(message.text)}</p>
        </div>)}
        {messages.length === 1 && <div className="bx-chatbot-suggestions"><span>Popular questions</span>{chatKnowledge?.CHAT_KNOWLEDGE_BASE?.filter(entry => entry.featured).slice(0, 5).map(entry => <button type="button" key={entry.question} onClick={() => ask(entry.question)}>{entry.question}<ArrowUpRight size={13}/></button>)}{knowledgeLoading && <small>Loading suggestions…</small>}</div>}
      </div>
      <div className="bx-chatbot-footer">
        <Link to="/contact" onClick={() => setOpen(false)} className="bx-chatbot-contact">Need a personal answer? Contact us <ArrowUpRight size={14}/></Link>
        <form className="bx-chatbot-form" onSubmit={handleSubmit}>
          <input ref={inputRef} value={input} onChange={event => setInput(event.target.value)} placeholder="Ask a question..." aria-label="Ask the BeeYonix assistant" maxLength={500}/>
          <button type="submit" aria-label="Send question" disabled={!input.trim()}><Send size={17}/></button>
        </form>
        <small>Answers use the website knowledge base and keyword matching, not live AI or RAG.</small>
      </div>
    </section>}
    <button className="bx-chatbot-trigger" type="button" aria-label={open ? 'Close BeeYonix assistant' : 'Open BeeYonix assistant'} aria-expanded={open} aria-controls="bx-chatbot-panel" onClick={() => setOpen(value => !value)}>
      <span className="bx-chatbot-trigger-icon" aria-hidden="true">{open ? <X size={21}/> : <Bot size={24} strokeWidth={2.1}/>}</span>
      {!open && <Sparkles className="bx-chatbot-trigger-spark" size={14} aria-hidden="true"/>}
    </button>
  </div>;
}

function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const updateVisibility = () => setVisible(window.scrollY > 420);
    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });
    return () => window.removeEventListener('scroll', updateVisibility);
  }, []);
  if (!visible) return null;
  return <button className="bx-scroll-top" type="button" aria-label="Scroll to top" onClick={() => {
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  }}><ArrowUp size={21} strokeWidth={2.25}/></button>;
}

function App() {
  const loc=useLocation(),[modalOpen,setModalOpen]=useState(false);
  useEffect(()=>{const prerender=document.querySelector('.seo-static-content');if(prerender)prerender.remove();},[]);
  const openEnquiry=React.useCallback(()=>setModalOpen(true),[]), closeModal=React.useCallback(()=>setModalOpen(false),[]);
  useEffect(()=>{try { initMarketing(); } catch (error) { console.warn('BeeYonix marketing setup skipped:', error); }},[]);
  useEffect(()=>{try { window.scrollTo({top:0,behavior:'auto'}); } catch { /* Ignore unsupported scroll APIs. */ }},[loc.pathname]);
  useEffect(()=>{const routePath=loc.pathname==='/'?'/':loc.pathname.replace(/\/+$/,'');const known=Object.prototype.hasOwnProperty.call(seoData,routePath);const isBlogRoute=routePath==='/blog'||routePath.startsWith('/blog/');const isAdminRoute=routePath==='/admin'||routePath.startsWith('/admin/');const [title,description]=seoData[routePath]||['Page Not Found | BeeYonix','The requested page could not be found.'];const canonical=`https://www.beeyonix.com${routePath}`;if(isAdminRoute){document.title='BeeYonix Admin';document.querySelector('meta[name="robots"]')?.setAttribute('content','noindex,nofollow');document.querySelector('meta[name="description"]')?.setAttribute('content','');}else if(!isBlogRoute){document.title=title;document.querySelector('meta[name="description"]')?.setAttribute('content',description);document.querySelector('link[rel="canonical"]')?.setAttribute('href',canonical);document.querySelector('meta[name="robots"]')?.setAttribute('content',known?'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1':'noindex,follow');document.querySelector('meta[property="og:title"]')?.setAttribute('content',title);document.querySelector('meta[property="og:description"]')?.setAttribute('content',description);document.querySelector('meta[property="og:url"]')?.setAttribute('content',canonical);document.querySelector('meta[name="twitter:title"]')?.setAttribute('content',title);document.querySelector('meta[name="twitter:description"]')?.setAttribute('content',description);document.querySelector('meta[name="twitter:url"]')?.setAttribute('content',canonical);}try { trackPageView(routePath); } catch (error) { console.warn('BeeYonix page-view tracking skipped:', error); }const els=document.querySelectorAll('.rv');if(!('IntersectionObserver'in window)||window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches){els.forEach(el=>el.classList.add('in'));return;}const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{rootMargin:'0px 0px -7% 0px',threshold:.08});els.forEach(el=>io.observe(el));return()=>io.disconnect();},[loc.pathname]);
  useEffect(()=>{const h=document.getElementById('hdr');if(!h)return;const f=()=>h.classList.toggle('stuck',scrollY>28);f();window.addEventListener('scroll',f,{passive:true});return()=>window.removeEventListener('scroll',f);},[]);
  if(loc.pathname==='/admin/login') return <Suspense fallback={<div className="by-admin-loading">Loading admin access…</div>}><AdminLoginPage/></Suspense>;
  if(loc.pathname==='/admin'||loc.pathname.startsWith('/admin/')) return <Suspense fallback={<div className="by-admin-loading">Loading admin workspace…</div>}><AdminApp/></Suspense>;
  return <><Header openEnquiry={openEnquiry}/><main id="main"><Suspense fallback={<div className="route-loading" role="status" aria-live="polite">Loading page…</div>}><Routes>
    <Route path="/" element={<Home openEnquiry={openEnquiry}/>}/><Route path="/about" element={<About openEnquiry={openEnquiry}/>}/><Route path="/services" element={<ServicesIndex openEnquiry={openEnquiry}/>}/>
    {Object.keys(servicePages).map(path=><Route key={path} path={path} element={<ServicePage slug={path} page={servicePages[path]} openEnquiry={openEnquiry}/>}/>)}
    <Route path="/ai-tools" element={<AiToolsPage openEnquiry={openEnquiry}/>}/><Route path="/roadmap" element={<Roadmap openEnquiry={openEnquiry}/>}/><Route path="/work" element={<Work openEnquiry={openEnquiry}/>}/><Route path="/faq" element={<FAQ openEnquiry={openEnquiry}/>}/><Route path="/contact" element={<Contact openEnquiry={openEnquiry}/>}/><Route path="/blog" element={<BlogListingPage/>}/><Route path="/blog/:slug" element={<BlogPostPage/>}/><Route path="/privacy-policy" element={<Legal privacy/>}/><Route path="/terms" element={<Legal/>}/><Route path="*" element={<NotFound/>}/>
 </Routes></Suspense></main><TrustpilotReviewInvite/><Footer/><QuickRail/><ChatBotWidget/><ScrollToTopButton/>{loc.pathname !== '/' && <a className="wa-float" href={WA_URL} target="_blank" rel="noreferrer" aria-label="Chat with BeeYonix on WhatsApp"><MessageCircle size={22}/><span>Let's talk</span></a>}<EnquiryModal open={modalOpen} close={closeModal}/></>;
}

function HeroVisual() { return <div className="hero-visual-wrap"><div className="hero-gridlines"/><svg className="hero-network" viewBox="0 0 600 480" aria-hidden="true"><defs><linearGradient id="beeLine" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#ffd900" stopOpacity=".05"/><stop offset=".55" stopColor="#edae00" stopOpacity=".9"/><stop offset="1" stopColor="#171c25" stopOpacity=".1"/></linearGradient><radialGradient id="beeGlow"><stop stopColor="#ffdf00" stopOpacity=".32"/><stop offset="1" stopColor="#ffdf00" stopOpacity="0"/></radialGradient></defs><circle cx="300" cy="238" r="220" fill="url(#beeGlow)"/><g fill="none" stroke="url(#beeLine)" strokeWidth="1.4" strokeDasharray="5 8" className="network-flow"><path d="M300 238 L130 90 L78 140"/><path d="M300 238 L474 92 L522 154"/><path d="M300 238 L488 344 L520 300"/><path d="M300 238 L154 375 L70 325"/><path d="M300 238 L300 50"/><path d="M300 238 L320 426"/></g><g className="network-ring" fill="none" stroke="#f7cc00" strokeOpacity=".34"><circle cx="300" cy="238" r="170"/><circle cx="300" cy="238" r="205" strokeDasharray="4 9"/><circle cx="300" cy="238" r="125" strokeOpacity=".14"/></g><g className="network-core"><path d="M260 171h60c40 0 57 19 57 47 0 18-11 31-30 37 23 7 35 21 35 42 0 31-23 49-63 49h-78V171Z" fill="#111821"/><path d="M238 198l43 40-43 43Z" fill="#ffe000"/><path d="M238 281h72l-24 27h-48Z" fill="#ff9f00"/><circle cx="300" cy="238" r="109" fill="none" stroke="#fff" strokeOpacity=".16"/></g><g className="node-card node-a"><rect width="142" height="64" rx="13"/><circle cx="22" cy="22" r="6"/><text x="38" y="26">Websites</text><text className="node-small" x="18" y="46">Design · Develop · Launch</text></g><g className="node-card node-b"><rect width="144" height="64" rx="13"/><circle cx="22" cy="22" r="6"/><text x="38" y="26">Custom apps</text><text className="node-small" x="18" y="46">Built around your workflow</text></g><g className="node-card node-c"><rect width="148" height="64" rx="13"/><circle cx="22" cy="22" r="6"/><text x="38" y="26">AI products</text><text className="node-small" x="18" y="46">Roadmap in progress</text></g><g className="node-card node-d"><rect width="138" height="64" rx="13"/><circle cx="22" cy="22" r="6"/><text x="38" y="26">Automation</text><text className="node-small" x="18" y="46">Less repetitive work</text></g></svg><div className="hero-floating-badge badge-one"><span><Code2 size={16}/></span><div><b>Built to fit</b><small>Not one-size-fits-all</small></div></div><div className="hero-floating-badge badge-two"><span><Sparkles size={16}/></span><div><b>Made for what's next</b><small>Products in the pipeline</small></div></div></div>; }

function HomeHeroVisual() {
  return <div className="home-hero-viz" role="img" aria-label="BeeYonix connects custom websites, business applications, workflow automation and planned AI tools into one digital delivery approach.">
    <div className="home-viz-board">
      <svg className="home-viz-svg" viewBox="0 0 604 500" aria-hidden="true">
        <defs>
          <radialGradient id="beeCoreGlow"><stop stopColor="#f8cb00" stopOpacity=".5"/><stop offset="1" stopColor="#f8cb00" stopOpacity="0"/></radialGradient>
          <linearGradient id="beeLink" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#ffe975" stopOpacity=".06"/><stop offset=".48" stopColor="#f1c900" stopOpacity=".88"/><stop offset="1" stopColor="#fff" stopOpacity=".1"/></linearGradient>
          <linearGradient id="beeChart" x1="0" y1="0" x2="1" y2="0"><stop stopColor="#ffd900" stopOpacity=".18"/><stop offset=".5" stopColor="#ffd900"/><stop offset="1" stopColor="#fff0a0" stopOpacity=".4"/></linearGradient>
        </defs>
        <circle cx="302" cy="246" r="190" fill="url(#beeCoreGlow)"/>
        <g className="home-viz-orbit" fill="none" stroke="#f8d91b" strokeOpacity=".32"><circle cx="302" cy="246" r="170"/><circle cx="302" cy="246" r="204" strokeDasharray="3 10"/><circle cx="302" cy="246" r="125" strokeOpacity=".2"/></g>
        <g fill="none" stroke="url(#beeLink)" strokeWidth="1.4" strokeDasharray="5 10" className="home-viz-flow">
          <path d="M302 246 L302 61"/><path d="M302 246 L92 142"/><path d="M302 246 L506 142"/><path d="M302 246 L92 319"/><path d="M302 246 L505 319"/><path d="M302 246 L302 422"/>
        </g>
        <g className="home-viz-pulses"><circle cx="302" cy="61" r="4"/><circle cx="92" cy="142" r="4"/><circle cx="506" cy="142" r="4"/><circle cx="92" cy="319" r="4"/><circle cx="505" cy="319" r="4"/></g>
        <g opacity=".45" fill="none" stroke="#ffe980"><circle cx="92" cy="142" r="12"/><circle cx="506" cy="142" r="12"/><circle cx="92" cy="319" r="12"/><circle cx="505" cy="319" r="12"/></g>
        <g fill="none" stroke="#f5d400" strokeOpacity=".42" strokeWidth="1.2" strokeDasharray="3 6"><path d="M145 240 L230 232"/><path d="M140 262 L214 400"/></g>
        <g><circle cx="118" cy="246" r="27" fill="#0b111c" fillOpacity=".84" stroke="#f5d400" strokeOpacity=".5"/><text x="118" y="253" textAnchor="middle" fill="#ffe25c" fontFamily="Plus Jakarta Sans,sans-serif" fontSize="17" fontWeight="800">AI</text><circle cx="118" cy="246" r="34" fill="none" stroke="#f5d400" strokeOpacity=".22" className="home-ai-pulse"/></g>
        <g transform="translate(196 382)"><rect width="212" height="78" rx="14" fill="#0a111d" fillOpacity=".86" stroke="#fff" strokeOpacity=".16"/><text x="16" y="24" fill="#f9e9a2" fontFamily="Inter,sans-serif" fontWeight="700" fontSize="12">ROADMAP &amp; DELIVERY</text><path d="M16 58 L43 43 L65 50 L89 34 L113 39 L138 26 L166 31 L190 17" fill="none" stroke="url(#beeChart)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/><circle cx="190" cy="17" r="3.2" fill="#ffe000"/></g>
        <g fill="#fff" opacity=".65"><circle cx="72" cy="73" r="1.6"/><circle cx="542" cy="247" r="1.8"/><circle cx="414" cy="70" r="1.5"/><circle cx="149" cy="418" r="1.7"/></g>
      </svg>
      <div className="home-viz-node node-studio"><span className="node-dot"/><div><b>Digital Platforms</b></div></div>
      <div className="home-viz-node node-web"><span className="node-dot"/><div><b>Websites</b></div></div>
      <div className="home-viz-node node-apps"><span className="node-dot"/><div><b>Custom Apps</b></div></div>
      <div className="home-viz-node node-ai"><span className="node-dot"/><div><b>AI Products</b></div></div>
      <div className="home-viz-node node-auto"><span className="node-dot"/><div><b>Automation</b></div></div>
      <div className="home-viz-core"><div className="home-core-copy"><b>BeeYonix Core</b><small>One digital build partner</small><span className="core-bars"><i/><i/><i/><i/><i/><i/></span></div></div>
    </div>
    <div className="home-viz-summary"><span className="summary-spark"><Zap size={17}/></span><div><b>5 Core Capabilities</b><small>Custom apps, web, AI &amp; more</small></div></div>
  </div>;
}

function Home({openEnquiry}) {
  const playHeroVideo = useDesktopMotionVideo();
  return <>
  <section className="home-hero" id="top">
    {playHeroVideo && <video className="home-hero-video" autoPlay muted loop playsInline preload="none" aria-hidden="true" poster="/assets/images/beeyonix-hero-poster.webp"><source src="/assets/images/beeyonix-hero.mp4" type="video/mp4"/></video>}
    <div className="home-hero-shade" aria-hidden="true"/><div className="home-hero-gridlines" aria-hidden="true"/>
    <div className="shell home-hero-grid">
      <div className="home-hero-copy">
        <h1><span className="home-hero-line"><span>Custom Applications</span></span><span className="home-hero-line"><span>Website Development</span></span><span className="home-hero-line"><span>Built Around Your</span></span><span className="home-hero-line"><span>Business Goals</span></span></h1>
        <p className="home-hero-sub">BeeYonix builds custom applications, modern websites and practical digital tools around your business requirements. We deliver what you need today while developing our own AI products for what comes next.</p>
        <div className="home-hero-actions"><Link className="btn btn-primary" to="/services">Explore Our Solutions <ArrowRight size={17}/></Link><button className="btn btn-ghost" onClick={openEnquiry} type="button">Talk to Our Experts <ArrowUpRight size={16}/></button></div>
      </div>
      <HomeHeroVisual/>
    </div>
  </section>
  <div className="home-transition" aria-hidden="true"><div className="home-transition-slashes"/><div className="home-transition-globe"><i/><i/><i/><i/><i/></div></div>
  <section className="sec bx-intro-section"><div className="shell bx-intro-grid"><Reveal><Eyebrow>WHAT WE DO</Eyebrow><h2 className="sec-head">Technology should move your business forward, not add another layer of complexity.</h2></Reveal><Reveal><p className="lead">We help teams move from an idea or bottleneck to a working digital solution. Sometimes that means building a custom application. Sometimes it means giving a brand a better website. And over time, we’re building our own suite of useful AI-powered tools.</p><Link className="tlink" to="/about">Get to know BeeYonix <ArrowRight size={16}/></Link></Reveal></div></section>
  <section className="sec bx-services-section" id="services"><div className="shell"><Reveal><SectionIntro eyebrow="STAGE 1 · SERVICES" title="A practical digital partner, from first brief to launch." text="One team for planning, design, development and the details that make a digital project work in the real world."/></Reveal><div className="bx-service-grid">{services.map(s=><Reveal key={s.slug} className="bx-service-card"><div className="bx-card-top"><span className="bx-card-no">{s.n}</span><span className="bx-card-icon"><s.icon size={22}/></span></div><h3>{s.title}</h3><p>{s.desc}</p><div className="bx-card-tags">{s.tags.map(t=><span key={t}>{t}</span>)}</div><Link className="bx-card-link" to={s.slug}>Explore service <ArrowRight size={17}/></Link></Reveal>)}</div></div></section>
  <section className="sec bx-feature-section mist"><div className="shell bx-feature-grid"><Reveal className="bx-feature-visual"><div className="code-window"><div className="code-window-bar"><div className="window-dots"><i/><i/><i/></div><span>beeyonix / project-flow</span><span className="window-status"><i/> In progress</span></div><div className="code-window-body"><div className="code-sidebar"><span/><span/><span/><span/><span/></div><div className="code-main"><div className="code-eyebrow">PROJECT OVERVIEW</div><div className="code-title-bar w-70"/><div className="code-title-bar w-46"/><div className="code-chip-row"><span>Discovery</span><span>Design</span><span>Build</span></div><div className="code-preview-card"><div className="preview-orb"><Braces size={29}/></div><div className="preview-lines"><i/><i/><i/></div><div className="preview-chip">Ready for review <Check size={12}/></div></div><div className="code-mini-row"><div><b>01</b><span>Define</span></div><div><b>02</b><span>Develop</span></div><div><b>03</b><span>Deliver</span></div></div></div></div><div className="code-window-foot"><span><span className="status-dot"/> Clean handover</span><span>Made for your workflow <ArrowUpRight size={13}/></span></div></div><div className="visual-caption"><span className="caption-spark"><Sparkles size={16}/></span><span><b>Thoughtful by design.</b><small>Built around real use, not just the demo.</small></span></div></Reveal><Reveal><Eyebrow>HOW WE THINK</Eyebrow><h2 className="sec-head">Good software starts with the right questions.</h2><p className="lead">We don’t start with a template and force your business into it. We start by understanding the job to be done, the people who will use it and what success should look like.</p><div className="bx-principles"><Principle n="01" title="Understand the need" text="Get clarity on users, goals, priorities and constraints before picking a direction."/><Principle n="02" title="Design the experience" text="Shape the flow, interface and architecture around how people will actually use it."/><Principle n="03" title="Build, test and hand over" text="Develop in clear steps, review together and prepare for a confident launch."/></div><Link className="tlink" to="/work">See our delivery approach <ArrowRight size={16}/></Link></Reveal></div></section>
  <section className="sec bx-ai-section"><div className="shell"><div className="bx-ai-heading"><Reveal><Eyebrow>STAGE 2 · IN-HOUSE PRODUCTS</Eyebrow><h2 className="sec-head">We’re also building what comes next.</h2></Reveal><Reveal><p className="lead">Alongside client projects, BeeYonix is shaping a product ecosystem around business problems that are repetitive, time-sensitive and ready for intelligent automation.</p><Link className="tlink" to="/ai-tools">Explore the AI roadmap <ArrowRight size={16}/></Link></Reveal></div><div className="bx-tool-grid">{toolIdeas.map(t=><Reveal key={t.title}><ToolCard idea={t}/></Reveal>)}</div><div className="bx-notice"><span className="notice-icon"><Clock3 size={18}/></span><p><b>Roadmap note</b><span>These are planned concepts, not live products. Access flows and availability will be announced as each tool progresses.</span></p><Link to="/roadmap">View planned stages <ArrowRight size={16}/></Link></div></div></section>
  <section className="sec bx-process-section dark"><div className="shell"><Reveal><SectionIntro eyebrow="A CLEAR PROCESS" title="From first conversation to a confident launch." text="A good outcome depends as much on how we work together as on the technology itself."/></Reveal><div className="process-grid rv process-grid-reveal">{[['01','Discover','Clarify the problem, audience, must-haves and what the first version needs to do.'],['02','Plan & design','Map the experience and agree on scope, priorities, milestones and visual direction.'],['03','Build & review','Develop in manageable steps, share progress and refine through feedback.'],['04','Launch & support','Test, deploy and hand over the essentials for the next stage of growth.']].map(([n,t,d])=><Reveal key={n} className="process-step"><span className="process-number">{n}</span><div className="process-marker"><span/><i/></div><h3>{t}</h3><p>{d}</p></Reveal>)}</div></div></section>
  <section className="sec bx-audience-section"><div className="shell"><Reveal><SectionIntro eyebrow="BUILT FOR REAL WORK" title="Made for businesses with something to move forward." text="From a first online presence to a more capable digital operation, the right solution starts with your context." center/></Reveal><div className="audience-grid">{[[Building2,'Growing businesses','Create a stronger digital foundation and clearer customer journey.'],[Workflow,'Operations teams','Reduce manual steps with software shaped around the real workflow.'],[Rocket,'Founders & product teams','Turn a validated idea into a testable product or first release.'],[WandSparkles,'Teams exploring AI','Identify useful automation without adding technology for its own sake.']].map(([Icon,t,d])=><Reveal key={t} className="audience-card"><span className="audience-icon"><Icon size={22}/></span><h3>{t}</h3><p>{d}</p></Reveal>)}</div></div></section>
  <CTA title="Have a requirement? Let’s make it a clear plan." text="Share the idea, the pain point or the unfinished process. We’ll help you work out the right next step." openEnquiry={openEnquiry} button="Start a Conversation"/>
</>; }
function Principle({n,title,text}) { return <div className="bx-principle"><span>{n}</span><div><h3>{title}</h3><p>{text}</p></div></div>; }
function ToolCard({idea}) { const Icon=idea.icon;return <article className="bx-tool-card"><div className="tool-card-head"><span className="tool-icon"><Icon size={22}/></span><span className="status-pill"><i/>Planned</span></div><span className="tool-priority">Priority concept</span><h3>{idea.title}</h3><p>{idea.desc}</p><div className="tool-card-foot"><span>{idea.priority}</span><span className="tool-soon">In planning</span></div></article>; }
function Breadcrumb({current}) { return <nav className="crumbs" aria-label="Breadcrumb"><Link to="/">Home</Link><i>/</i><span aria-current="page">{current}</span></nav>; }
function PageHero({current,eyebrow,title,text,openEnquiry,visual=true}) { return <section className="phero bx-page-hero"><div className="shell phero-grid"><div className="rv"><Breadcrumb current={current}/><Eyebrow>{eyebrow}</Eyebrow><h1>{title}</h1><p className="phero-sub">{text}</p><div className="hero-acts"><button className="btn btn-primary" onClick={openEnquiry}>Discuss Your Project <ArrowRight size={17}/></button><Link className="btn btn-ghost" to="/services">Explore Services</Link></div></div>{visual&&<div className="rv"><HeroVisual/></div>}</div></section>; }

const resourceHeroConfig = {
  roadmap: {
    core: 'PRODUCT ROADMAP',
    summary: 'Build in deliberate stages',
    note: 'Services now · product concepts next',
    nodes: [
      { title: 'Stage 1', text: 'Client services', icon: Layers3 },
      { title: 'Stage 2', text: 'Planned products', icon: Bot },
      { title: 'Current focus', text: 'Deliver well', icon: Check },
      { title: 'Next horizon', text: 'Validate & grow', icon: Rocket },
    ],
  },
  approach: {
    core: 'DELIVERY FLOW',
    summary: 'Visible progress, clear decisions',
    note: 'Discover · design · build · hand over',
    nodes: [
      { title: 'Discover', text: 'Understand the need', icon: Search },
      { title: 'Shape', text: 'Plan the experience', icon: Layers3 },
      { title: 'Build', text: 'Review as we go', icon: Code2 },
      { title: 'Deliver', text: 'Test & hand over', icon: CircleCheck },
    ],
  },
  faq: {
    core: 'BEEYONIX GUIDE',
    summary: 'Clear expectations from day one',
    note: 'Services · process · next steps',
    nodes: [
      { title: 'Services', text: 'What we work on', icon: Globe2 },
      { title: 'Project scope', text: 'Features & priorities', icon: Layers3 },
      { title: 'Delivery', text: 'Review & launch', icon: Rocket },
      { title: 'AI roadmap', text: 'Planned concepts', icon: Bot },
    ],
  },
};

function ResourceHeroVisual({ variant }) {
  const config = resourceHeroConfig[variant] || resourceHeroConfig.roadmap;
  return <div className="resource-hero-visual" role="img" aria-label={`${config.core.toLowerCase()} visual showing connected BeeYonix capabilities`}>
    <div className="resource-visual-glow" aria-hidden="true" />
    <svg className="resource-visual-lines" viewBox="0 0 600 470" aria-hidden="true">
      <defs>
        <linearGradient id={`resource-line-${variant}`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#ffe978" stopOpacity=".06"/><stop offset=".52" stopColor="#ffdf00" stopOpacity=".95"/><stop offset="1" stopColor="#ffffff" stopOpacity=".1"/></linearGradient>
        <radialGradient id={`resource-glow-${variant}`}><stop stopColor="#ffdf00" stopOpacity=".25"/><stop offset="1" stopColor="#ffdf00" stopOpacity="0"/></radialGradient>
      </defs>
      <circle cx="300" cy="230" r="208" fill={`url(#resource-glow-${variant})`}/>
      <g fill="none" stroke={`url(#resource-line-${variant})`} strokeWidth="1.45" strokeDasharray="6 9" className="resource-line-flow">
        <path d="M300 230 C235 180 175 122 112 91"/><path d="M300 230 C370 174 430 125 488 94"/>
        <path d="M300 230 C370 292 425 347 491 373"/><path d="M300 230 C234 292 174 349 110 374"/>
        <path d="M300 230 L300 38"/><path d="M300 230 L300 430"/>
      </g>
      <g fill="none" stroke="#ffdf00" strokeOpacity=".31"><circle cx="300" cy="230" r="139"/><circle cx="300" cy="230" r="181" strokeDasharray="3 9" className="resource-orbit-spin"/><circle cx="300" cy="230" r="213" strokeOpacity=".17"/></g>
      <g className="resource-signal-dots" fill="#ffdf00"><circle cx="112" cy="91" r="4"/><circle cx="488" cy="94" r="4"/><circle cx="491" cy="373" r="4"/><circle cx="110" cy="374" r="4"/><circle cx="300" cy="38" r="4"/><circle cx="300" cy="430" r="4"/></g>
    </svg>
    <div className="resource-hero-core"><span className="resource-core-mark"><img src="/assets/images/beeyonix-mark.webp" alt=""/></span><b>BeeYonix</b><small>{config.core}</small><span className="resource-core-bars"><i/><i/><i/><i/><i/><i/></span></div>
    {config.nodes.map((node,index)=>{const Icon=node.icon;return <div className={`resource-hero-node resource-node-${index+1}`} key={node.title}><span><Icon size={17}/></span><div><b>{node.title}</b><small>{node.text}</small></div></div>;})}
    <div className="resource-hero-caption"><span className="resource-caption-icon"><Sparkles size={16}/></span><div><b>{config.summary}</b><small>{config.note}</small></div></div>
  </div>;
}

function ResourceHero({variant,current,eyebrow,title,highlight,text,openEnquiry,primaryLabel='Talk to Our Experts',secondaryLabel='Explore Services',secondaryTo='/services',points=[]}) {
  return <>
    <section className="resource-hero" aria-labelledby={`resource-title-${variant}`}>
      <div className="resource-hero-shade" aria-hidden="true"/><div className="resource-hero-gridlines" aria-hidden="true"/>
      <div className="shell resource-hero-inner">
        <div className="resource-hero-copy rv">
          <Breadcrumb current={current}/>
          <Eyebrow light>{eyebrow}</Eyebrow>
          <h1 id={`resource-title-${variant}`}>{title}<span>{highlight}</span></h1>
          <p className="resource-hero-sub">{text}</p>
          <div className="resource-hero-actions"><button className="btn btn-primary" type="button" onClick={openEnquiry}>{primaryLabel}<ArrowRight size={17}/></button><Link className="btn btn-ghost" to={secondaryTo}>{secondaryLabel}<ArrowUpRight size={16}/></Link></div>
          {points.length>0&&<div className="resource-hero-points">{points.map(point=><span key={point}><Check size={14}/>{point}</span>)}</div>}
        </div>
        <div className="resource-hero-art rv"><ResourceHeroVisual variant={variant}/></div>
      </div>
    </section>
    <div className="home-transition resource-transition" aria-hidden="true"><div className="home-transition-slashes"/><div className="home-transition-globe"><i/><i/><i/><i/><i/></div></div>
  </>;
}

function ResourceSchema({ path, title, description, faqItems = [] }) {
  const current = path === '/roadmap' ? 'Product Roadmap' : path === '/work' ? 'Our Approach' : 'FAQ';
  const url = `https://www.beeyonix.com${path}`;
  const graph = [
    { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: title, description, isPartOf: { '@id': 'https://www.beeyonix.com/#website' }, about: { '@id': 'https://www.beeyonix.com/#organization' }, inLanguage: 'en-IN', breadcrumb: { '@id': `${url}#breadcrumb` } },
    { '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: [ { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.beeyonix.com/' }, { '@type': 'ListItem', position: 2, name: current, item: url } ] },
  ];
  if (faqItems.length) graph.push({ '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: faqItems.map(([q,a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }) }} />;
}

function CTA({title='Have a project in mind?',text='Tell us what you are trying to build. We’ll help turn the requirements into a practical next step.',openEnquiry,button='Discuss Your Project'}) { return <section className="bx-cta"><div className="shell bx-cta-inner"><div><Eyebrow light>LET'S BUILD IT RIGHT</Eyebrow><h2>{title}</h2><p>{text}</p></div><button className="btn btn-light" onClick={openEnquiry}>{button}<ArrowRight size={17}/></button><div className="cta-orbit" aria-hidden="true"><span/><span/><span/></div></div></section>; }

function ServicesIndex({openEnquiry}) { return <ServicesLanding services={services} openEnquiry={openEnquiry}/>; }

const servicePages = {
 '/custom-apps': {current:'Custom Applications',eyebrow:'CUSTOM SOFTWARE DEVELOPMENT',title:'Software designed around the way your business works.',text:'When spreadsheets, disconnected tools or manual steps get in the way, a custom application can connect the process and make work easier to manage.',accent:'A useful application solves a real workflow problem.',lead:'We plan and build web-based applications around your users, data and day-to-day operations, then prepare them for future improvement.',icon:Code2,features:[['Internal business tools','Purpose-built tools for approvals, reporting, task tracking and repeatable operations.'],['Customer & partner portals','Interfaces for customers, vendors, employees or field teams to complete work in one place.'],['Dashboards & admin panels','Role-aware dashboards that bring data, records and content management into a clearer view.'],['Integrations & automation','Connect existing systems and remove repetitive hand-offs where the workflow allows it.']],items:['Requirements and user-flow mapping','Responsive UI and application development','Role and permission planning','Data model and integration planning','Testing, deployment and handover'],faqs:[['Can you build an MVP first?','Yes. We can define a focused first version that tests the core workflow and leaves room for later phases.'],['Can an existing process be digitised?','Yes. We map current steps, spreadsheets and pain points before proposing the build.']]},
 '/websites': {current:'Website Design & Development',eyebrow:'WEB DESIGN & DEVELOPMENT',title:'A website that feels like your brand and works like your best salesperson.',text:'We design and develop responsive business websites with considered content structure, purposeful interactions and a clear path for visitors to take action.',accent:'Premium presentation. Practical performance.',lead:'From a clean company website to campaign landing pages, each page is planned to communicate clearly and perform across screen sizes.',icon:Globe2,features:[['Strategy & structure','A clear sitemap, page hierarchy and content flow based on your audience and objectives.'],['Visual design','A distinctive design system that brings typography, colour, layout and imagery together.'],['Responsive development','A carefully implemented experience for mobile, tablet, laptop and large displays.'],['Conversion & SEO foundations','Clear calls to action, accessible markup, metadata and technical basics.']],items:['Sitemap and page planning','Responsive design and implementation','Contact / enquiry pathways','Metadata and indexing essentials','Launch checks and handover'],faqs:[['Can you redesign an existing website?','Yes. We can retain what works and improve structure, content presentation and the technical experience.'],['Can I update the content later?','A CMS can be included when your team needs to update pages, images and sections without code changes.']]},
 '/low-code-websites': {current:'Low-Code Websites',eyebrow:'WORDPRESS · SHOPIFY',title:'A flexible website your team can actually manage.',text:'Get the convenience of a content platform without settling for a generic-looking storefront or template.',accent:'Your website should not need a developer for every small edit.',lead:'We build practical WordPress and Shopify experiences with clear sections, reusable components and a handover that makes day-to-day updates easier.',icon:Layers3,features:[['WordPress websites','Company websites, service pages, blogs and landing pages on a familiar CMS.'],['Shopify storefronts','Product and collection experiences with a considered path from discovery to checkout.'],['Editable sections','Reusable layouts that make it easier to update headlines, images, products and content.'],['Theme tuning & integrations','Refine an existing theme, connect required apps and keep the overall experience consistent.']],items:['Platform and theme selection','Theme / section customisation','Responsive layout checks','Core pages and navigation setup','Admin handover guidance'],faqs:[['Can you work with a theme we already have?','Yes. We assess the current theme and work within it when that is the most maintainable option.'],['Can the site be edited without code?','We prioritise native platform controls and editable sections wherever the platform supports them.']]},
 '/maintenance-websites': {current:'Maintenance & Landing Pages',eyebrow:'ONGOING WEBSITE SUPPORT',title:'Keep your website useful long after launch.',text:'Websites need more than a launch date. We help teams maintain content, fix issues, refine key pages and ship updates with care.',accent:'Small improvements, handled thoughtfully.',lead:'Whether you need a focused landing page or ongoing technical help, we work from defined priorities and make changes with attention to stability.',icon:Workflow,features:[['Content & page updates','Update service pages, imagery, navigation and key calls to action.'],['Landing page production','Build campaign pages aligned with your brand and intended conversion path.'],['Bug fixes & visual polish','Investigate issues, resolve layout problems and improve usability.'],['Performance checks','Review page weight, responsive behavior and practical optimisation opportunities.']],items:['Prioritised task list','Content and layout updates','Landing page design / build','Quality checks before release','Change summary and next steps'],faqs:[['Can you support a website you did not build?','Yes. We begin with a technical review so dependencies, access and risks are understood.'],['Can you build one campaign landing page?','Yes. A focused page can be scoped as a standalone project with a clear CTA and responsive design.']]},
 '/hosting': {current:'Hosting & Deployment',eyebrow:'GO-LIVE & TECHNICAL SETUP',title:'A smoother route from finished build to live website.',text:'We help configure launch essentials, including deployment, hosting, domains and production checks, so your site is ready for visitors.',accent:'A release should be planned, not improvised.',lead:'We help choose a setup that fits the project, publish it carefully and document the access and handover items your team will need.',icon:Server,features:[['Deployment setup','Prepare build settings, environment variables and release workflows for the selected host.'],['Domain & DNS','Connect the domain, configure required records and check the canonical website address.'],['Production checks','Review links, responsive behavior, metadata, forms and common page states after launch.'],['Handover & maintenance','Document deployment steps, key services and practical next steps for future updates.']],items:['Hosting / platform guidance','Domain and DNS coordination','Production deployment','Launch-day checks','Access and handover checklist'],faqs:[['Can you deploy a Vite / React website?','Yes. Build and deployment settings can be prepared for compatible static or application hosting.'],['Do hosting fees come with the service?','Third-party hosting, domain, email and usage charges are separate unless included in an agreed proposal.']]}
};
function ServicePage({slug,page,openEnquiry}) { return <ServiceExperience slug={slug} page={page} openEnquiry={openEnquiry}/>; }

function Roadmap({openEnquiry}) { return <><ResourceHero variant="roadmap" current="Product Roadmap" eyebrow="PRODUCT ROADMAP · TWO STAGES" title="BeeYonix product roadmap." highlight="Built in clear stages." text="Explore the BeeYonix product roadmap: begin with custom application and website services, then validate an in-house software and AI product ecosystem in deliberate stages." openEnquiry={openEnquiry} primaryLabel="Discuss Stage 1 Services" secondaryLabel="Explore AI Tools" secondaryTo="/ai-tools" points={['Client services first','AI product concepts in planning']}/><ResourceSchema path="/roadmap" title="BeeYonix Product Roadmap | Stage 1 Services & Stage 2 AI Products" description="Explore the BeeYonix product roadmap: current custom application and website services, followed by planned in-house software and AI product concepts."/><section className="sec"><div className="shell"><Reveal><SectionIntro eyebrow="TWO CONNECTED STAGES" title="A deliberate sequence, not everything at once." text="Stage 1 establishes service delivery and customer understanding. Stage 2 is the planned transition into a suite of in-house software products."/></Reveal><div className="roadmap-line"><Reveal className="roadmap-stage active"><div className="stage-head"><span className="stage-number">01</span><span className="stage-state"><i/> Current focus</span></div><div className="stage-main"><Eyebrow>STAGE 1</Eyebrow><h3>Client services & digital delivery</h3><p>Design and build for client requirements while establishing a repeatable process for discovery, UX, development, launch and support.</p><div className="stage-service-list">{services.slice(0,5).map(s=><Link key={s.slug} to={s.slug}><Check size={14}/>{s.title}<ArrowUpRight size={13}/></Link>)}</div></div></Reveal><Reveal className="roadmap-stage planned"><div className="stage-head"><span className="stage-number">02</span><span className="stage-state planned-state"><i/> Planned</span></div><div className="stage-main"><Eyebrow>STAGE 2</Eyebrow><h3>In-house apps & AI products</h3><p>Publish a product catalogue and launch applications as they become ready. Product signup, trial, sign-in, dashboard and settings experiences would follow each release.</p><div className="planned-product-list">{toolIdeas.map(t=><div key={t.title}><span className="planned-icon"><t.icon size={17}/></span><span><b>{t.title}</b><small>Planned product direction</small></span><span className="status-pill"><i/>Planned</span></div>)}<div><span className="planned-icon"><Database size={17}/></span><span><b>CRM & Inventory applications</b><small>Future software categories</small></span><span className="status-pill"><i/>Concept</span></div></div><p className="stage-footnote">Illustrative roadmap only. No product signup or application dashboard is live yet.</p></div></Reveal></div></div></section><section className="sec mist"><div className="shell bx-architecture-grid"><Reveal><Eyebrow>FUTURE PRODUCT EXPERIENCE</Eyebrow><h2 className="sec-head">One product directory. Purpose-built workspaces.</h2><p className="lead">The Stage 2 concept is a product directory that leads customers into the workspace they choose. Individual app routes and account flows will be designed when each product is approved for development.</p><div className="bx-checklist"><div><span><Check size={15}/></span>Product directory / apps catalogue</div><div><span><Check size={15}/></span>Product detail and plan information</div><div><span><Check size={15}/></span>Signup, trial and sign-in flows</div><div><span><Check size={15}/></span>Account dashboard and settings</div></div></Reveal><Reveal><div className="app-directory-mock"><div className="app-dir-top"><div className="app-dir-brand"><img src="/assets/images/beeyonix-mark.webp" alt=""/><span>BeeYonix <small>PRODUCTS</small></span></div><span className="preview-label">ROADMAP PREVIEW</span></div><h3>Tools that help work move.</h3><p>Purpose-built apps for everyday business problems.</p><div className="app-dir-search"><Search size={15}/>Search planned products</div><div className="app-dir-cards">{[['AI Lead Recovery','Leads',MessageCircle],['Tender Intelligence','Research',Search],['AI Compliance','Compliance',ShieldCheck],['CRM Workspace','Sales',Database]].map(([t,tag,I])=><div key={t}><span className="app-dir-ico"><I size={17}/></span><b>{t}</b><small>{tag}</small><span className="preview-soon">Planned</span></div>)}</div><div className="app-dir-bottom"><span><i/> Product concepts</span><span>Not yet available</span></div></div></Reveal></div></section><CTA openEnquiry={openEnquiry} title="Let’s make Stage 1 count and build Stage 2 with intent." text="For now, BeeYonix is accepting client requirements across websites, custom applications and digital delivery." button="Discuss Stage 1 Services"/></>; }

function About({openEnquiry}) { return <AboutPage openEnquiry={openEnquiry}/>; }

function Work({openEnquiry}) { const steps=[['Discover','Capture the current process, goals, users, constraints and must-have outcomes.',['Brief & priorities','User and audience context','Scope boundaries']],['Shape the solution','Map page structure or application flows, agree on the visual direction and identify technical needs.',['Information architecture','Experience and UI direction','Milestones and acceptance']],['Build & review','Develop the implementation and review it against the agreed requirements.',['Responsive development','Working previews','Feedback and iteration']],['Validate & hand over','Check key states, prepare production deployment and share practical handover items.',['Functional checks','Launch readiness','Access and handover notes']]];return <><ResourceHero variant="approach" current="Our Approach" eyebrow="OUR APPROACH · FROM BRIEF TO LAUNCH" title="Our approach to digital projects." highlight="Clear from start to launch." text="Our approach to custom software and website development moves from discovery to design, build, review and handover, keeping the scope, decisions and next steps visible." openEnquiry={openEnquiry} primaryLabel="Talk Through a Project" secondaryLabel="Explore Services" secondaryTo="/services" points={['Clear milestones','Reviewable progress','Practical handover']}/><ResourceSchema path="/work" title="Our Approach to Digital Projects | BeeYonix" description="See how BeeYonix approaches custom application development and website design, from discovery and UX planning through development, testing, deployment and handover."/><section className="sec"><div className="shell"><Reveal><SectionIntro eyebrow="DELIVERY FRAMEWORK" title="What working with BeeYonix is designed to feel like." text="No mystery process. The aim is for you to know what is being built, why it matters and what needs a decision next."/></Reveal><div className="work-steps">{steps.map(([t,d,items],i)=><Reveal key={t} className="work-step"><div className="work-step-left"><span className="work-step-no">0{i+1}</span><span className="work-step-icon">{[<Search/>,<Layers3/>,<Code2/>,<CircleCheck/>][i]}</span></div><div className="work-step-main"><h3>{t}</h3><p>{d}</p><div className="work-step-points">{items.map(x=><span key={x}><Check size={13}/>{x}</span>)}</div></div><span className="work-step-arrow"><ArrowUpRight size={20}/></span></Reveal>)}</div></div></section><section className="sec mist"><div className="shell bx-quality-grid"><Reveal><Eyebrow>BUILT FOR THE REAL WORLD</Eyebrow><h2 className="sec-head">Launch is a milestone, not the only measure of success.</h2><p className="lead">We pay attention to clarity, accessibility, performance basics, mobile behavior and ease of future updates. Not every project needs complexity. Every project needs care.</p></Reveal><Reveal><div className="quality-list">{[['Clarity','Visitors and users should understand what to do.'],['Consistency','Patterns and components should feel like one system.'],['Maintainability','Future edits should be possible without rebuilding everything.'],['Readiness','Links, forms, responsive states and metadata deserve review.']].map(([t,d])=><div key={t}><span><Check size={15}/></span><div><b>{t}</b><small>{d}</small></div></div>)}</div></Reveal></div></section><CTA openEnquiry={openEnquiry} title="Make the next digital project feel more straightforward."/></>; }

const faqs=[
 ['What services does BeeYonix provide?','BeeYonix focuses on custom application development, website design and development, WordPress and Shopify websites, website maintenance, landing pages, hosting and deployment support. The right scope depends on your goals and current setup.'],
 ['Can BeeYonix build a custom business application?','Yes. We can explore internal tools, admin panels, dashboards, customer or vendor portals, and workflow applications. We first clarify the users, business process, permissions, data and most important outcomes.'],
 ['Do you design and develop WordPress and Shopify websites?','Yes. BeeYonix can build or customise WordPress websites and Shopify stores, with responsive layouts and editable sections where the chosen platform supports them. The recommendation depends on the content and commerce requirements.'],
 ['Will my website have SEO foundations?','We can include search-friendly page structure, descriptive titles and meta descriptions, logical H1/H2 headings, responsive implementation, indexable content, canonical URLs and relevant structured data where appropriate. Rankings are not guaranteed and depend on competition, content, technical health and ongoing work.'],
 ['Are BeeYonix AI tools available now?','No. AI Lead Recovery / Receptionist, AI Tender Intelligence and AI Compliance / ISO OS are planned product concepts. Features, release dates and pricing have not been finalised, and these tools are not currently available for purchase or sign-up.'],
 ['How much does a website or application cost?','Cost depends on scope, page count, user roles, features, integrations, design depth, content readiness and deployment needs. We clarify the requirement before preparing an estimate so assumptions are visible.'],
 ['How long does a digital project take?','Timelines depend on scope, feedback cycles, content readiness, integrations and third-party approvals. After discovery, we can propose milestones and identify what is needed from both sides.'],
 ['Can you maintain a website that another developer built?','Usually, yes. We start by reviewing the platform, access, dependencies and current condition. That review helps identify risks and define realistic maintenance or improvement tasks.'],
 ['Can BeeYonix help with domain, hosting and deployment?','Yes. We can help coordinate domain and DNS settings, configure a suitable deployment setup and review key pages and forms after launch. Domain, hosting, email and other third-party charges are separate unless specifically included in an agreed scope.'],
 ['Who owns the website or application after delivery?','Ownership, source-code handover, third-party licences, access credentials and any ongoing support should be documented in the project proposal or agreement before work begins. We aim to make those responsibilities clear.'],
 ['How do we get started with BeeYonix?','Use the enquiry form, email contact@beeyonix.com or call/WhatsApp +91 63626 38317. A short conversation about the problem, users, goals and constraints helps determine the next step.']
];
function FAQItem({q,a}) {const [open,setOpen]=useState(false);return <div className={`faq-item ${open?'open':''}`}><button className="faq-question" onClick={()=>setOpen(v=>!v)} aria-expanded={open}><span>{q}</span><span className="faq-toggle"><ChevronDown size={17}/></span></button><div className="faq-answer"><div><p>{a}</p></div></div></div>;}
function FAQ({openEnquiry}) {const [filter,setFilter]=useState('All');const serviceIndexes=[0,1,2,3,4], projectIndexes=[5,6,7,8,9], startIndexes=[10];const items=filter==='Services'?faqs.filter((_,i)=>serviceIndexes.includes(i)):filter==='Projects & delivery'?faqs.filter((_,i)=>projectIndexes.includes(i)):filter==='Getting started'?faqs.filter((_,i)=>startIndexes.includes(i)):faqs;return <><ResourceHero variant="faq" current="FAQ" eyebrow="FREQUENTLY ASKED QUESTIONS · BEEYONIX" title="Frequently asked questions." highlight="About BeeYonix services." text="Find practical answers about custom application development, website design, WordPress and Shopify projects, project scope, costs, delivery, hosting and BeeYonix’s planned AI tools." openEnquiry={openEnquiry} primaryLabel="Ask a Question" secondaryLabel="Contact BeeYonix" secondaryTo="/contact" points={['Services & scope','Process & delivery','Planned AI products']}/><ResourceSchema path="/faq" title="FAQs | BeeYonix Website & Custom Software Services" description="Find answers about BeeYonix custom application development, website design, WordPress and Shopify projects, pricing, timelines, hosting and planned AI products." faqItems={faqs}/><section className="sec"><div className="shell faq-page-layout"><Reveal><div className="faq-sidebar"><Eyebrow>NEED A QUICK ANSWER?</Eyebrow><h2>Start here.</h2><p>Can’t find your answer? Tell us what you’re trying to achieve.</p><button className="btn btn-primary" onClick={openEnquiry}>Ask a Question <ArrowRight size={16}/></button><a className="faq-contact-link" href={`mailto:${EMAIL}`}><Mail size={16}/>{EMAIL}</a></div></Reveal><div><h2 className="faq-list-title">Answers about services, projects and delivery</h2><p className="faq-list-intro">Browse common questions or filter by topic. For a question specific to your business, send us a short enquiry.</p><div className="faq-filters">{['All','Services','Projects & delivery','Getting started'].map(g=><button type="button" key={g} className={filter===g?'active':''} aria-pressed={filter===g} onClick={()=>setFilter(g)}>{g}</button>)}</div><div className="faq-list">{items.map(([q,a])=><FAQItem key={q} q={q} a={a}/>)}</div></div></div></section><CTA openEnquiry={openEnquiry} title="Still have a question? Let’s talk."/></>;}
function Contact({openEnquiry}) { return <ContactPage openEnquiry={openEnquiry}/>; }
function Legal({privacy=false}) {return <><section className="phero bx-page-hero legal-hero"><div className="shell"><Breadcrumb current={privacy?'Privacy Policy':'Terms & Conditions'}/><Eyebrow>LEGAL & TRANSPARENCY</Eyebrow><h1>{privacy?'Privacy Policy':'Terms & Conditions'}</h1><p className="phero-sub">Last updated: 14 December 2026</p></div></section><section className="sec"><div className="shell legal-content">{privacy?<><h2>1. Overview</h2><p>This policy describes how BeeYonix handles information you choose to provide through this website or when you contact us.</p><h2>2. Information you provide</h2><p>An enquiry may include your name, phone number, email address, service interest and a description of your requirement. If you continue through WhatsApp or email, those services also process your communication.</p><h2>3. How we use information</h2><p>We use enquiry details to respond to your request, discuss a possible project and maintain limited business follow-up records where needed.</p><h2>4. Sharing and third-party services</h2><p>We do not sell enquiry information. To operate the website and handle enquiries, we may use managed hosting, database and authentication, spam-prevention and communication providers. BeeYonix uses Supabase for the secure storage and authorised administration of website enquiries and blog content, and Google reCAPTCHA to help protect enquiry forms. Communication links may open third-party services such as WhatsApp or email providers, each governed by its own terms and privacy practices. Where configured, enquiry delivery may also use Google Forms.</p><h2>5. Retention and security</h2><p>We retain enquiry information only as long as reasonably needed to respond or maintain relevant business records. No internet transmission or storage system can be guaranteed completely secure.</p><h2>6. Your choices</h2><p>To ask about an enquiry or request correction of information you provided, contact <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p><h2>7. Contact</h2><p>For privacy-related questions, email {EMAIL} or call +91 {PHONE}.</p></>:<><h2>1. Acceptance</h2><p>By using the BeeYonix website, you agree to these terms. If you do not agree, discontinue use of the website.</p><h2>2. Website content</h2><p>The website describes BeeYonix’s service focus and product roadmap. A roadmap concept is not a representation that a product is available, released or guaranteed to launch.</p><h2>3. Project proposals</h2><p>Website content is not a project quote, contract or delivery commitment. Client work is governed by a separately agreed scope, estimate, timeline, payment terms and project conditions.</p><h2>4. Acceptable use</h2><p>You agree not to misuse the website, attempt unauthorised access, interfere with its operation or submit unlawful or harmful material through contact pathways.</p><h2>5. Intellectual property</h2><p>Unless otherwise stated, the BeeYonix brand and original website materials are intended for BeeYonix use. This site does not grant rights to third-party products or services.</p><h2>6. Third-party services</h2><p>External links, including WhatsApp and email, are offered for convenience and subject to the third parties’ terms.</p><h2>7. Availability and changes</h2><p>We aim to keep the website accurate and accessible but do not guarantee uninterrupted service. These terms may change as the website evolves.</p><h2>8. Contact</h2><p>Questions can be sent to <a href={`mailto:${EMAIL}`}>{EMAIL}</a> or +91 {PHONE}.</p></>}</div></section></>;}
function NotFound() {return <section className="phero bx-page-hero not-found"><div className="shell"><Eyebrow>404 · PAGE NOT FOUND</Eyebrow><h1>This page seems to have flown off course.</h1><p className="phero-sub">The link may be old, or the page may have moved. Let’s get you back to something useful.</p><div className="hero-acts"><Link className="btn btn-primary" to="/">Back to home <ArrowRight size={17}/></Link><Link className="btn btn-ghost" to="/contact">Contact BeeYonix</Link></div><div className="not-found-mark">B<span>Y</span></div></div></section>;}

class AppErrorBoundary extends React.Component {
  constructor(props) { super(props); this.state = { error: null }; }
  static getDerivedStateFromError(error) { return { error }; }
  componentDidCatch(error, info) { console.error('BeeYonix application render error:', error, info); }
  render() {
    if (!this.state.error) return this.props.children;
    const details = import.meta.env.DEV ? this.state.error?.message : 'A page could not be loaded correctly.';
    return <main className="app-error-screen" role="alert"><div className="app-error-card"><span className="app-error-mark">B<span>X</span></span><p className="app-error-eyebrow">BEEYONIX · RECOVERY</p><h1>We hit a loading problem.</h1><p>{details}</p><div className="app-error-actions"><button type="button" onClick={()=>window.location.reload()}>Reload website</button><a href="mailto:contact@beeyonix.com">Contact support</a></div><small>If this continues, open your browser console and share the first red error with the developer.</small></div></main>;
  }
}
function AppRoot(){return <AppErrorBoundary><BrowserRouter><App/></BrowserRouter></AppErrorBoundary>;}
const rootElement = document.getElementById('root');
if (rootElement) {
  rootElement.querySelector('.seo-static-content')?.remove();
  createRoot(rootElement).render(<React.StrictMode><AppRoot/></React.StrictMode>);
  window.__BEEYONIX_APP_STARTED__ = true;
  if (window.__BEEYONIX_BOOT_TIMER__) window.clearTimeout(window.__BEEYONIX_BOOT_TIMER__);
} else {
  console.error('BeeYonix could not start: #root mount element is missing.');
}

