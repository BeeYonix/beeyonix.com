import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, ArrowUpRight, CheckCircle2, Clock3, ExternalLink,
  Mail, MessageCircle, Phone, Send, ShieldCheck
} from 'lucide-react';
import ContactForm from './ContactForm.jsx';
import './contact-page.css';
import { useDesktopMotionVideo } from './performance.js';

const PHONE = '6362638317';
const PHONE_INTL = '+916362638317';
const EMAIL = 'contact@beeyonix.com';
const WHATSAPP_URL = `https://wa.me/91${PHONE}`;
const LINKEDIN_URL = 'https://www.linkedin.com/company/beeyonix';
const INSTAGRAM_URL = 'https://www.instagram.com/bee.yonix?dlrf=MWczaGY5MGxscWRocQ==';
const CONTACT_URL = 'https://www.beeyonix.com/contact';
const CONTACT_DESCRIPTION = 'Contact BeeYonix about custom application development, website design and development, WordPress and Shopify websites, website maintenance, hosting and planned AI tools. Call, email or send a project enquiry.';

// Lucide React v1.x no longer exports social-network brand marks. Keep these
// small brand glyphs local so a missing third-party named export cannot stop
// the entire application's ESM module graph from loading.
function LinkedInMark({ size = 18 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM3.56 9h3.56v11.452H3.56z"/></svg>;
}

function InstagramMark({ size = 18 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none"/></svg>;
}

function Breadcrumb() {
  return <nav className="crumbs bx-contact-crumbs" aria-label="Breadcrumb">
    <Link to="/">Home</Link><i aria-hidden="true">/</i><span aria-current="page">Contact Us</span>
  </nav>;
}

function ContactHeroVisual() {
  return <div className="home-hero-viz contact-hero-viz" aria-label="BeeYonix contact pathways connected to custom apps, websites and planned AI tools">
    <div className="contact-orbit-board">
      <svg className="contact-orbit-svg" viewBox="0 0 604 500" aria-hidden="true">
        <defs>
          <radialGradient id="contactGoldGlow"><stop stopColor="#f8d900" stopOpacity=".36"/><stop offset="1" stopColor="#f8d900" stopOpacity="0"/></radialGradient>
          <linearGradient id="contactLink" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#ffe875" stopOpacity=".12"/><stop offset=".5" stopColor="#f4cd00" stopOpacity=".95"/><stop offset="1" stopColor="#fff" stopOpacity=".12"/></linearGradient>
        </defs>
        <circle cx="302" cy="246" r="192" fill="url(#contactGoldGlow)"/>
        <g className="contact-orbit-spin" fill="none" stroke="#f8d91b" strokeOpacity=".34">
          <circle cx="302" cy="246" r="170"/><circle cx="302" cy="246" r="204" strokeDasharray="3 10"/><circle cx="302" cy="246" r="124" strokeOpacity=".17"/>
        </g>
        <g fill="none" stroke="url(#contactLink)" strokeWidth="1.5" strokeDasharray="5 9" className="contact-orbit-flow">
          <path d="M302 246 L302 62"/><path d="M302 246 L91 143"/><path d="M302 246 L511 143"/><path d="M302 246 L92 333"/><path d="M302 246 L510 333"/><path d="M302 246 L302 426"/>
        </g>
        <g className="contact-orbit-pulses" fill="#ffe000"><circle cx="302" cy="62" r="4"/><circle cx="91" cy="143" r="4"/><circle cx="511" cy="143" r="4"/><circle cx="92" cy="333" r="4"/><circle cx="510" cy="333" r="4"/></g>
        <g fill="none" stroke="#ffdf35" strokeOpacity=".48" strokeWidth="1"><circle cx="91" cy="143" r="13"/><circle cx="511" cy="143" r="13"/><circle cx="92" cy="333" r="13"/><circle cx="510" cy="333" r="13"/></g>
        <g fill="#fff" opacity=".68"><circle cx="70" cy="75" r="1.6"/><circle cx="543" cy="250" r="1.8"/><circle cx="416" cy="70" r="1.5"/><circle cx="149" cy="421" r="1.7"/></g>
      </svg>
      <div className="contact-orbit-core">
        <div className="contact-core-mark"><img src="/assets/images/beeyonix-mark.webp" alt="" /></div>
        <b>BeeYonix</b>
        <small>Let's move your idea forward</small>
        <span className="contact-core-bars"><i/><i/><i/><i/><i/></span>
      </div>
      <div className="contact-node contact-node-top"><span/><div><b>Project enquiry</b><small>Start with the goal</small></div></div>
      <div className="contact-node contact-node-left"><span/><div><b>Custom apps</b><small>Built for your workflow</small></div></div>
      <div className="contact-node contact-node-right"><span/><div><b>Websites</b><small>Design · Develop · Launch</small></div></div>
      <div className="contact-node contact-node-bottom-left"><span/><div><b>Direct contact</b><small>Phone, email or WhatsApp</small></div></div>
      <div className="contact-node contact-node-bottom-right"><span/><div><b>AI products</b><small>Roadmap in progress</small></div></div>
    </div>
    <div className="home-viz-summary contact-hero-summary"><span className="summary-spark"><MessageCircle size={18}/></span><div><b>One clear next step</b><small>Tell us what you want to improve or build.</small></div></div>
  </div>;
}

function ContactSchema() {
  useEffect(() => {
    const id = 'beeyonix-contact-page-schema';
    const old = document.getElementById(id);
    if (old) old.remove();
    const script = document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': ['ContactPage', 'WebPage'],
          '@id': `${CONTACT_URL}#webpage`,
          url: CONTACT_URL,
          name: 'Contact BeeYonix | Custom Application & Website Development',
          description: CONTACT_DESCRIPTION,
          isPartOf: { '@id': 'https://www.beeyonix.com/#website' },
          about: { '@id': 'https://www.beeyonix.com/#organization' },
          mainEntity: { '@id': 'https://www.beeyonix.com/#organization' },
          breadcrumb: { '@id': `${CONTACT_URL}#breadcrumb` },
          inLanguage: 'en-IN'
        },
        {
          '@type': 'BreadcrumbList',
          '@id': `${CONTACT_URL}#breadcrumb`,
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.beeyonix.com/' },
            { '@type': 'ListItem', position: 2, name: 'Contact Us', item: CONTACT_URL }
          ]
        },
        {
          '@type': 'Organization',
          '@id': 'https://www.beeyonix.com/#organization',
          name: 'BeeYonix',
          url: 'https://www.beeyonix.com/',
          email: EMAIL,
          telephone: PHONE_INTL,
          sameAs: [LINKEDIN_URL, INSTAGRAM_URL],
          contactPoint: { '@id': `${CONTACT_URL}#contactpoint` }
        },
        {
          '@type': 'ContactPoint',
          '@id': `${CONTACT_URL}#contactpoint`,
          contactType: 'business enquiries',
          telephone: PHONE_INTL,
          email: EMAIL,
          url: CONTACT_URL,
          availableLanguage: ['English']
        }
      ]
    });
    document.head.appendChild(script);
    return () => script.remove();
  }, []);
  return null;
}

function ContactPage({ openEnquiry }) {
  const playHeroVideo = useDesktopMotionVideo();
  return <>
    <ContactSchema />
    <section className="home-hero bx-contact-hero" id="contact-top">
      {playHeroVideo && <video className="home-hero-video" autoPlay muted loop playsInline preload="none" aria-hidden="true" poster="/assets/images/beeyonix-hero-poster.webp">
        <source src="/assets/images/beeyonix-hero.mp4" type="video/mp4" />
      </video>}
      <div className="home-hero-shade" aria-hidden="true"/>
      <div className="home-hero-gridlines" aria-hidden="true"/>
      <div className="shell home-hero-grid bx-contact-hero-grid">
        <div className="home-hero-copy bx-contact-hero-copy">
          <Breadcrumb />
          <div className="eyebrow light"><span className="eyebrow-dot"/>CONTACT BEEYONIX · PROJECT ENQUIRIES</div>
          <h1>
            <span className="home-hero-line"><span>Let's talk about</span></span>
            <span className="home-hero-line"><span>your next digital</span></span>
            <span className="home-hero-line"><span className="contact-title-accent">project.</span></span>
          </h1>
          <p className="home-hero-sub">Tell us what you want to build, improve or simplify. From custom application development and business website design to WordPress, Shopify and practical AI product ideas, we'll help you work out a clear next step.</p>
          <div className="home-hero-actions">
            <a className="btn btn-primary" href="#contact-form">Send an Enquiry <ArrowRight size={17}/></a>
            <button className="btn btn-ghost" type="button" onClick={openEnquiry}>Talk to Our Experts <ArrowUpRight size={16}/></button>
          </div>
          <div className="contact-hero-proof" aria-label="BeeYonix project principles">
            <span><CheckCircle2 size={15}/> Clear scope</span>
            <span><CheckCircle2 size={15}/> Business-first thinking</span>
            <span><CheckCircle2 size={15}/> Practical next steps</span>
          </div>
        </div>
        <ContactHeroVisual />
      </div>
    </section>
    <div className="home-transition bx-contact-transition" aria-hidden="true"><div className="home-transition-slashes"/><div className="home-transition-globe"><i/><i/><i/><i/><i/></div></div>

    <section className="sec bx-contact-main" id="contact-form">
      <div className="shell contact-layout bx-contact-layout">
        <div className="rv">
          <div className="contact-side bx-contact-side">
            <div className="eyebrow"><span className="eyebrow-dot"/>GET IN TOUCH</div>
            <h2 className="sec-head">Start with a useful conversation.</h2>
            <p className="lead">You don't need a complete specification to reach out. Share the business goal, the challenge you're facing or the change you'd like to make. A short outline is enough to begin.</p>
            <h3 className="contact-channel-heading">Choose how you'd like to connect</h3>
            <div className="contact-methods bx-contact-methods">
              <a href={`tel:${PHONE_INTL}`}><span><Phone size={19}/></span><div><small>Call BeeYonix</small><b>+91 {PHONE}</b><em>Discuss your requirement directly</em></div><ArrowUpRight size={17}/></a>
              <a href={`mailto:${EMAIL}`}><span><Mail size={19}/></span><div><small>Email</small><b>{EMAIL}</b><em>Share a brief or project outline</em></div><ArrowUpRight size={17}/></a>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"><span><MessageCircle size={19}/></span><div><small>WhatsApp</small><b>Message BeeYonix</b><em>Start a conversation on WhatsApp</em></div><ArrowUpRight size={17}/></a>
            </div>
            <div className="contact-social-panel">
              <div><span className="social-panel-icon"><LinkedInMark size={18}/></span><div><b>Connect professionally</b><small>Follow company updates on LinkedIn.</small></div><a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="BeeYonix on LinkedIn"><ExternalLink size={16}/></a></div>
              <div><span className="social-panel-icon"><InstagramMark size={18}/></span><div><b>See what we're working on</b><small>Follow BeeYonix on Instagram.</small></div><a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="BeeYonix on Instagram"><ExternalLink size={16}/></a></div>
            </div>
            <div className="contact-note bx-contact-note"><ShieldCheck size={18}/><p><b>Share only what's needed.</b><span>Please don't submit passwords, payment details or highly sensitive information through the enquiry form.</span></p></div>
          </div>
        </div>
        <div className="rv">
          <div className="contact-form-card bx-contact-form-card">
            <div className="contact-form-heading">
              <div className="eyebrow"><span className="eyebrow-dot"/>PROJECT ENQUIRY</div>
              <h2>What would you like to work on?</h2>
              <p>Tell us a little about your project. Fields marked with an asterisk are required.</p>
            </div>
            <ContactForm />
            <div className="contact-form-foot"><span><ShieldCheck size={15}/> Your details are used to respond to your enquiry.</span><span><Clock3 size={15}/> No full brief required to get started.</span></div>
          </div>
        </div>
      </div>
    </section>

    <section className="sec mist bx-contact-next-section">
      <div className="shell bx-contact-next-shell">
        <div className="bx-contact-next-intro rv">
          <div className="eyebrow"><span className="eyebrow-dot"/>WHAT HAPPENS NEXT</div>
          <h2 className="sec-head">From first message to a clearer plan.</h2>
          <p className="lead">Good project delivery starts with shared context. The first conversation helps identify what matters before anyone rushes into tools or features.</p>
          <Link className="tlink" to="/work">Explore our delivery approach <ArrowRight size={16}/></Link>
        </div>
        <div className="contact-next-steps bx-contact-next-steps">
          <article className="rv"><span>01</span><div className="next-icon"><Send size={18}/></div><h3>Share the requirement</h3><p>Outline your goal, audience, challenge and any must-have features.</p></article>
          <article className="rv"><span>02</span><div className="next-icon"><MessageCircle size={18}/></div><h3>Clarify the scope</h3><p>Discuss the priorities, practical constraints and likely solution options.</p></article>
          <article className="rv"><span>03</span><div className="next-icon"><CheckCircle2 size={18}/></div><h3>Agree on next steps</h3><p>Work towards a clear scope and estimate before any project commitment.</p></article>
        </div>
      </div>
    </section>

    <section className="bx-contact-bottom-cta">
      <div className="bx-contact-cta-orbit" aria-hidden="true"><i/><i/><i/></div>
      <div className="shell bx-contact-bottom-inner rv">
        <div className="eyebrow light"><span className="eyebrow-dot"/>A SIMPLE PLACE TO START</div>
        <h2>Have a custom software or website idea?</h2>
        <p>Contact BeeYonix to discuss custom application development, website design and development, WordPress or Shopify work, maintenance and deployment, or an early idea you're still shaping.</p>
        <div className="bx-contact-bottom-actions">
          <a href={`mailto:${EMAIL}`} className="btn btn-primary">Email BeeYonix <ArrowUpRight size={16}/></a>
          <a href={WHATSAPP_URL} className="btn btn-ghost" target="_blank" rel="noopener noreferrer">Chat on WhatsApp <MessageCircle size={16}/></a>
        </div>
      </div>
    </section>
  </>;
}

export default ContactPage;
