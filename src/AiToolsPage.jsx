import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity, ArrowRight, ArrowUpRight, Bot, CalendarClock, Check,
  ChevronDown, CircleCheck, Clock3, FileSearch, MessageCircle,
  Network, Search, ShieldCheck, Sparkles, Workflow
} from 'lucide-react';
import './ai-tools-page.css';
import { useDesktopMotionVideo } from './performance.js';

const plannedProducts = [
  {
    number: '01',
    name: 'AI Lead Recovery & Receptionist',
    short: 'Respond to opportunity, not just the inbox.',
    description: 'A planned assistant concept to help businesses capture missed enquiries, organise lead context and make follow-up more consistent.',
    icon: MessageCircle,
    areas: ['Missed-enquiry follow-up', 'Lead capture and qualification', 'Conversation hand-off'],
    tone: 'gold',
  },
  {
    number: '02',
    name: 'AI Tender Intelligence',
    short: 'Make complex tender information easier to assess.',
    description: 'A planned research workflow for discovering relevant tenders, reviewing long documents and surfacing dates, requirements and questions for human review.',
    icon: Search,
    areas: ['Tender discovery and triage', 'Document summaries', 'Key dates and eligibility cues'],
    tone: 'slate',
  },
  {
    number: '03',
    name: 'AI Compliance / ISO OS',
    short: 'Bring recurring compliance work into clearer view.',
    description: 'A planned workspace concept for organising compliance tasks, evidence, reminders and audit-preparation activities without treating software as a substitute for expert judgement.',
    icon: ShieldCheck,
    areas: ['Evidence and record organisation', 'Action and review reminders', 'Audit-readiness visibility'],
    tone: 'gold',
  },
];

const processSteps = [
  { no: '01', title: 'Find the real friction', copy: 'Understand the repetitive task, missed hand-off or decision delay before choosing an AI approach.' },
  { no: '02', title: 'Validate the use case', copy: 'Check who will use it, what information it needs, what success would look like and where human review belongs.' },
  { no: '03', title: 'Design the workflow', copy: 'Map inputs, decisions, integrations, exception paths and the simplest useful product experience.' },
  { no: '04', title: 'Build with guardrails', copy: 'When a concept is approved, develop and test it in stages, with attention to privacy, usability and measurable outcomes.' },
];

const faqs = [
  {
    q: 'Are BeeYonix AI tools available to use today?',
    a: 'No. AI Lead Recovery / Receptionist, AI Tender Intelligence and AI Compliance / ISO OS are currently planned product concepts. They are not available for purchase or sign-up, and release dates have not been announced.',
  },
  {
    q: 'What kind of business problems are these AI tools intended to address?',
    a: 'The initial concepts focus on missed enquiries and follow-up, the time required to review tender information, and recurring compliance administration. Their scope will depend on customer discovery and validation.',
  },
  {
    q: 'Will the tools integrate with our existing software?',
    a: 'Potential integrations have not been finalised. Any future integrations would need to be evaluated against the selected use case, data access, security requirements and the systems a customer already uses.',
  },
  {
    q: 'Can I discuss an AI automation idea with BeeYonix now?',
    a: 'Yes. BeeYonix is accepting enquiries about business applications, websites and potential workflow problems. A discussion is exploratory and does not mean a planned AI product or feature is already committed.',
  },
];

function Eyebrow({ children, light = false }) {
  return <div className={`eyebrow${light ? ' light' : ''}`}><span className="eyebrow-dot" />{children}</div>;
}

function ProductNetwork() {
  return (
    <div className="ait-network" aria-label="Illustration of the three planned BeeYonix AI product concepts connected to a shared intelligence layer" role="img">
      <div className="ait-network-grid" />
      <svg className="ait-network-lines" viewBox="0 0 620 520" aria-hidden="true">
        <defs>
          <linearGradient id="ait-line" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffe65b" stopOpacity=".08" />
            <stop offset=".52" stopColor="#ffdb00" stopOpacity=".94" />
            <stop offset="1" stopColor="#ffffff" stopOpacity=".12" />
          </linearGradient>
          <radialGradient id="ait-glow"><stop stopColor="#f6d300" stopOpacity=".25" /><stop offset="1" stopColor="#f6d300" stopOpacity="0" /></radialGradient>
        </defs>
        <circle cx="310" cy="260" r="218" fill="url(#ait-glow)" />
        <g fill="none" stroke="url(#ait-line)" strokeWidth="1.5" strokeDasharray="6 9" className="ait-wire-flow">
          <path d="M310 258 C240 202 177 147 130 110" />
          <path d="M310 258 C386 195 442 147 490 118" />
          <path d="M310 258 C377 324 431 374 483 406" />
          <path d="M310 258 C244 324 191 369 125 409" />
          <path d="M310 258 L310 56" />
          <path d="M310 258 L310 476" />
        </g>
        <g fill="none" stroke="#f7dc26" strokeOpacity=".32">
          <circle cx="310" cy="258" r="130" />
          <circle cx="310" cy="258" r="173" strokeDasharray="3 9" className="ait-orbit" />
          <circle cx="310" cy="258" r="211" strokeOpacity=".17" />
        </g>
        <g fill="#ffdf00" className="ait-signal-dots">
          <circle cx="130" cy="110" r="4" /><circle cx="490" cy="118" r="4" />
          <circle cx="483" cy="406" r="4" /><circle cx="125" cy="409" r="4" />
          <circle cx="310" cy="56" r="4" /><circle cx="310" cy="476" r="4" />
        </g>
      </svg>
      <div className="ait-network-core">
        <span className="ait-core-icon"><img src="/assets/images/beeyonix-mark.webp" alt="" /></span>
        <b>BeeYonix <em>AI</em></b>
        <small>Product concepts</small>
        <span className="ait-core-state"><i /> ROADMAP STAGE</span>
      </div>
      <div className="ait-node ait-node-one"><span className="ait-node-icon"><MessageCircle size={17} /></span><span><b>Lead Recovery</b><small>Enquiry workflows</small></span></div>
      <div className="ait-node ait-node-two"><span className="ait-node-icon"><FileSearch size={17} /></span><span><b>Tender Intelligence</b><small>Research workflows</small></span></div>
      <div className="ait-node ait-node-three"><span className="ait-node-icon"><ShieldCheck size={17} /></span><span><b>Compliance OS</b><small>Evidence & reminders</small></span></div>
      <div className="ait-node ait-node-four"><span className="ait-node-icon"><Workflow size={17} /></span><span><b>Workflow Agents</b><small>Future exploration</small></span></div>
      <div className="ait-network-caption"><Activity size={15} /><span><b>Designed around business workflows</b><small>Concepts under evaluation · Not live products</small></span></div>
    </div>
  );
}

function ProductCard({ product, onDiscuss }) {
  const Icon = product.icon;
  return (
    <article className={`ait-product-card ${product.tone}`}>
      <div className="ait-product-top"><span className="ait-product-icon"><Icon size={22} strokeWidth={1.8} /></span><span className="ait-status"><i /> Planned concept</span></div>
      <div className="ait-product-number">CONCEPT {product.number}</div>
      <h3>{product.name}</h3>
      <h4>{product.short}</h4>
      <p>{product.description}</p>
      <div className="ait-product-exploring"><span>AREAS BEING EXPLORED</span>{product.areas.map(area => <div key={area}><Check size={14} />{area}</div>)}</div>
      <button className="ait-product-link" type="button" onClick={onDiscuss}>Discuss a use case <ArrowUpRight size={16} /></button>
    </article>
  );
}

function FAQItem({ item, index, open, onToggle }) {
  const answerId = `ait-faq-${index}`;
  return (
    <div className={`ait-faq-item${open ? ' is-open' : ''}`}>
      <h3><button type="button" aria-expanded={open} aria-controls={answerId} onClick={onToggle}><span>{item.q}</span><span className="ait-faq-toggle"><ChevronDown size={18} /></span></button></h3>
      <div className="ait-faq-answer" id={answerId} hidden={!open}><p>{item.a}</p></div>
    </div>
  );
}

export default function AiToolsPage({ openEnquiry }) {
  const playHeroVideo = useDesktopMotionVideo();
  const [openFaq, setOpenFaq] = useState(0);
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': 'https://www.beeyonix.com/ai-tools#webpage',
        url: 'https://www.beeyonix.com/ai-tools',
        name: 'AI Tools for Business Automation | BeeYonix Roadmap',
        description: 'Explore BeeYonix planned AI product concepts for lead recovery and reception, tender intelligence, and compliance workflows.',
        isPartOf: { '@id': 'https://www.beeyonix.com/#website' },
        about: { '@id': 'https://www.beeyonix.com/#organization' },
        inLanguage: 'en-IN',
      },
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://www.beeyonix.com/ai-tools#breadcrumb',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.beeyonix.com/' },
          { '@type': 'ListItem', position: 2, name: 'AI Tools', item: 'https://www.beeyonix.com/ai-tools' },
        ],
      },
      {
        '@type': 'ItemList',
        '@id': 'https://www.beeyonix.com/ai-tools#planned-concepts',
        name: 'BeeYonix planned AI product concepts',
        description: 'Concepts in planning, not currently available software products.',
        itemListOrder: 'https://schema.org/ItemListOrderAscending',
        numberOfItems: plannedProducts.length,
        itemListElement: plannedProducts.map((product, index) => ({
          '@type': 'ListItem', position: index + 1, name: product.name,
          description: product.description,
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': 'https://www.beeyonix.com/ai-tools#faq',
        mainEntity: faqs.map(item => ({
          '@type': 'Question', name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
      },
    ],
  };

  return (
    <div className="ait-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <section className="ait-hero" aria-labelledby="ait-hero-title">
        {playHeroVideo && <video className="ait-hero-video" autoPlay muted loop playsInline preload="none" poster="/assets/images/beeyonix-hero-poster.webp" aria-hidden="true">
          <source src="/assets/images/beeyonix-hero.mp4" type="video/mp4" />
        </video>}
        <div className="ait-hero-shade" />
        <div className="ait-hero-gridlines" />
        <div className="shell ait-hero-inner">
          <div className="ait-hero-copy">
            <nav className="ait-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><span>/</span><span aria-current="page">AI Tools</span></nav>
            <Eyebrow light>BEEYONIX LABS · STAGE 2 ROADMAP</Eyebrow>
            <h1 id="ait-hero-title">AI tools for business automation, <span>built around real work.</span></h1>
            <p className="ait-hero-sub">BeeYonix is shaping practical AI product concepts for missed enquiries, tender research and compliance workflows, starting with real business problems rather than technology for its own sake.</p>
            <div className="ait-hero-actions">
              <a className="btn btn-primary" href="#planned-products">Explore planned AI tools <ArrowRight size={17} /></a>
              <button className="btn btn-ghost" type="button" onClick={openEnquiry}>Discuss a use case <ArrowUpRight size={17} /></button>
            </div>
            <div className="ait-hero-points"><span><Check size={14} /> Problem-first thinking</span><span><Check size={14} /> Human review considered</span><span><Check size={14} /> Roadmap stated clearly</span></div>
            <div className="ait-hero-note"><Clock3 size={16} /><p><b>Currently in planning</b><span>These are concepts under evaluation, not live products. Features, pricing and release dates are not final.</span></p></div>
          </div>
          <div className="ait-hero-visual"><ProductNetwork /></div>
        </div>
        <a className="ait-scroll-cue" href="#planned-products" aria-label="Scroll to planned AI products"><span />Explore the roadmap</a>
      </section>

      <div className="ait-status-strip" aria-label="Current product stage">
        <div className="shell ait-status-strip-inner"><span><i /> Product stage: concept validation</span><span>01 <b>Identify</b></span><span>02 <b>Validate</b></span><span>03 <b>Prototype</b></span><span>04 <b>Release when ready</b></span></div>
      </div>

      <section className="sec ait-intro-section" id="planned-products">
        <div className="shell">
          <div className="ait-section-head rv"><div><Eyebrow>THREE INITIAL CONCEPTS</Eyebrow><h2 className="sec-head">AI software concepts focused on high-friction business tasks.</h2></div><div><p className="lead">The first shortlist looks at problems that can be repetitive, time-sensitive or difficult to track. Each idea needs customer validation before its scope or release is confirmed.</p><span className="ait-mini-label"><Sparkles size={15} /> Planned product initiative · Stage 2</span></div></div>
          <div className="ait-product-grid">{plannedProducts.map(product => <div className="rv" key={product.number}><ProductCard product={product} onDiscuss={openEnquiry} /></div>)}</div>
          <p className="ait-caveat"><CircleCheck size={17} /> Feature lists on this page are exploration areas only. They are not a promise that a feature exists or will be included in a future release.</p>
        </div>
      </section>

      <section className="ait-intelligence-section">
        <div className="shell ait-intelligence-grid">
          <div className="rv"><Eyebrow light>AI WITH A PURPOSE</Eyebrow><h2>Useful automation starts with a better-defined problem.</h2><p>AI business automation can help organise information, support first responses and make recurring workflows easier to manage. The right approach depends on the process, data, risk and people involved.</p><div className="ait-dark-tags"><span>Business process automation</span><span>AI assistants</span><span>Document intelligence</span><span>Lead follow-up</span><span>Compliance workflows</span><span>Human-in-the-loop review</span></div><Link className="ait-text-link" to="/work">How BeeYonix approaches delivery <ArrowRight size={16} /></Link></div>
          <div className="rv"><div className="ait-flow-card"><div className="ait-flow-top"><span className="ait-live-dot" />ILLUSTRATIVE WORKFLOW <span>NOT A LIVE PRODUCT</span></div><div className="ait-flow-stage ait-flow-input"><span><Network size={18} /></span><div><b>Business inputs</b><small>Enquiries · Documents · Tasks</small></div></div><div className="ait-flow-connector"><span /><span /><span /></div><div className="ait-flow-stage ait-flow-core"><span><Bot size={20} /></span><div><b>AI-assisted workflow</b><small>Organise · Summarise · Suggest</small></div><Sparkles size={18} /></div><div className="ait-flow-connector"><span /><span /><span /></div><div className="ait-flow-results"><div><Check size={15} /><span><b>Clearer next steps</b><small>For a person to review</small></span></div><div><Check size={15} /><span><b>Visible follow-up</b><small>Less context lost between tasks</small></span></div></div><div className="ait-flow-footer"><ShieldCheck size={15} /><span>Controls and human review are part of the design conversation.</span></div></div></div>
        </div>
      </section>

      <section className="sec ait-process-section">
        <div className="shell">
          <div className="ait-section-head rv"><div><Eyebrow>FROM IDEA TO PRODUCT</Eyebrow><h2 className="sec-head">A deliberate path from use case to useful software.</h2></div><p className="lead">The roadmap should progress through validation and testing rather than jumping straight from an idea to a launch promise.</p></div>
          <div className="ait-process-grid">{processSteps.map((step, index) => <div className="ait-process-step rv" key={step.no}><div className="ait-process-no">{step.no}</div><div className="ait-process-rule"><span /><i /></div><h3>{step.title}</h3><p>{step.copy}</p>{index < processSteps.length - 1 && <ArrowRight className="ait-process-arrow" size={18} />}</div>)}</div>
        </div>
      </section>

      <section className="sec ait-future-section">
        <div className="shell ait-future-grid">
          <div className="rv"><Eyebrow>FUTURE AREAS TO EVALUATE</Eyebrow><h2 className="sec-head">A wider automation horizon, when the need is clear.</h2><p className="lead">Other ideas recorded for future evaluation may include workflow agents, single- and multi-agent systems, WhatsApp automation, AI video generation, repetitive-task automation and social-content workflows.</p><Link className="ait-inline-link" to="/roadmap">View the full product roadmap <ArrowRight size={16} /></Link></div>
          <div className="ait-future-matrix rv"><div><Workflow size={18} /><span><b>Workflow agents</b><small>Task orchestration concepts</small></span><em>Exploring</em></div><div><MessageCircle size={18} /><span><b>WhatsApp automation</b><small>Conversation workflows</small></span><em>Exploring</em></div><div><Sparkles size={18} /><span><b>AI content workflows</b><small>Video and social concepts</small></span><em>Exploring</em></div><div><CalendarClock size={18} /><span><b>Repetitive task automation</b><small>Recurring work patterns</small></span><em>Exploring</em></div></div>
        </div>
      </section>

      <section className="sec ait-faq-section">
        <div className="shell ait-faq-layout"><div className="rv"><Eyebrow>AI TOOLS FAQ</Eyebrow><h2 className="sec-head">Questions worth answering before the build.</h2><p className="lead">Clear expectations matter when a product is still on the roadmap.</p><button className="btn btn-primary ait-faq-cta" type="button" onClick={openEnquiry}>Discuss your use case <ArrowRight size={16} /></button></div><div className="ait-faq-list rv">{faqs.map((item, index) => <FAQItem key={item.q} item={item} index={index} open={openFaq === index} onToggle={() => setOpenFaq(openFaq === index ? -1 : index)} />)}</div></div>
      </section>

      <section className="ait-final-cta"><div className="shell ait-final-inner"><div className="ait-final-orbit" aria-hidden="true"><span /><span /><span /></div><div className="ait-final-copy"><Eyebrow light>HAVE A WORKFLOW IN MIND?</Eyebrow><h2>Start with the problem. Explore the right next step.</h2><p>Tell BeeYonix about a recurring business task or a digital project. We can discuss the use case and whether it belongs in a client project or a future product conversation.</p><div className="ait-hero-actions"><button className="btn btn-primary" type="button" onClick={openEnquiry}>Share a use case <ArrowRight size={17} /></button><Link className="btn btn-ghost" to="/services">Explore current services <ArrowUpRight size={17} /></Link></div></div><div className="ait-final-side"><span className="ait-final-icon"><Bot size={25} /></span><b>BeeYonix Labs</b><small>Planned AI product ecosystem</small><span className="ait-final-status"><i /> Roadmap in progress</span></div></div></section>
    </div>
  );
}
