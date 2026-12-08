import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, BrainCircuit,
  Check, CheckCircle2, ChevronRight, ClipboardCheck, Code2, Compass,
  Cpu, Eye, Flag, Gauge, Globe2, Layers3, Lightbulb, Mail, MessageCircle,
  Network, Phone, Rocket, Search, ShieldCheck, Sparkles, Target, Workflow,
  Wrench, Zap
} from 'lucide-react';
import './about-page.css';

const PHONE = '6362638317';
const EMAIL = 'contact@beeyonix.com';
const PHONE_HREF = 'tel:+916362638317';
const WHATSAPP_URL = 'https://wa.me/916362638317';
const LINKEDIN_URL = 'https://www.linkedin.com/company/beeyonix';
const INSTAGRAM_URL = 'https://www.instagram.com/bee.yonix?dlrf=MWczaGY5MGxscWRocQ==';

const capabilityItems = [
  'Custom applications', 'Website design & development', 'WordPress & Shopify',
  'Maintenance & optimisation', 'Hosting & deployment', 'AI tools in development'
];

const principles = [
  { icon: Search, title: 'Business-first discovery', text: 'We begin by understanding the people, process and problem, not by pushing a preselected tool.' },
  { icon: Network, title: 'Connected thinking', text: 'Design, application logic, integrations and deployment are considered as parts of one solution.' },
  { icon: Target, title: 'Purposeful design', text: 'Each page, screen and interaction should make a task clearer or help someone move forward.' },
  { icon: ClipboardCheck, title: 'Honest scope', text: 'Requirements, assumptions, inclusions and open questions should be visible before delivery begins.' },
  { icon: Layers3, title: 'Phased delivery', text: 'Start with the important foundation, test it in context, and expand when the next step makes sense.' },
  { icon: HeadsetIcon, title: 'Care beyond launch', text: 'A release is a milestone. Fixes, updates and the next iteration deserve a plan too.' },
];

function HeadsetIcon(props) {
  return <MessageCircle {...props} />;
}

const reasons = [
  { icon: Compass, title: 'We understand before we build', text: 'A useful solution starts with your goals, constraints and real-world workflow.' },
  { icon: Code2, title: 'Made around your requirements', text: 'Custom software and websites should fit the business instead of forcing the business into a template.' },
  { icon: Gauge, title: 'Clarity over complexity', text: 'We focus on understandable interfaces, sensible scope and maintainable implementation.' },
  { icon: Workflow, title: 'A joined-up approach', text: 'Design, development and launch planning are considered together from the start.' },
  { icon: ShieldCheck, title: 'Transparent communication', text: 'You should know what is being built, why it matters and what decisions remain.' },
  { icon: Rocket, title: 'Built for the next step', text: 'We plan a realistic first release while keeping future improvements in view.' },
];

const steps = [
  { n: '01', label: 'DISCOVERY', title: 'Understand the real need', icon: Search, text: 'We discuss the goal, audience, existing workflow, constraints and what success should look like.', outputs: ['Goals & requirements', 'Audience and user needs', 'Open questions'] },
  { n: '02', label: 'PLAN & DESIGN', title: 'Shape a clear approach', icon: Lightbulb, text: 'We align the scope, page or product structure, key interactions, platform and delivery priorities.', outputs: ['Scope and priorities', 'User flow and visual direction', 'Delivery plan'] },
  { n: '03', label: 'BUILD & TEST', title: 'Develop with care', icon: Code2, text: 'We create the agreed solution, check responsive behavior and test the key user journeys before launch.', outputs: ['Development and integration', 'Responsive and functional checks', 'Launch preparation'] },
  { n: '04', label: 'LAUNCH & IMPROVE', title: 'Move forward with confidence', icon: Rocket, text: 'We support deployment, review the release and identify practical improvements based on what comes next.', outputs: ['Deployment support', 'Handover and next steps', 'Maintenance options'] },
];

const productIdeas = [
  { icon: MessageCircle, title: 'AI Lead Recovery / Receptionist', text: 'A planned concept for missed-enquiry response, lead qualification and consistent follow-up.' },
  { icon: Search, title: 'AI Tender Intelligence', text: 'A planned concept for tender discovery, document summaries, eligibility cues and deadline visibility.' },
  { icon: ShieldCheck, title: 'AI Compliance / ISO OS', text: 'A planned concept for compliance records, reminders, evidence management and audit-readiness workflows.' },
];

function Eyebrow({ children, light = false }) {
  return <div className={`ab-eyebrow${light ? ' is-light' : ''}`}><span aria-hidden="true" />{children}</div>;
}

function Breadcrumb() {
  return <nav className="ab-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">About Us</span></nav>;
}

function HeroNetwork() {
  return <div className="ab-hero-art" role="img" aria-label="BeeYonix connects custom applications, websites, and planned AI products through a purposeful digital delivery process.">
    <div className="ab-art-halo" />
    <svg className="ab-network-svg" viewBox="0 0 620 500" aria-hidden="true">
      <defs>
        <radialGradient id="abGlow"><stop stopColor="#ffdf00" stopOpacity=".36"/><stop offset="1" stopColor="#ffdf00" stopOpacity="0"/></radialGradient>
        <linearGradient id="abLine" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff1a0" stopOpacity=".05"/><stop offset=".5" stopColor="#ffdc00" stopOpacity=".9"/><stop offset="1" stopColor="#fff" stopOpacity=".08"/></linearGradient>
      </defs>
      <circle cx="310" cy="250" r="225" fill="url(#abGlow)" />
      <g className="ab-art-orbits" fill="none" stroke="#ffdf00" strokeOpacity=".32"><circle cx="310" cy="250" r="148"/><circle cx="310" cy="250" r="190" strokeDasharray="3 10"/><circle cx="310" cy="250" r="220" strokeDasharray="2 13"/></g>
      <g className="ab-art-flow" fill="none" stroke="url(#abLine)" strokeWidth="1.5" strokeDasharray="5 9">
        <path d="M310 250 L120 100 L65 135"/><path d="M310 250 L490 90 L552 133"/><path d="M310 250 L510 370 L555 330"/><path d="M310 250 L125 390 L68 350"/><path d="M310 250 L310 39"/><path d="M310 250 L315 460"/>
      </g>
      <g className="ab-art-points" fill="#ffdf00"><circle cx="120" cy="100" r="4"/><circle cx="490" cy="90" r="4"/><circle cx="510" cy="370" r="4"/><circle cx="125" cy="390" r="4"/><circle cx="310" cy="39" r="4"/></g>
      <g transform="translate(310 250)"><circle r="91" fill="#0a1019" fillOpacity=".74" stroke="#ffdf00" strokeOpacity=".28"/><circle r="75" fill="none" stroke="#fff" strokeOpacity=".12"/><circle r="108" fill="none" stroke="#ffdf00" strokeOpacity=".17" strokeDasharray="3 7"/></g>
    </svg>
    <div className="ab-art-core"><img src="/assets/images/beeyonix-mark.webp" width="110" height="110" alt=""/><span>BUILT WITH PURPOSE</span></div>
    <div className="ab-art-chip chip-one"><span className="ab-chip-dot"/><div><b>Custom apps</b><small>Built around your workflow</small></div></div>
    <div className="ab-art-chip chip-two"><span className="ab-chip-dot"/><div><b>Web experiences</b><small>Design · Develop · Launch</small></div></div>
    <div className="ab-art-chip chip-three"><span className="ab-chip-dot"/><div><b>AI product roadmap</b><small>Planned for the next stage</small></div></div>
    <div className="ab-art-chip chip-four"><span className="ab-chip-dot"/><div><b>Connected delivery</b><small>One clear process</small></div></div>
    <div className="ab-art-caption"><Zap size={16}/><span>From requirement to release</span><i /></div>
  </div>;
}

function ProductVisual() {
  return <div className="ab-product-visual" aria-label="Illustration of a business application dashboard" role="img">
    <div className="ab-product-orbit orbit-a"/><div className="ab-product-orbit orbit-b"/>
    <div className="ab-product-window">
      <div className="ab-window-top"><div className="ab-window-brand"><span className="ab-window-mark">B</span><span>Business workspace<small>PROJECT OVERVIEW</small></span></div><div className="ab-window-dots"><i/><i/><i/></div></div>
      <div className="ab-window-body">
        <div className="ab-window-sidebar"><span className="selected"><Layers3 size={14}/></span><span><Gauge size={14}/></span><span><Workflow size={14}/></span><span><ClipboardCheck size={14}/></span></div>
        <div className="ab-window-content"><div className="ab-window-title"><span><small>OVERVIEW</small><b>Work that moves forward</b></span><span className="ab-window-status"><i/> In progress</span></div>
          <div className="ab-window-metrics"><div><small>Requirements</small><b>Clarity first</b><span className="ab-metric-line line-one"/></div><div><small>Delivery</small><b>Built in stages</b><span className="ab-metric-line line-two"/></div></div>
          <div className="ab-window-chart"><div className="ab-chart-label"><b>Progress at a glance</b><small>Illustrative interface</small></div><div className="ab-bars">{[26,42,34,56,45,71,61,83,74,92,80,100].map((height,index)=><i key={index} style={{'--bar-height':`${height}%`,'--bar-delay':`${index*55}ms`}}/>)}</div></div>
        </div>
      </div>
    </div>
    <div className="ab-float-card float-top"><span><CheckCircle2 size={17}/></span><div><b>Clear milestones</b><small>Know what comes next</small></div></div>
    <div className="ab-float-card float-bottom"><span><Sparkles size={17}/></span><div><b>Purposeful by design</b><small>Made around the real need</small></div></div>
  </div>;
}

function AboutSchema() {
  useEffect(() => {
    const script = document.createElement('script');
    script.id = 'beeyonix-about-schema';
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: 'About BeeYonix',
      url: 'https://www.beeyonix.com/about',
      description: 'Learn about BeeYonix, its custom application and website development services, working principles, and planned AI product roadmap.',
      isPartOf: { '@type': 'WebSite', name: 'BeeYonix', url: 'https://www.beeyonix.com/' },
      mainEntity: {
        '@type': 'Organization',
        name: 'BeeYonix',
        url: 'https://www.beeyonix.com/',
        logo: 'https://www.beeyonix.com/assets/images/beeyonix-logo-transparent.webp',
        email: EMAIL,
        telephone: '+91-6362638317',
        sameAs: [LINKEDIN_URL, INSTAGRAM_URL]
      },
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.beeyonix.com/' },
          { '@type': 'ListItem', position: 2, name: 'About Us', item: 'https://www.beeyonix.com/about' }
        ]
      }
    });
    document.head.appendChild(script);
    return () => script.remove();
  }, []);
  return null;
}

function AboutCTA({ openEnquiry }) {
  return <section className="ab-final-cta">
    <div className="ab-cta-grid" aria-hidden="true"><span/><span/><span/><span/><span/><span/><span/><span/><span/></div>
    <div className="shell ab-final-inner rv">
      <div className="ab-cta-orbit" aria-hidden="true"><span/><span/><span/></div>
      <Eyebrow light>LET'S BUILD THE RIGHT THING</Eyebrow>
      <h2>Have a business problem or an idea worth building?</h2>
      <p>Tell us what you’re trying to achieve. We’ll help you clarify the requirement and find a practical next step.</p>
      <div className="ab-final-actions"><button type="button" className="ab-btn ab-btn-primary" onClick={openEnquiry}>Talk to Our Experts <ArrowRight size={17}/></button><Link className="ab-btn ab-btn-outline" to="/services">Explore services <ChevronRight size={17}/></Link></div>
      <div className="ab-social-contact" aria-label="BeeYonix contact details and social profiles">
        <a href={`mailto:${EMAIL}`}><Mail size={16}/><span>{EMAIL}</span></a>
        <a href={PHONE_HREF}><Phone size={16}/><span>+91 {PHONE}</span></a>
        <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer"><Globe2 size={16}/><span>LinkedIn</span><ArrowUpRight size={13}/></a>
        <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer"><Sparkles size={16}/><span>Instagram</span><ArrowUpRight size={13}/></a>
      </div>
    </div>
  </section>;
}

export default function AboutPage({ openEnquiry }) {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const process = document.querySelector('.ab-process');
    if (!process || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          process.classList.add('is-visible');
          observer.unobserve(process);
        }
      });
    }, { threshold: 0.2 });
    observer.observe(process);
    return () => observer.disconnect();
  }, []);

  return <>
    <AboutSchema />
    <section className="ab-hero">
      <div className="ab-hero-mesh" aria-hidden="true"/><div className="ab-hero-glow glow-left" aria-hidden="true"/><div className="ab-hero-glow glow-right" aria-hidden="true"/>
      <div className="shell ab-hero-grid">
        <div className="ab-hero-copy rv">
          <Breadcrumb />
          <Eyebrow light>THE BEEYONIX STORY</Eyebrow>
          <h1>We start with the business. <em>Then build what comes next.</em></h1>
          <p className="ab-hero-sub">BeeYonix designs and develops custom applications and websites around real business requirements, with a longer-term plan to create practical AI tools of our own.</p>
          <div className="ab-hero-actions"><Link className="ab-btn ab-btn-primary" to="/services">Explore our services <ArrowRight size={17}/></Link><button type="button" className="ab-btn ab-btn-ghost" onClick={openEnquiry}>Talk to our experts <ArrowUpRight size={16}/></button></div>
          <div className="ab-hero-proof"><span><Check size={14}/> Business-first thinking</span><span><Check size={14}/> Clear scope</span><span><Check size={14}/> Built in phases</span></div>
        </div>
        <div className="ab-hero-visual rv"><HeroNetwork /></div>
      </div>
      <div className="ab-hero-bottom"><div className="shell"><span><i/> PURPOSEFUL DIGITAL WORK</span><span>From client solutions today to in-house products tomorrow <ArrowRight size={14}/></span></div></div>
    </section>

    <section className="ab-capability-band" aria-label="BeeYonix capabilities">
      <div className="shell ab-band-heading rv"><Eyebrow>OUR FOCUS</Eyebrow><p>Digital work, built around real requirements.</p></div>
      <div className="ab-marquee rv" aria-label={capabilityItems.join(', ')}><div className="ab-marquee-track">{[...capabilityItems, ...capabilityItems].map((item,index)=><span key={`${item}-${index}`}><i aria-hidden="true"/>{item}</span>)}</div></div>
    </section>

    <section className="ab-section" id="about-beeyonix">
      <div className="shell ab-intro-grid">
        <div className="rv"><Eyebrow>ABOUT BEEYONIX</Eyebrow><h2 className="ab-section-title">Technology should solve a problem, not create another one.</h2><p className="ab-lead">BeeYonix brings client-focused design and development together with a longer-term plan to create in-house software and AI tools.</p><p className="ab-body-copy">The first stage focuses on delivering practical digital solutions for clients: custom applications, company websites, low-code builds, maintenance and deployment support. The next stage is about using what we learn to shape our own product ecosystem, one useful problem at a time.</p>
          <ul className="ab-check-list"><li><span><Check size={14}/></span> Solutions shaped around the requirement</li><li><span><Check size={14}/></span> A clear, collaborative delivery process</li><li><span><Check size={14}/></span> A realistic path from first release to future improvements</li><li><span><Check size={14}/></span> Honest distinction between current services and planned products</li></ul>
          <Link to="/work" className="ab-text-link">See how we work <ArrowRight size={16}/></Link>
        </div>
        <div className="rv"><ProductVisual /></div>
      </div>
    </section>

    <section className="ab-section ab-section-soft" id="vision-mission">
      <div className="shell">
        <div className="ab-center-intro rv"><Eyebrow>VISION & MISSION</Eyebrow><h2 className="ab-section-title">Clear intent. Practical execution.</h2><p className="ab-lead">An ambition for the future, grounded in useful work today.</p></div>
        <div className="ab-vm-grid">
          <article className="ab-vm-card rv"><div className="ab-vm-icon"><Eye size={23}/></div><span className="ab-card-kicker">OUR VISION</span><h3>Build digital tools people can rely on.</h3><p>Grow BeeYonix into a technology brand known for thoughtful software, useful business applications and AI products that address real operational challenges.</p><div className="ab-vm-decoration" aria-hidden="true"><span/><span/><span/></div></article>
          <article className="ab-vm-card featured rv"><div className="ab-vm-icon"><Flag size={23}/></div><span className="ab-card-kicker">OUR MISSION</span><h3>Make the next step clearer.</h3><p>Help clients turn requirements into dependable digital experiences, while building the knowledge and foundations needed for future in-house products.</p><div className="ab-vm-decoration" aria-hidden="true"><span/><span/><span/></div></article>
        </div>
      </div>
    </section>

    <section className="ab-section" id="how-we-work">
      <div className="shell">
        <div className="ab-section-heading rv"><Eyebrow>HOW WE WORK</Eyebrow><h2 className="ab-section-title">A thoughtful process makes better work possible.</h2><p className="ab-lead">The details change from project to project. The principles behind the work stay consistent.</p></div>
        <div className="ab-principle-grid">{principles.map((item,index)=>{const Icon=item.icon;return <article key={item.title} className={`ab-principle-card rv ${index===0?'featured':''}`}><div className="ab-principle-top"><span className="ab-principle-number">0{index+1}</span><span className="ab-principle-icon"><Icon size={21}/></span></div><h3>{item.title}</h3><p>{item.text}</p><span className="ab-card-arrow" aria-hidden="true"><ArrowUpRight size={16}/></span></article>;})}</div>
      </div>
    </section>

    <section className="ab-section ab-why" id="why-beeyonix">
      <div className="shell">
        <div className="ab-section-heading rv"><Eyebrow light>WHY BEEYONIX</Eyebrow><h2 className="ab-section-title">A partner for the work behind the screen.</h2><p className="ab-lead">Good delivery is more than a polished interface. It is the thinking, communication and care that support it.</p></div>
        <div className="ab-reason-grid">{reasons.map((item,index)=>{const Icon=item.icon;return <article className="ab-reason-card rv" key={item.title}><div className="ab-reason-top"><span>0{index+1}</span><Icon size={20}/></div><h3>{item.title}</h3><p>{item.text}</p></article>;})}</div>
        <div className="ab-why-foot rv"><span className="ab-why-pulse"/><p>Our approach is intentionally practical: understand the need, agree the scope, build carefully, and keep the next step visible.</p></div>
      </div>
    </section>

    <section className="ab-section" id="the-bee-concept">
      <div className="shell ab-brand-story">
        <div className="ab-honey-visual rv" aria-hidden="true"><div className="ab-honey-grid">{Array.from({length:19},(_,index)=><span key={index} className={`hex hex-${index+1}`}/>)}</div><div className="ab-honey-center"><img src="/assets/images/beeyonix-mark.webp" alt=""/><span>FOCUS · CONNECTION · PROGRESS</span></div><div className="ab-honey-orbit"/></div>
        <div className="rv"><Eyebrow>THE IDEA BEHIND THE NAME</Eyebrow><h2 className="ab-section-title">A little like a bee: purposeful, connected, always building.</h2><p className="ab-lead">The BeeYonix name draws inspiration from the honey bee, a symbol of focus, coordinated effort and steady progress.</p><p className="ab-body-copy">That idea shapes the brand and how we approach digital work. Every part of a solution should have a purpose. The pieces should work together. And the result should give a business a useful foundation to build on.</p><div className="ab-brand-pill-row"><span><Target size={15}/> Purpose</span><span><Network size={15}/> Connection</span><span><Rocket size={15}/> Progress</span></div></div>
      </div>
    </section>

    <section className="ab-section ab-direction" id="our-direction">
      <div className="shell">
        <div className="ab-direction-intro rv"><Eyebrow light>OUR DIRECTION</Eyebrow><h2 className="ab-section-title">Build for clients today. Build our product ecosystem next.</h2><p className="ab-lead">BeeYonix is planned in stages. Stage 1 builds delivery experience through client work; Stage 2 develops selected in-house applications and AI tools. The product ideas below are concepts in the roadmap, not products advertised as currently available.</p></div>
        <div className="ab-stage-grid">
          <article className="ab-stage-card current rv"><div className="ab-stage-top"><span>STAGE 01</span><span className="ab-status"><i/> Current focus</span></div><h3>Client services & delivery</h3><p>Deliver useful digital solutions, establish a repeatable process and learn from real requirements.</p><div className="ab-stage-tags"><span>Custom applications</span><span>Website design & development</span><span>WordPress & Shopify</span><span>Maintenance</span><span>Hosting & deployment</span></div><Link to="/services" className="ab-text-link">Explore Stage 1 services <ArrowRight size={15}/></Link></article>
          <article className="ab-stage-card planned rv"><div className="ab-stage-top"><span>STAGE 02</span><span className="ab-status planned-status"><i/> Planned</span></div><h3>In-house software & AI tools</h3><p>Explore focused products based on recurring business problems, beginning with these high-priority concepts.</p><div className="ab-product-ideas">{productIdeas.map((item,index)=>{const Icon=item.icon;return <div key={item.title}><span className="ab-product-idea-icon"><Icon size={17}/></span><div><b>{item.title}</b><small>{item.text}</small></div><span className="ab-plan-badge">Planned</span></div>;})}</div><Link to="/roadmap" className="ab-text-link">View the product roadmap <ArrowRight size={15}/></Link></article>
        </div>
        <blockquote className="ab-direction-quote rv"><span aria-hidden="true">“</span><p>Our ambition is to make technology useful now while creating the foundations for what comes next, one clear requirement, one thoughtful build and one stage at a time.</p></blockquote>
      </div>
    </section>

    <section className="ab-section" id="our-process">
      <div className="shell">
        <div className="ab-section-heading rv"><Eyebrow>FROM IDEA TO DELIVERY</Eyebrow><h2 className="ab-section-title">A clear process for turning requirements into reality.</h2><p className="ab-lead">Every project has its own details, but the journey should never feel like a black box.</p></div>
        <div className="ab-process rv">
          <div className="ab-timeline-line"><span style={{'--timeline-progress':`${(activeStep/(steps.length-1))*100}%`}}/></div>
          <div className="ab-timeline-tabs" role="tablist" aria-label="Project delivery stages">{steps.map((step,index)=>{const Icon=step.icon;return <button key={step.n} role="tab" aria-selected={activeStep===index} aria-controls={`ab-step-panel-${index}`} id={`ab-step-tab-${index}`} className={`ab-timeline-tab ${activeStep===index?'active':''}`} onClick={()=>setActiveStep(index)}><span className="ab-timeline-marker"><Icon size={18}/></span><small>{step.n} · {step.label}</small><b>{step.title}</b></button>;})}</div>
          <div className="ab-step-panel" role="tabpanel" id={`ab-step-panel-${activeStep}`} aria-labelledby={`ab-step-tab-${activeStep}`} key={activeStep}><div className="ab-step-panel-number">{steps[activeStep].n}</div><div className="ab-step-panel-copy"><span>{steps[activeStep].label}</span><h3>{steps[activeStep].title}</h3><p>{steps[activeStep].text}</p><ul>{steps[activeStep].outputs.map(output=><li key={output}><CheckCircle2 size={15}/>{output}</li>)}</ul></div><div className="ab-step-panel-visual"><div className="ab-step-rings"><span/><span/><span/></div><div className="ab-step-icon">{React.createElement(steps[activeStep].icon,{size:32})}</div><span className="ab-step-visual-caption">STEP {steps[activeStep].n} / 04</span></div></div>
        </div>
      </div>
    </section>

    <section className="ab-section ab-section-soft" id="technology-fit">
      <div className="shell ab-stack-layout">
        <div className="rv"><Eyebrow>TECHNOLOGY SHOULD FIT THE JOB</Eyebrow><h2 className="ab-section-title">The solution comes first. The stack follows.</h2><p className="ab-lead">Different needs call for different platforms. BeeYonix works across custom web builds and editable site platforms, with hosting and deployment considered as part of the release.</p><Link to="/services" className="ab-text-link">Explore the service areas <ArrowRight size={16}/></Link></div>
        <div className="ab-stack-board rv"><div className="ab-stack-board-head"><div><span className="ab-live-dot"/> DELIVERY TOOLKIT</div><small>Selected for the requirement</small></div><div className="ab-stack-chips"><div><span><Code2 size={19}/></span><b>Custom web applications</b><small>Purpose-built functionality</small></div><div><span><Globe2 size={19}/></span><b>Websites & landing pages</b><small>Responsive digital presence</small></div><div><span><Layers3 size={19}/></span><b>WordPress & Shopify</b><small>Editable content platforms</small></div><div><span><Workflow size={19}/></span><b>Integrations & workflows</b><small>Connect the moving parts</small></div><div><span><Cpu size={19}/></span><b>AI product concepts</b><small>Planned for Stage 2</small></div><div><span><Wrench size={19}/></span><b>Deployment & upkeep</b><small>Launch support and updates</small></div></div><div className="ab-stack-board-foot"><span>01 <i/> REQUIREMENT</span><ArrowRight size={15}/><span>02 <i/> RIGHT-FIT APPROACH</span><ArrowRight size={15}/><span>03 <i/> RESPONSIBLE DELIVERY</span></div></div>
      </div>
    </section>

    <section className="ab-section ab-outcomes">
      <div className="shell ab-outcomes-layout">
        <div className="rv"><Eyebrow light>THE EXPERIENCE WE AIM FOR</Eyebrow><h2 className="ab-section-title">Good work should leave you with more clarity.</h2><p className="ab-lead">Rather than inventing testimonials or promising outcomes in advance, these are the standards we aim to bring to every engagement.</p><button type="button" className="ab-btn ab-btn-primary" onClick={openEnquiry}>Discuss a project <ArrowRight size={16}/></button></div>
        <div className="ab-outcome-cards"><article className="ab-outcome-card rv"><span>01</span><div><h3>Shared understanding</h3><p>A clear view of the problem, priorities and agreed scope.</p></div><CheckCircle2 size={19}/></article><article className="ab-outcome-card rv"><span>02</span><div><h3>Useful delivery</h3><p>A solution designed for its users and the work they need to do.</p></div><CheckCircle2 size={19}/></article><article className="ab-outcome-card rv"><span>03</span><div><h3>A sensible next step</h3><p>Clarity on launch, maintenance and possible future improvements.</p></div><CheckCircle2 size={19}/></article></div>
      </div>
    </section>

    <AboutCTA openEnquiry={openEnquiry}/>
  </>;
}
