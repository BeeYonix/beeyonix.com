import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, ArrowUpRight, Check, ChevronDown, Code2, Globe2, Layers3,
  Workflow, Server, ShieldCheck, Sparkles, Database, Rocket, Search,
  Zap, CircleCheck, MousePointer2
} from 'lucide-react';
import './service-experience.css';
import ContactForm from './ContactForm.jsx';
import { useDesktopMotionVideo } from './performance.js';

const SERVICE_CONTENT = {
  '/custom-apps': {
    name: 'Custom Application Development', serviceType: 'Custom web application development',
    title: 'Custom Application Development Services',
    description: 'Custom application development for business workflows, internal tools, portals and dashboards. BeeYonix helps scope, design and develop web applications around your requirements.',
    eyebrow: 'CUSTOM APPLICATION DEVELOPMENT',
    h1: 'Custom applications, shaped around the way your business works.',
    intro: 'Build business software around your workflows, not the other way around. BeeYonix plans and develops custom web applications, internal tools, portals and dashboards around your users, data and operating needs.',
    visualLabel: 'APPLICATION WORKSPACE', visualSub: 'Purpose-built · Connected · Maintainable',
    proof: ['Requirement-led scope', 'Responsive interfaces', 'Documented handover'],
    overviewTitle: 'When standard software does not fit, start with the process.',
    overview: ['We begin with the work that needs to get done: who uses the system, what information they need, which steps take too long and where mistakes or duplication can happen.', 'From there, we can define a practical first release, map the screens and data, and plan integrations before development starts. The goal is a useful system with a clear scope, not complexity for its own sake.'],
    capabilitiesTitle: 'What custom application development can include',
    capabilitiesIntro: 'The right feature set depends on your use case. These are common building blocks for internal and customer-facing business applications.',
    features: [
      { icon: Layers3, title: 'Dashboards & admin panels', desc: 'Bring records, reporting, settings and day-to-day tasks into an organised workspace.' },
      { icon: Workflow, title: 'Workflow automation', desc: 'Map approvals, assignments, alerts and repeatable steps to reduce avoidable manual work.' },
      { icon: Database, title: 'Structured data & records', desc: 'Plan forms, data models, access rules and searchable records around how information is used.' },
      { icon: Globe2, title: 'Customer & partner portals', desc: 'Give customers, vendors, staff or field teams a clear place to complete relevant tasks.' },
      { icon: Workflow, title: 'Integrations & APIs', desc: 'Connect suitable existing tools and services when access, APIs and project scope permit it.' },
      { icon: ShieldCheck, title: 'Testing & handover', desc: 'Review key user flows, permissions, errors and launch requirements before release.' },
    ],
    processTitle: 'From business requirement to a working application',
    processIntro: 'A clear delivery sequence makes decisions visible and gives you useful checkpoints before the next phase begins.',
    process: [
      ['01', 'Discover & define', 'Discuss users, pain points, existing tools, constraints and the outcome the application needs to support.'],
      ['02', 'Map & design', 'Agree on the first-release scope, information structure, user flows, interface direction and technical approach.'],
      ['03', 'Build & validate', 'Develop in manageable stages, share progress, test key scenarios and refine based on agreed feedback.'],
      ['04', 'Release & improve', 'Prepare deployment, access and handover documentation, then identify sensible next improvements.'],
    ],
    outcomesTitle: 'A better fit between your process and your software',
    outcomesIntro: 'Good custom software should make a defined part of work clearer and easier to manage. The exact impact depends on the process, adoption and scope.',
    outcomes: [ ['Less duplicated work', 'Reduce repeated entry where a workflow can be connected safely.'], ['Clearer visibility', 'Make important records, statuses and responsibilities easier to find.'], ['A process that fits', 'Design around the actual tasks and decisions your team needs to complete.'], ['Room to evolve', 'Keep future changes in mind without overbuilding the first release.'] ],
    useCasesTitle: 'Examples of business applications we can scope',
    useCasesIntro: 'Bring a specific requirement. These examples illustrate possible directions; the exact features are decided during discovery.',
    useCases: [
      ['Operations & task tracking', 'Assignments, status boards, checklists, deadlines and progress visibility.'],
      ['Customer or vendor portals', 'Secure access to requests, updates, documents and relevant account information.'],
      ['Inventory & order workflows', 'Records for products, stock movements, purchase steps and order handling.'],
      ['Sales & enquiry management', 'Lead records, follow-up stages, team assignments and reporting views.'],
      ['Internal request systems', 'Leave, approvals, service requests, asset records or other repeatable workflows.'],
      ['Reporting & management views', 'Role-appropriate summaries that surface the information decision-makers need.'],
    ],
    whyTitle: 'A practical approach to custom software',
    reasons: [ ['Business-first discovery', 'We define the problem and users before choosing features or technology.'], ['Scope you can review', 'Key inclusions, assumptions and milestones should be clear before development begins.'], ['Visible progress', 'Working checkpoints help surface questions early, while changes can still be planned.'], ['Handover with context', 'Access, operating notes and agreed deliverables are addressed as part of release planning.'] ],
    faq: [
      ['What does custom application development cost?', 'Cost depends on the workflows, number of screens, user roles, integrations, data handling, security needs and delivery scope. BeeYonix can prepare an estimate after the requirements are clarified.'],
      ['Can we start with a smaller MVP?', 'Yes. A focused first release can cover the core workflow and leave additional features for later phases. The MVP scope should be agreed before work begins.'],
      ['Can you digitise a process currently managed in spreadsheets?', 'That is a useful starting point. We can review how the sheet is used, who updates it, which decisions it supports and what needs to change before defining the application.'],
      ['Can the application connect to our existing software?', 'Potentially, subject to the other system’s API, permissions, data format, licensing and technical constraints. Integrations are assessed during discovery.'],
      ['Who owns the code and infrastructure?', 'Ownership, access, licences and handover responsibilities should be clearly recorded in the agreed proposal or contract before the project starts.'],
    ],
    related: ['/websites', '/low-code-websites', '/hosting']
  },
  '/websites': {
    name: 'Website Design and Development', serviceType: 'Website design and development',
    title: 'Website Design & Development Services',
    description: 'Website design and development for businesses that need a clear brand presence, responsive pages, useful content structure and conversion-focused enquiry paths.',
    eyebrow: 'WEBSITE DESIGN & DEVELOPMENT',
    h1: 'A business website that looks considered and helps visitors take the next step.',
    intro: 'BeeYonix designs and develops business websites with purposeful visual direction, responsive layouts, accessible foundations and a clear journey from the first visit to the right action.',
    visualLabel: 'WEB EXPERIENCE', visualSub: 'Brand-led · Responsive · Action-focused',
    proof: ['Mobile-first layouts', 'Clear enquiry paths', 'Technical SEO foundations'],
    overviewTitle: 'A website should communicate clearly before it tries to impress.',
    overview: ['A strong website helps people understand what you offer, who it is for and what they should do next. That starts with the page structure and content, not just the visual design.', 'We plan the sitemap, design the interface and develop responsive pages with considered calls to action. Technical SEO fundamentals, accessibility checks, forms and launch details are included in the agreed scope.'],
    capabilitiesTitle: 'Website design and development, end to end',
    capabilitiesIntro: 'Each project is shaped around the business, audience, content and conversion action. Common areas of work include:',
    features: [
      { icon: Workflow, title: 'Sitemap & content structure', desc: 'Organise pages and information so visitors can find the service, product or answer they came for.' },
      { icon: Layers3, title: 'UI design & brand fit', desc: 'Bring typography, spacing, imagery, colour and interaction into a consistent visual system.' },
      { icon: Globe2, title: 'Responsive development', desc: 'Build and check layouts across mobile, tablet, laptop and large-screen breakpoints.' },
      { icon: MousePointer2, title: 'Conversion pathways', desc: 'Place clear calls to action, forms and contact options where they support the visitor journey.' },
      { icon: Search, title: 'SEO-ready foundations', desc: 'Set page titles, descriptions, heading hierarchy, internal links and crawlable routes.' },
      { icon: Zap, title: 'Quality & performance checks', desc: 'Review common loading, usability, link, form and accessibility issues before launch.' },
    ],
    processTitle: 'A website project with clear checkpoints',
    processIntro: 'Design, content and development work best when each phase produces something you can review.',
    process: [
      ['01', 'Brief & structure', 'Clarify goals, users, pages, content requirements, reference sites and the key action visitors should take.'],
      ['02', 'Design direction', 'Set the visual language, page hierarchy, reusable patterns and responsive behavior before full build-out.'],
      ['03', 'Develop & review', 'Build pages, connect approved assets and forms, then review content, responsive states and links.'],
      ['04', 'Launch & handover', 'Check metadata, redirects where needed, analytics configuration, core page states and handover items.'],
    ],
    outcomesTitle: 'A clearer path from search visit to enquiry',
    outcomesIntro: 'A website cannot guarantee rankings or leads, but its structure can remove friction and give visitors a better route to useful information.',
    outcomes: [ ['Clear first impression', 'Visitors can understand your service and intended audience sooner.'], ['Better navigation', 'Pages and menus use a structure based on visitor needs.'], ['Consistent experience', 'Visual patterns and interactions work together across devices.'], ['Measurable next steps', 'Analytics and conversion events can be configured when the required accounts are available.'] ],
    useCasesTitle: 'Website projects we can help shape',
    useCasesIntro: 'Different websites have different jobs. We plan the page experience around the intended audience and action.',
    useCases: [
      ['Company & corporate websites', 'Present services, capabilities, company information and contact pathways.'],
      ['Service websites', 'Explain service details, process, FAQs and routes to an enquiry.'],
      ['Campaign landing pages', 'Keep one campaign message and call to action in focus for paid or organic traffic.'],
      ['Product & catalogue sites', 'Organise product information, categories, specifications and enquiry steps.'],
      ['Portfolio & professional sites', 'Showcase work, expertise, services and credibility in a structured way.'],
      ['Website redesigns', 'Improve the information architecture and user experience of an existing website.'],
    ],
    whyTitle: 'Website decisions that serve the business',
    reasons: [ ['Strategy before screens', 'Page structure is based on what visitors need to know and do.'], ['Design with restraint', 'Visual details support clarity and brand recognition instead of competing with the message.'], ['Search-friendly structure', 'On-page headings, metadata, internal links and indexable routes are considered from the start.'], ['Launch with a checklist', 'Forms, links, mobile behavior, metadata and agreed analytics are reviewed before release.'] ],
    faq: [
      ['How much does a business website cost?', 'Cost depends on page count, content readiness, design complexity, CMS needs, forms, integrations and launch requirements. A clear estimate follows a discussion of scope.'],
      ['Can you redesign an existing website?', 'Yes. We can review its current structure, retain useful content and improve navigation, page layouts, visual consistency and technical foundations.'],
      ['Will the website be mobile-friendly?', 'Responsive behavior is part of the build and should be checked across practical screen sizes and common page states.'],
      ['Can you prepare landing pages for Google Ads or Meta Ads?', 'Yes. Landing pages can be planned around a campaign audience, a focused message and a clear conversion action. Ad accounts, consent requirements, tracking IDs and conversion events need to be configured separately.'],
      ['Can you guarantee Google rankings or a specific number of enquiries?', 'No responsible website build can guarantee rankings or lead volume. We can implement strong technical and on-page foundations, while results depend on competition, content, targeting, budget, offer and ongoing optimisation.'],
    ],
    related: ['/low-code-websites', '/maintenance-websites', '/custom-apps']
  },
  '/low-code-websites': {
    name: 'WordPress and Shopify Website Development', serviceType: 'WordPress website development and Shopify store development',
    title: 'WordPress & Shopify Website Development',
    description: 'WordPress and Shopify website development, theme customisation and editable page sections for businesses that need practical content and storefront management.',
    eyebrow: 'WORDPRESS · SHOPIFY · CMS',
    h1: 'A flexible WordPress or Shopify website your team can manage with confidence.',
    intro: 'Use a content platform without giving up brand consistency. BeeYonix helps customise WordPress websites and Shopify storefronts with practical sections, clear editing controls and a considered customer journey.',
    visualLabel: 'EDITABLE WEBSITE SYSTEM', visualSub: 'Flexible sections · Familiar controls · Clear handover',
    proof: ['Content-management setup', 'Theme customisation', 'Editor handover'],
    overviewTitle: 'Make everyday updates easier without making the website look generic.',
    overview: ['A content-management platform can make routine updates easier, but only when the theme, page structure and editing controls are planned thoughtfully.', 'We can work with a suitable existing theme or help set up a new build. The priority is to keep the public-facing experience consistent while making agreed content areas manageable for your team.'],
    capabilitiesTitle: 'WordPress and Shopify website services',
    capabilitiesIntro: 'The best fit depends on what you publish or sell, who will manage the site and which platform features you need.',
    features: [
      { icon: Globe2, title: 'WordPress company websites', desc: 'Set up service pages, landing pages, blogs and reusable content areas with a maintainable structure.' },
      { icon: Layers3, title: 'Shopify stores', desc: 'Configure products, collections, navigation and storefront sections around the shopping journey.' },
      { icon: Layers3, title: 'Editable sections & templates', desc: 'Use available CMS or theme controls so agreed text, images and content blocks can be updated.' },
      { icon: Zap, title: 'Theme customisation', desc: 'Adjust layouts, typography, colours, section spacing and interactions within the chosen platform.' },
      { icon: Workflow, title: 'Apps & integrations', desc: 'Review and configure suitable platform apps or integrations within the project scope.' },
      { icon: CircleCheck, title: 'Admin training & handover', desc: 'Document common editing tasks and explain the areas your team can manage after launch.' },
    ],
    processTitle: 'From platform choice to an editable website',
    processIntro: 'A little planning up front helps avoid a site that looks good but is difficult to maintain.',
    process: [
      ['01', 'Choose the platform', 'Clarify whether the requirement is content publishing, service pages, e-commerce or a combination.'],
      ['02', 'Plan editable areas', 'Decide which parts the team needs to change and which components should remain consistent.'],
      ['03', 'Customise & validate', 'Configure the theme, sections, navigation, products or content and verify responsive behavior.'],
      ['04', 'Train & launch', 'Check the editing experience, prepare access and provide a practical handover for routine updates.'],
    ],
    outcomesTitle: 'More control over routine content changes',
    outcomesIntro: 'Editability depends on platform capabilities and the chosen theme. We make the intended editing experience part of the project scope.',
    outcomes: [ ['Fewer small blockers', 'Update agreed content areas without requesting a code change every time.'], ['Reusable page patterns', 'Keep common sections consistent across pages.'], ['Platform familiarity', 'Use the controls your team will realistically manage.'], ['A clearer handover', 'Know which edits are safe to make and where a developer is still needed.'] ],
    useCasesTitle: 'Where WordPress or Shopify can fit',
    useCasesIntro: 'We choose around the job the website needs to do, not simply because a platform is popular.',
    useCases: [
      ['Business and service sites', 'Service information, company pages, lead forms and regular content updates.'],
      ['Blog and resource hubs', 'Articles, guides, categories and content that can grow over time.'],
      ['Product catalogues', 'Product information, collections and enquiry flows.'],
      ['Online stores', 'Shopify product and collection pages, shopping navigation and checkout-adjacent improvements.'],
      ['Theme refreshes', 'Visual, responsive and content improvements to an existing WordPress or Shopify theme.'],
      ['Campaign and offer pages', 'Reusable landing pages for launches, offers or advertising campaigns.'],
    ],
    whyTitle: 'Platform flexibility, without losing design control',
    reasons: [ ['Right platform for the job', 'Choose based on content needs, store requirements, team comfort and ongoing costs.'], ['Editing designed up front', 'Decide which sections should be editable rather than relying on assumptions after launch.'], ['Consistent visual system', 'Maintain spacing, typography, colours and reusable layout patterns.'], ['Transparent dependencies', 'Third-party themes, apps, subscriptions and licences are listed in the agreed scope.'] ],
    faq: [
      ['Can you customise a WordPress or Shopify theme we already use?', 'Yes, after reviewing the theme, existing customisations, installed apps and practical maintenance risks. Sometimes a smaller adjustment is more maintainable than a full rebuild.'],
      ['Will I be able to edit every part of the website?', 'Only areas supported by the platform and included in the build can be edited through its controls. We agree those editable areas and explain them in the handover.'],
      ['Do Shopify apps and paid themes come with your service fee?', 'Third-party theme, app, platform, domain and payment-provider fees are separate unless explicitly included in a proposal.'],
      ['Can you help with product and collection pages?', 'Yes. For Shopify projects, we can plan product information, collection hierarchy, navigation and reusable sections within the agreed scope.'],
      ['Can this be used for a Google or Meta Ads landing page?', 'Yes. A CMS can support campaign-specific landing pages. Tracking and ad-platform setup depend on your own advertising accounts, tags, consent choices and configuration.'],
    ],
    related: ['/websites', '/maintenance-websites', '/hosting']
  },
  '/maintenance-websites': {
    name: 'Website Maintenance and Landing Page Development', serviceType: 'Website maintenance, optimisation and landing page development',
    title: 'Website Maintenance & Landing Page Services',
    description: 'Website maintenance, content updates, bug fixes, performance checks and landing page development to keep business websites useful after launch.',
    eyebrow: 'MAINTENANCE · UPDATES · LANDING PAGES',
    h1: 'Keep your website current, useful and ready for the next campaign.',
    intro: 'A website needs attention after launch. BeeYonix can help with planned updates, content changes, bug fixes, landing pages and practical improvements, with work prioritised around your requirements.',
    visualLabel: 'CONTINUOUS IMPROVEMENT', visualSub: 'Review · Update · Validate',
    proof: ['Scoped change requests', 'Pre-release checks', 'Campaign page support'],
    overviewTitle: 'Useful websites improve through small, well-managed changes.',
    overview: ['Content changes, new offers, evolving services and technical issues can make an otherwise good website feel out of date. Having a clear list of priorities helps the right changes happen in the right order.', 'We can work on a defined task or discuss ongoing support. Access, backups, dependencies and risk are reviewed before changes are made, especially when the website was built by another provider.'],
    capabilitiesTitle: 'Website maintenance and improvement services',
    capabilitiesIntro: 'Support can be scoped as a one-off task or a defined set of recurring priorities. Typical work includes:',
    features: [
      { icon: Zap, title: 'Content & page updates', desc: 'Update service copy, images, navigation, calls to action and approved page content.' },
      { icon: MousePointer2, title: 'Campaign landing pages', desc: 'Build a focused page for an offer, launch or advertising campaign with a clear next action.' },
      { icon: ShieldCheck, title: 'Technical maintenance', desc: 'Review available updates, dependencies and common site issues before changing production.' },
      { icon: Zap, title: 'Performance & usability checks', desc: 'Review loading experience, responsive layout and common friction points.' },
      { icon: Search, title: 'On-page SEO refinements', desc: 'Improve titles, headings, internal links and page content where the underlying facts support it.' },
      { icon: CircleCheck, title: 'Release notes & QA', desc: 'Check agreed pages and links, then provide a short summary of what changed.' },
    ],
    processTitle: 'A controlled workflow for updates and campaigns',
    processIntro: 'The goal is to improve what matters while limiting surprises for users and site owners.',
    process: [
      ['01', 'Review & prioritise', 'Understand the request, site platform, current access, urgency and dependencies.'],
      ['02', 'Agree the change', 'Confirm what will change, what is outside scope and any backup or approval needs.'],
      ['03', 'Implement & test', 'Make the update and check relevant screen sizes, links, forms and page states.'],
      ['04', 'Release & report', 'Publish the approved change and summarise the work and any follow-up recommendations.'],
    ],
    outcomesTitle: 'A website that keeps pace with the business',
    outcomesIntro: 'Ongoing support works best when tasks, response expectations and included hours are written down clearly.',
    outcomes: [ ['Current information', 'Keep services, offers and key details accurate.'], ['Campaign readiness', 'Create dedicated pages for specific audiences and offers.'], ['Fewer overlooked issues', 'Use a repeatable checklist when making changes.'], ['Clear task visibility', 'Keep priorities and completed updates easier to track.'] ],
    useCasesTitle: 'Support for common website needs',
    useCasesIntro: 'From a single page change to a defined maintenance plan, the work starts with a clear task and scope.',
    useCases: [
      ['Service page updates', 'Refresh descriptions, benefits, FAQs, internal links and contact routes.'],
      ['New landing pages', 'Build pages for campaigns, new services or selected customer segments.'],
      ['Layout and mobile fixes', 'Correct issues affecting readability, spacing, navigation or forms.'],
      ['Content and image refresh', 'Update approved images, product details, team information or brand assets.'],
      ['Technical cleanup', 'Review dependencies, broken links and known implementation issues.'],
      ['Pre-campaign checks', 'Review the destination page, tracking configuration and conversion path before a campaign goes live.'],
    ],
    whyTitle: 'Careful changes rather than rushed patches',
    reasons: [ ['Understand before editing', 'Review platform, theme and dependencies before changing an existing site.'], ['Prioritised requests', 'Separate urgent break/fix needs from enhancements and new features.'], ['Quality checks', 'Review the changed areas on common devices and browsers where practical.'], ['Defined expectations', 'Scope recurring support around agreed response times, task limits and exclusions.'] ],
    faq: [
      ['Can you maintain a website that another developer built?', 'Yes, subject to access and a review of the site’s platform, dependencies, code and any immediate risks. A short technical assessment may be needed before estimating work.'],
      ['Do you offer 24/7 emergency support?', 'No 24/7 response commitment is implied by this page. Response windows and emergency handling must be expressly agreed in a support plan.'],
      ['Can you make one landing page for a campaign?', 'Yes. A standalone landing page can be scoped around the campaign audience, message, offer, conversion action and required tracking.'],
      ['Do you guarantee website speed or search rankings?', 'No. Outcomes depend on hosting, third-party scripts, content, platform constraints and competition. We can audit practical issues and implement agreed improvements.'],
      ['Can maintenance be charged monthly?', 'A recurring arrangement can be discussed. Included tasks, hours, response expectations, exclusions and third-party charges should be stated in the proposal.'],
    ],
    related: ['/websites', '/low-code-websites', '/hosting']
  },
  '/hosting': {
    name: 'Website Hosting and Deployment', serviceType: 'Website deployment and hosting setup',
    title: 'Website Hosting, Deployment & Launch Support',
    description: 'Website deployment, hosting setup, domain and DNS coordination, production configuration and launch checks for websites and web applications.',
    eyebrow: 'HOSTING · DEPLOYMENT · GO-LIVE',
    h1: 'Move from a finished website to a carefully prepared launch.',
    intro: 'BeeYonix helps prepare websites and web applications for production, coordinating hosting, deployment settings, domain and DNS configuration, environment variables and launch checks within the agreed scope.',
    visualLabel: 'DEPLOYMENT PIPELINE', visualSub: 'Configure · Release · Verify',
    proof: ['Production configuration', 'Domain & DNS coordination', 'Launch checklist'],
    overviewTitle: 'A successful launch depends on more than pressing Deploy.',
    overview: ['A production release can involve domains, DNS, SSL, environment settings, redirects, form delivery, third-party integrations and the right access for future maintenance.', 'We help work through the technical steps for the chosen platform, verify core pages and capture important handover details. Hosting, domains, email, paid services and usage-based infrastructure are billed separately unless the proposal says otherwise.'],
    capabilitiesTitle: 'Website deployment and hosting setup',
    capabilitiesIntro: 'The exact setup depends on the site technology, hosting requirements and services selected for the project.',
    features: [
      { icon: Server, title: 'Hosting platform setup', desc: 'Prepare a suitable deployment target for the website or application and its runtime needs.' },
      { icon: Globe2, title: 'Domain & DNS coordination', desc: 'Coordinate domain records and canonical host selection with the domain account owner.' },
      { icon: ShieldCheck, title: 'SSL & environment settings', desc: 'Check HTTPS and configure required environment variables without placing secrets in public code.' },
      { icon: Workflow, title: 'Build & release workflow', desc: 'Set build commands, output locations and supported release settings for the chosen stack.' },
      { icon: CircleCheck, title: 'Production verification', desc: 'Check links, routes, forms, redirects, metadata and key responsive states after release.' },
      { icon: Database, title: 'Handover & recovery notes', desc: 'Record important accounts, deployment steps and backup or recovery responsibilities where applicable.' },
    ],
    processTitle: 'A launch checklist with fewer unknowns',
    processIntro: 'Deployment is treated as a sequence of verifiable steps, with account ownership and third-party costs clarified.',
    process: [
      ['01', 'Review requirements', 'Check the stack, environment needs, domain, traffic expectations and integrations.'],
      ['02', 'Prepare configuration', 'Set build settings, required environment variables, routing and release configuration.'],
      ['03', 'Deploy & verify', 'Publish the release and test important pages, routes, forms, HTTPS and metadata.'],
      ['04', 'Document access', 'Confirm account ownership, handover steps, renewal responsibilities and ongoing support needs.'],
    ],
    outcomesTitle: 'A production setup your team can understand',
    outcomesIntro: 'The objective is a launch that is configured and checked against the agreed project requirements, without making an unqualified uptime or security guarantee.',
    outcomes: [ ['Fewer launch gaps', 'Use a repeatable checklist for core configuration and page states.'], ['Clear account ownership', 'Keep client-owned accounts and credentials under the right control.'], ['Documented release steps', 'Make future releases less dependent on undocumented knowledge.'], ['Known running costs', 'Identify third-party subscriptions and usage charges before launch.'] ],
    useCasesTitle: 'Deployment help for different project types',
    useCasesIntro: 'The recommended hosting setup depends on the technology, operating needs, expected traffic and maintenance plan.',
    useCases: [
      ['React & Vite websites', 'Build configuration, static hosting and client-side route fallback where supported.'],
      ['Business websites', 'Domain, HTTPS, canonical host and production launch checks.'],
      ['CMS websites', 'Hosting configuration and launch checks for the selected WordPress or other CMS setup.'],
      ['Web applications', 'Environment variables, runtime configuration and integration checks within the project scope.'],
      ['Domain migration', 'Plan DNS changes and redirects where needed to reduce avoidable disruption.'],
      ['Release troubleshooting', 'Investigate build errors, routing issues, missing assets or common deployment problems.'],
    ],
    whyTitle: 'Deployment that respects access, security and ownership',
    reasons: [ ['Client-owned accounts', 'Where practical, hosting and domain accounts should be controlled by the business owner.'], ['Secrets handled carefully', 'Private keys and credentials belong in secure environment settings, never in public source files.'], ['Verified routes & assets', 'Check that pages, media, forms and refresh behavior work after deployment.'], ['Costs made visible', 'Third-party hosting, domains, email and usage charges are not hidden inside vague promises.'] ],
    faq: [
      ['Can you deploy a React or Vite website?', 'Yes. The build and hosting configuration can be prepared for a compatible static host or application platform, including client-side routing behavior where required.'],
      ['Will hosting and domain fees be included?', 'Third-party hosting, domain, email, storage, database and usage charges are separate unless a written proposal explicitly includes them.'],
      ['Can you connect a domain I already own?', 'Yes, with the right access or coordination with the account owner. DNS changes should be planned carefully and checked after propagation.'],
      ['Do you guarantee 100% uptime?', 'No. Uptime depends on the selected provider, service plan, configuration and external factors. Any uptime commitment must come from the provider or a specific written service agreement.'],
      ['Will you keep my private credentials in the code?', 'No. Private credentials should be handled through secure environment variables or the relevant platform’s secret manager, not committed to public source code.'],
    ],
    related: ['/websites', '/custom-apps', '/maintenance-websites']
  }
};

const PROCESS_ICONS = [Search, Layers3, Code2, Rocket];

function Crumb({ current }) {
  return <nav className="sxp-crumb" aria-label="Breadcrumb"><Link to="/">Home</Link><span>/</span><Link to="/services">Services</Link><span>/</span><span aria-current="page">{current}</span></nav>;
}
function Eyebrow({ children, light = false }) { return <div className={`sxp-eyebrow${light ? ' is-light' : ''}`}><i aria-hidden="true" />{children}</div>; }
function ServiceVisual({ page, detail }) {
  const Icon = page.icon || Code2;
  const cards = [
    { cls: 'a', icon: Check, label: detail.name.split(' ')[0], sub: 'Scoped for your needs' },
    { cls: 'b', icon: Workflow, label: 'Workflows', sub: 'Connected steps' },
    { cls: 'c', icon: ShieldCheck, label: 'Quality checks', sub: 'Reviewed before release' },
    { cls: 'd', icon: Rocket, label: 'Delivery', sub: 'A clear next step' },
  ];
  return <div className="sxp-visual" aria-label={`${detail.name} visual overview`}>
    <div className="sxp-visual-glow" />
    <svg className="sxp-visual-lines" viewBox="0 0 620 480" aria-hidden="true"><g fill="none" stroke="url(#sxpLine)" strokeWidth="1.5" strokeDasharray="5 8"><path d="M310 240 L112 114"/><path d="M310 240 L508 115"/><path d="M310 240 L105 350"/><path d="M310 240 L512 350"/></g><defs><linearGradient id="sxpLine"><stop stopColor="#ffd900" stopOpacity=".1"/><stop offset=".55" stopColor="#ffd900" stopOpacity=".9"/><stop offset="1" stopColor="#fff" stopOpacity=".12"/></linearGradient></defs></svg>
    <div className="sxp-visual-orbit orbit-a"/><div className="sxp-visual-orbit orbit-b"/><div className="sxp-visual-orbit orbit-c"/>
    <div className="sxp-visual-core"><span className="sxp-core-bee">B</span><Icon size={26} strokeWidth={1.8}/><b>{detail.visualLabel}</b><small>{detail.visualSub}</small></div>
    {cards.map((card) => { const C = card.icon; return <div key={card.cls} className={`sxp-node node-${card.cls}`}><span><C size={15}/></span><div><b>{card.label}</b><small>{card.sub}</small></div></div>; })}
    <div className="sxp-visual-caption"><span className="sxp-live-dot"/>A defined scope, connected steps and clear handover</div>
  </div>;
}

function OutcomeBoard({ detail }) {
  return <div className="sxp-board" aria-label="Example project dashboard illustration">
    <div className="sxp-board-top"><div className="sxp-board-dots"><i/><i/><i/></div><span>PROJECT OVERVIEW</span><b>IN PROGRESS</b></div>
    <div className="sxp-board-main"><div className="sxp-board-sidebar"><span className="active"/><span/><span/><span/><span/></div><div className="sxp-board-content"><div className="sxp-board-heading"><div><small>WORKSPACE</small><b>{detail.visualLabel}</b></div><span>● LIVE VIEW</span></div><div className="sxp-board-metrics"><div><small>Scope</small><b>Defined</b><i style={{ '--bar': '82%' }}/></div><div><small>Review</small><b>In stages</b><i style={{ '--bar': '67%' }}/></div><div><small>Handover</small><b>Planned</b><i style={{ '--bar': '48%' }}/></div></div><div className="sxp-board-chart"><div className="sxp-chart-label"><b>Delivery checkpoints</b><small>Illustrative workflow</small></div><div className="sxp-chart-bars">{[38,53,43,67,56,83,72,92,76,100,86,96].map((v,i)=><i key={i} style={{ '--bar-h': `${v}%`, '--delay': `${i*45}ms` }}/>)}</div></div><div className="sxp-board-tasks">{detail.outcomes.slice(0,3).map(([title],i)=><div key={title}><span className={i===0?'done':''}>{i===0?<Check size={11}/>:String(i+1).padStart(2,'0')}</span><b>{title}</b><small>{i===0?'Reviewed':'Next checkpoint'}</small></div>)}</div></div></div>
  </div>;
}

function ServiceFAQ({ items }) {
  const [open, setOpen] = useState(0);
  return <div className="sxp-faq-list">{items.map(([question, answer], i) => <article className={`sxp-faq${open === i ? ' open' : ''}`} key={question}>
    <h3><button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}><span>{question}</span><ChevronDown size={18}/></button></h3>
    <div className="sxp-faq-answer" hidden={open !== i}><p>{answer}</p></div>
  </article>)}</div>;
}

export function ServiceExperience({ slug, page, openEnquiry }) {
  const playHeroVideo = useDesktopMotionVideo();
  const detail = SERVICE_CONTENT[slug];
  const Icon = page.icon || Code2;
  const defaultFormService = ({ '/custom-apps': 'Custom Application Development', '/websites': 'Website Design & Development', '/low-code-websites': 'WordPress / Shopify Website', '/maintenance-websites': 'Website Maintenance / Landing Page', '/hosting': 'Hosting & Deployment' })[slug] || ''; 
  const relatedData = [
    { slug: '/custom-apps', title: 'Custom Applications', desc: 'Dashboards, portals and business workflows built around your requirements.', icon: Code2 },
    { slug: '/websites', title: 'Website Design & Development', desc: 'Responsive business websites with useful structure and clear enquiry paths.', icon: Globe2 },
    { slug: '/low-code-websites', title: 'WordPress & Shopify', desc: 'Editable websites and online stores with practical content controls.', icon: Layers3 },
    { slug: '/maintenance-websites', title: 'Maintenance & Landing Pages', desc: 'Updates, fixes and focused pages for evolving business needs.', icon: Workflow },
    { slug: '/hosting', title: 'Hosting & Deployment', desc: 'Production setup, domains and launch checks for your digital project.', icon: Server },
  ];
  useEffect(() => {
    if (!detail || typeof document === 'undefined') return;
    const canonical = `https://www.beeyonix.com${slug}`;
    const faqEntities = detail.faq.map(([question, answer]) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } }));
    const jsonLd = [
      { '@context': 'https://schema.org', '@type': 'Service', '@id': `${canonical}#service`, name: detail.name, serviceType: detail.serviceType, url: canonical, description: detail.description, provider: { '@id': 'https://www.beeyonix.com/#organization' }, mainEntityOfPage: canonical },
      { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [ { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.beeyonix.com/' }, { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://www.beeyonix.com/services' }, { '@type': 'ListItem', position: 3, name: detail.name, item: canonical } ] },
      { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqEntities },
    ];
    let script = document.getElementById('beeyonix-service-structured-data');
    if (!script) { script = document.createElement('script'); script.id = 'beeyonix-service-structured-data'; script.type = 'application/ld+json'; document.head.appendChild(script); }
    script.textContent = JSON.stringify(jsonLd);
    return () => { const old = document.getElementById('beeyonix-service-structured-data'); if (old) old.remove(); };
  }, [detail, slug]);

  if (!detail) return null;
  return <>
    <section className="sxp-hero">
      {playHeroVideo && <video className="sxp-hero-video" autoPlay muted loop playsInline preload="none" poster="/assets/images/beeyonix-hero-poster.webp" aria-hidden="true"><source src="/assets/images/beeyonix-hero.mp4" type="video/mp4"/></video>}
      <div className="sxp-hero-overlay"/><div className="sxp-hero-gridlines"/>
      <div className="shell sxp-hero-inner">
        <div className="sxp-hero-copy rv"><Crumb current={page.current}/><Eyebrow light>{detail.eyebrow}</Eyebrow><h1>{detail.h1}</h1><p className="sxp-hero-sub">{detail.intro}</p>
          <div className="sxp-hero-actions"><button className="sxp-btn sxp-btn-yellow" onClick={openEnquiry}>Discuss Your Requirements <ArrowRight size={17}/></button><Link className="sxp-btn sxp-btn-outline" to="/services">Explore Services <ArrowUpRight size={16}/></Link></div>
          <div className="sxp-proof-row">{detail.proof.map(item => <span key={item}><Check size={14}/>{item}</span>)}</div>
        </div>
        <div className="rv"><ServiceVisual page={page} detail={detail}/></div>
      </div>
      <div className="sxp-hero-foot"><div className="shell"><span><i/>BEEYONIX · STAGE 1 CLIENT SERVICES</span><span>{detail.name}</span><span>Requirements first. Technology second.</span></div></div>
    </section>

    <section className="sxp-section sxp-overview"><div className="shell sxp-overview-grid">
      <div className="rv"><Eyebrow>{detail.eyebrow}</Eyebrow><h2>{detail.overviewTitle}</h2>{detail.overview.map((p) => <p className="sxp-copy" key={p}>{p}</p>)}<button className="sxp-text-link" type="button" onClick={openEnquiry}>Discuss your requirement <ArrowRight size={16}/></button></div>
      <aside className="sxp-consult-card rv"><div className="sxp-consult-mark"><Icon size={24}/></div><span className="sxp-consult-kicker">GET EXPERT ADVICE</span><h3>Tell us what you need to build.</h3><p>Share the requirement and we will help clarify a practical first step.</p><ContactForm defaultService={defaultFormService}/></aside>
    </div></section>

    <section className="sxp-section sxp-capabilities"><div className="shell"><div className="sxp-section-heading rv"><Eyebrow>WHAT THIS CAN INCLUDE</Eyebrow><h2>{detail.capabilitiesTitle}</h2><p>{detail.capabilitiesIntro}</p></div><div className="sxp-cap-grid">{detail.features.map((feature, i) => { const F = feature.icon || Icon; return <article className="sxp-cap-card rv" key={feature.title}><div className="sxp-cap-top"><span className="sxp-cap-icon"><F size={21}/></span><span className="sxp-cap-number">{String(i+1).padStart(2,'0')}</span></div><h3>{feature.title}</h3><p>{feature.desc}</p><span className="sxp-card-rule"/></article>; })}</div></div></section>

    <section className="sxp-section sxp-process"><div className="shell"><div className="sxp-section-heading rv"><Eyebrow>HOW WE WORK</Eyebrow><h2>{detail.processTitle}</h2><p>{detail.processIntro}</p></div><div className="sxp-process-grid">{detail.process.map(([number, title, desc], i) => { const P = PROCESS_ICONS[i] || Rocket; return <article className="sxp-process-card rv" key={number}><div className="sxp-process-head"><span>{number}</span><P size={19}/></div><h3>{title}</h3><p>{desc}</p><div className="sxp-process-track"><i style={{ '--progress': `${(i+1)*25}%` }}/></div></article>; })}</div></div></section>

    <section className="sxp-outcomes"><div className="shell sxp-outcomes-grid"><div className="sxp-outcomes-copy rv"><Eyebrow light>DESIGNED FOR USE</Eyebrow><h2>{detail.outcomesTitle}</h2><p>{detail.outcomesIntro}</p><div className="sxp-outcome-list">{detail.outcomes.map(([title, desc], i) => <div key={title}><span>{String(i+1).padStart(2,'0')}</span><div><h3>{title}</h3><p>{desc}</p></div></div>)}</div></div><div className="rv"><OutcomeBoard detail={detail}/></div></div></section>

    <section className="sxp-section sxp-use-cases"><div className="shell"><div className="sxp-section-heading rv"><Eyebrow>COMMON REQUIREMENTS</Eyebrow><h2>{detail.useCasesTitle}</h2><p>{detail.useCasesIntro}</p></div><div className="sxp-use-grid">{detail.useCases.map(([title, desc], i) => <article className="sxp-use-card rv" key={title}><span>{String(i+1).padStart(2,'0')}</span><div><h3>{title}</h3><p>{desc}</p></div><ArrowUpRight size={17}/></article>)}</div></div></section>

    <section className="sxp-section sxp-why"><div className="shell"><div className="sxp-section-heading rv"><Eyebrow>WHY BEEYONIX</Eyebrow><h2>{detail.whyTitle}</h2><p>We keep the work grounded in the scope, the people who will use it and the decisions that need to be made along the way.</p></div><div className="sxp-why-grid">{detail.reasons.map(([title, desc], i) => <article className="sxp-why-card rv" key={title}><span className="sxp-why-index">0{i+1}</span><h3>{title}</h3><p>{desc}</p><span className="sxp-why-arrow"><ArrowUpRight size={16}/></span></article>)}</div></div></section>

    <section className="sxp-section sxp-faq-section"><div className="shell sxp-faq-grid"><div className="sxp-faq-intro rv"><Eyebrow>ANSWERS BEFORE YOU START</Eyebrow><h2>Frequently asked questions</h2><p>Useful details about {detail.name.toLowerCase()}, scope and what to clarify before a project begins.</p><button className="sxp-text-link" onClick={openEnquiry}>Ask about your project <ArrowRight size={16}/></button></div><div className="rv"><ServiceFAQ items={detail.faq}/></div></div></section>

    <section className="sxp-related"><div className="shell"><div className="sxp-section-heading rv"><Eyebrow light>RELATED SERVICES</Eyebrow><h2>Connected services for the next step.</h2><p>Some requirements span more than one discipline. Explore adjacent services or describe the full need in one enquiry.</p></div><div className="sxp-related-grid">{relatedData.filter(s => detail.related.includes(s.slug)).map(s => { const R = s.icon; return <Link className="sxp-related-card rv" to={s.slug} key={s.slug}><span><R size={20}/></span><div><h3>{s.title}</h3><p>{s.desc}</p></div><ArrowRight size={17}/></Link>; })}</div></div></section>

    <section className="sxp-final-cta"><div className="shell sxp-final-inner"><div className="sxp-final-orbit" aria-hidden="true"/><div className="rv"><Eyebrow light>LET'S BUILD IT RIGHT</Eyebrow><h2>Bring us the requirement. We'll help define the next step.</h2><p>Tell BeeYonix what you are trying to build or improve. We'll start by understanding the requirement and clarifying a practical scope.</p></div><div className="sxp-final-actions rv"><button className="sxp-btn sxp-btn-yellow" onClick={openEnquiry}>Discuss Your Project <ArrowRight size={17}/></button><a className="sxp-contact-link" href="mailto:contact@beeyonix.com">contact@beeyonix.com <ArrowUpRight size={15}/></a></div></div></section>
  </>;
}

export function ServicesLanding({ services, openEnquiry }) {
  const playHeroVideo = useDesktopMotionVideo();
  useEffect(() => {
    const canonical = 'https://www.beeyonix.com/services';
    const currentServices = services.filter((item) => item.slug !== '/ai-tools');
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      '@id': `${canonical}#services`,
      name: 'Digital Services | BeeYonix',
      url: canonical,
      description: 'Custom application development, website design and development, WordPress and Shopify websites, website maintenance, landing pages, and hosting and deployment.',
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: currentServices.map((item, index) => ({ '@type': 'ListItem', position: index + 1, name: item.title, url: `https://www.beeyonix.com${item.slug}` }))
      },
      breadcrumb: { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.beeyonix.com/' },
        { '@type': 'ListItem', position: 2, name: 'Services', item: canonical }
      ] }
    };
    let script = document.getElementById('beeyonix-services-structured-data');
    if (!script) { script = document.createElement('script'); script.id = 'beeyonix-services-structured-data'; script.type = 'application/ld+json'; document.head.appendChild(script); }
    script.textContent = JSON.stringify(schema);
    return () => { const old = document.getElementById('beeyonix-services-structured-data'); if (old) old.remove(); };
  }, [services]);
  const descriptions = {
    '/custom-apps': ['CUSTOM APPLICATIONS', 'Software built around your real workflow.', 'Dashboards, portals, internal tools and business workflows scoped around your users and operating needs.'],
    '/websites': ['WEBSITE DESIGN & DEVELOPMENT', 'Make the first impression count.', 'Plan and build a responsive business website with a clear message, intuitive structure and enquiry path.'],
    '/low-code-websites': ['WORDPRESS & SHOPIFY', 'Keep the design considered and the content manageable.', 'Build or customise a content-managed website or storefront with practical editing controls.'],
    '/maintenance-websites': ['MAINTENANCE & LANDING PAGES', 'Keep improving after launch.', 'Update content, fix issues and create focused pages for new services, offers or campaigns.'],
    '/hosting': ['HOSTING & DEPLOYMENT', 'Get from build to launch with a clear checklist.', 'Prepare hosting, domain settings, environment configuration and production verification.'],
    '/ai-tools': ['PLANNED AI PRODUCTS', 'Explore the product roadmap in progress.', 'See the ideas BeeYonix is evaluating for lead follow-up, tender intelligence and compliance workflows.'],
  };
  const serviceSteps = [
    ['01', 'Understand the need', 'Clarify users, objectives, existing tools and the problem to solve.'],
    ['02', 'Define a practical scope', 'Agree priorities, deliverables, dependencies and review points.'],
    ['03', 'Design, build & test', 'Develop the experience in manageable stages and validate key flows.'],
    ['04', 'Launch & hand over', 'Check agreed release requirements and document the next steps.'],
  ];
  return <>
    <section className="sxp-hero sxp-index-hero">{playHeroVideo && <video className="sxp-hero-video" autoPlay muted loop playsInline preload="none" poster="/assets/images/beeyonix-hero-poster.webp" aria-hidden="true"><source src="/assets/images/beeyonix-hero.mp4" type="video/mp4"/></video>}<div className="sxp-hero-overlay"/><div className="sxp-hero-gridlines"/><div className="shell sxp-hero-inner"><div className="sxp-hero-copy rv"><nav className="sxp-crumb" aria-label="Breadcrumb"><Link to="/">Home</Link><span>/</span><span aria-current="page">Services</span></nav><Eyebrow light>STAGE 1 · CLIENT SERVICES</Eyebrow><h1>Digital services designed around the way your business works.</h1><p className="sxp-hero-sub">From custom applications and business websites to content-managed platforms, maintenance and deployment, BeeYonix helps turn requirements into practical digital experiences.</p><div className="sxp-hero-actions"><button className="sxp-btn sxp-btn-yellow" onClick={openEnquiry}>Discuss Your Project <ArrowRight size={17}/></button><Link className="sxp-btn sxp-btn-outline" to="/work">See Our Approach <ArrowUpRight size={16}/></Link></div><div className="sxp-proof-row"><span><Check size={14}/>Requirements-led</span><span><Check size={14}/>Responsive by design</span><span><Check size={14}/>Clear handover</span></div></div><div className="rv"><div className="sxp-index-visual"><div className="sxp-index-ring ring-a"/><div className="sxp-index-ring ring-b"/><div className="sxp-index-core"><img src="/assets/images/beeyonix-mark.webp" alt=""/><b>Digital delivery</b><small>One clear direction</small></div>{services.slice(0,5).map((s,i)=>{ const I=s.icon; return <div key={s.slug} className={`sxp-index-node idx-node-${i+1}`}><span><I size={16}/></span><div><b>{s.title}</b><small>{s.tags?.[0] || 'Built around requirements'}</small></div></div>; })}</div></div></div><div className="sxp-hero-foot"><div className="shell"><span><i/>BEEYONIX · DIGITAL SERVICES</span><span>Custom applications · Websites · Deployment</span><span>Stage 2 AI products are in planning.</span></div></div></section>

    <section className="sxp-index-services"><div className="shell"><div className="sxp-section-heading rv"><Eyebrow>OUR SERVICES</Eyebrow><h2>Choose a starting point. Build around the real requirement.</h2><p>Explore our current service areas. If your project spans multiple areas, describe the overall goal and we can discuss how the pieces fit together.</p></div><div className="sxp-index-list">{services.map((s, i) => { const I=s.icon; const d=descriptions[s.slug] || [s.title.toUpperCase(),s.title,s.desc]; return <article className={`sxp-index-service ${i%2?'reverse':''} rv`} key={s.slug}><div className="sxp-index-service-art"><div className="sxp-art-grid"/><div className="sxp-art-window"><div className="sxp-art-window-top"><i/><i/><i/><span>{String(i+1).padStart(2,'0')} / SERVICE</span></div><div className="sxp-art-window-main"><div className="sxp-art-window-mark"><I size={25}/></div><div className="sxp-art-lines"><i/><i/><i/></div><div className="sxp-art-mini-panels"><span/><span/><span/></div><div className="sxp-art-track"><i style={{'--fill':`${64+i*6}%`}}/></div></div></div><span className="sxp-art-float float-l">{d[0]}</span><span className="sxp-art-float float-r"><Check size={13}/> Scope-led</span></div><div className="sxp-index-service-copy"><span className="sxp-index-kicker">{d[0]}</span><h3>{d[1]}</h3><p>{d[2]}</p><div className="sxp-index-tags">{s.tags?.map(t=><span key={t}>{t}</span>)}</div><div className="sxp-index-actions"><Link className="sxp-text-link" to={s.slug}>Explore this service <ArrowRight size={16}/></Link><button type="button" onClick={openEnquiry}>Discuss a requirement <ArrowUpRight size={15}/></button></div></div></article>; })}</div></div></section>

    <section className="sxp-index-process"><div className="shell"><div className="sxp-section-heading rv"><Eyebrow light>HOW WE WORK</Eyebrow><h2>A clear path from brief to delivery.</h2><p>Every project is different, but a visible process helps keep expectations and decisions aligned.</p></div><div className="sxp-index-process-grid">{serviceSteps.map(([n,t,d],i)=>{const I=PROCESS_ICONS[i];return <article className="sxp-index-process-card rv" key={n}><div><span>{n}</span><I size={20}/></div><h3>{t}</h3><p>{d}</p></article>;})}</div></div></section>

    <section className="sxp-index-areas"><div className="shell sxp-index-areas-grid"><div className="rv"><Eyebrow>COMMON BUSINESS NEEDS</Eyebrow><h2>Start with the challenge, not a technology trend.</h2><p>We can help clarify a requirement when the right starting point is not obvious yet. Bring the current workflow, the audience you need to reach or the outcome you want to make possible.</p><button className="sxp-btn sxp-btn-dark" onClick={openEnquiry}>Talk through your requirement <ArrowRight size={16}/></button></div><div className="sxp-area-list rv">{[['A manual process needs structure','Explore whether a small application or workflow could help.'],['The website no longer represents the business','Review the page structure, messaging and conversion path.'],['Content updates are too difficult','Consider CMS sections or platform controls that fit the team.'],['A launch is approaching','Check deployment, domains, forms, metadata and handover tasks.']].map(([t,d],i)=><article key={t}><span>0{i+1}</span><div><h3>{t}</h3><p>{d}</p></div><ArrowUpRight size={17}/></article>)}</div></div></section>

    <section className="sxp-final-cta"><div className="shell sxp-final-inner"><div className="sxp-final-orbit" aria-hidden="true"/><div className="rv"><Eyebrow light>LET'S BUILD IT RIGHT</Eyebrow><h2>Tell us what needs to work better.</h2><p>Share the business requirement, website goal or technical challenge. We will help clarify a sensible next step.</p></div><div className="sxp-final-actions rv"><button className="sxp-btn sxp-btn-yellow" onClick={openEnquiry}>Start a Conversation <ArrowRight size={17}/></button><a className="sxp-contact-link" href="mailto:contact@beeyonix.com">contact@beeyonix.com <ArrowUpRight size={15}/></a></div></div></section>
  </>;
}
