import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { seoData } from '../src/seo-data.js';

const outDir = path.resolve('dist');
const template = await readFile(path.join(outDir, 'index.html'), 'utf8');
const escapeHtml = (value) => String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const canonicalFor = (route) => `https://www.beeyonix.com${route === '/' ? '/' : route}`;
function replaceMeta(html, regex, replacement) {
  if (!regex.test(html)) throw new Error(`Expected metadata tag not found: ${regex}`);
  return html.replace(regex, replacement);
}
const staticSections = {
  '/': ['Custom software and website development for business', 'BeeYonix turns business requirements into dependable digital products. We design responsive business websites and build custom applications, internal tools, portals, dashboards and workflows around the people who use them. We also support WordPress and Shopify websites, maintenance, hosting and deployment. Our approach starts with your goals and constraints, then moves through structure, design, development, review and handover. BeeYonix is developing practical AI tools for business workflows; those product concepts are in planning and are not currently available.'],
  '/about': ['About BeeYonix', 'BeeYonix is a digital product and development company focused on translating business requirements into useful software and websites. Our work spans custom applications, responsive business websites, WordPress and Shopify, maintenance and production deployment. We begin by understanding the users, workflow, goals and constraints. Then we shape the right scope, build and review the experience, and prepare a practical handover. Our product roadmap also explores AI tools for lead follow-up, tender intelligence and compliance workflows. These concepts are planned for a future stage and are not currently live products.'],
  '/services': ['Digital services', 'BeeYonix provides custom application development, website design and development, WordPress and Shopify builds, website maintenance, landing pages, hosting and deployment support. Choose a service based on the problem to solve, or combine disciplines when a project spans multiple needs.'],
  '/custom-apps': ['Custom application development', 'BeeYonix plans and builds custom business applications around your users, requirements and existing systems. Projects can include internal tools, workflow applications, customer portals, dashboards and integrations. We start by mapping the current process and the outcomes the software should support, then define a practical scope, user flows and milestones. Development is reviewed against agreed requirements, with attention to accessibility, maintainability, security considerations and deployment readiness. Each project is shaped to its actual operational needs rather than forcing a generic product into the workflow.'],
  '/websites': ['Website design and development', 'BeeYonix designs and develops responsive business websites with clear content structure, thoughtful visual design and purposeful enquiry paths. We plan the sitemap and page hierarchy around your audience and goals, then build an experience that works across mobile, tablet and desktop. The work can include content presentation, calls to action, forms, accessibility foundations, descriptive metadata, internal links and launch checks. A content management system can be included when your team needs to update pages without code changes.'],
  '/low-code-websites': ['WordPress and Shopify development', 'BeeYonix builds and customises WordPress websites and Shopify storefronts for teams that need practical content controls. Work can include theme configuration, page templates, responsive design, product and collection structure, editable sections and integrations agreed for the project. We consider how the site will be maintained after launch, how visitors find key information and how the store or website supports its business purpose.'],
  '/maintenance-websites': ['Website maintenance and landing pages', 'BeeYonix helps keep websites current through scoped content updates, bug fixes, technical checks and focused landing page development. Maintenance work can include reviewing forms, links, responsive behavior and page metadata, then prioritising improvements based on your goals. Campaign and service landing pages are planned around one clear audience, message and next step. The exact work and response expectations are agreed before a maintenance engagement begins.'],
  '/hosting': ['Website hosting and deployment', 'BeeYonix helps prepare websites and applications for production. Launch support can cover deployment configuration, hosting guidance, domain and DNS coordination, environment settings, SSL checks, form delivery and verification of key pages. We document practical handover details so your team understands the selected setup. Hosting, domain, email and third-party service costs are separate unless an agreed proposal says otherwise.'],
  '/ai-tools': ['Planned AI tools for business workflows', 'BeeYonix is exploring AI product concepts for lead recovery and receptionist workflows, tender intelligence, and compliance management. These ideas are in planning and are not yet available products. The roadmap is intended to address practical business workflows such as responding to missed enquiries, reviewing tender information and organising compliance records. Current BeeYonix services are custom applications, websites and related digital delivery.'],
  '/roadmap': ['BeeYonix product roadmap', 'BeeYonix’s roadmap has two stages. Stage 1 focuses on client services: custom applications, business websites, WordPress and Shopify development, maintenance and deployment support. Stage 2 explores in-house software and AI product concepts for lead follow-up, tender intelligence and compliance management. Roadmap concepts are illustrative and do not mean a product is available or has a confirmed release date.'],
  '/work': ['Our approach to digital projects', 'BeeYonix approaches custom software and website projects through discovery, solution shaping, build and review, then validation and handover. We clarify the users, goals, constraints and scope first. We map the information architecture or application flows, agree on a visual direction and identify technical needs. Development progresses through reviewable milestones, with checks for functional behavior, responsive states, accessibility and launch readiness. The handover captures useful access and maintenance information.'],
  '/faq': ['Frequently asked questions', 'BeeYonix works on custom application development, responsive website design, WordPress and Shopify projects, maintenance, landing pages and hosting or deployment support. Scope, timeline and cost depend on the requirements and are discussed before a project begins. The team can help clarify the next step through an enquiry. AI tools for lead recovery, tender intelligence and compliance are roadmap concepts and are not currently available products.'],
  '/contact': ['Contact BeeYonix', 'Contact BeeYonix about custom application development, website design and development, WordPress or Shopify, website maintenance, hosting and deployment. Share the problem you want to solve, who will use the solution and any timing or technical constraints. BeeYonix can help clarify a practical scope and next step. Email contact@beeyonix.com or call +91 63626 38317.'],
  '/privacy-policy': ['Privacy policy', 'This policy explains how BeeYonix handles information you choose to provide through this website or when contacting the business. An enquiry may include your name, phone number, email address, service interest and a description of your requirement. BeeYonix uses these details to respond, discuss a possible project and maintain limited business follow-up records where needed. Enquiry information is not sold. Communication through WhatsApp or email is also subject to the relevant provider’s privacy practices. Information is retained only as long as reasonably needed to respond or maintain relevant business records. For questions or correction requests, email contact@beeyonix.com or call +91 63626 38317.'],
  '/terms': ['Website terms and conditions', 'These terms cover use of the BeeYonix website. Website descriptions are informational and do not constitute a project quote, contract or delivery commitment. Client work is governed by a separately agreed scope, estimate, timeline, payment terms and project conditions. Product roadmap concepts are not a representation that a product is available or guaranteed to launch. Visitors must not misuse the site, attempt unauthorised access, interfere with its operation or submit unlawful or harmful material. External links are provided for convenience and follow the third party’s terms. BeeYonix aims to keep the website accurate and accessible but does not guarantee uninterrupted service. Questions can be sent to contact@beeyonix.com or +91 63626 38317.'],
};
function staticContent(route) {
  const [heading, copy] = staticSections[route];
  return `<div class="seo-static-content"><h1>${escapeHtml(heading)}</h1><p>${escapeHtml(copy)}</p><nav aria-label="BeeYonix services"><a href="/services">Digital services</a> · <a href="/custom-apps">Custom applications</a> · <a href="/websites">Website development</a> · <a href="/contact">Contact BeeYonix</a></nav></div>`;
}
function htmlForRoute(route, [title, description]) {
  const canonical = canonicalFor(route);
  let html = template;
  html = html.replace(/(<div id="root">)[\s\S]*?(<\/div>\s*<noscript)/, (_match, opening, closing) => `${opening}${staticContent(route)}${closing}`);
  const prerenderedRoot = html.match(/<div id="root">([\s\S]*?)<\/div>\s*<noscript/i);
  if (!prerenderedRoot || (prerenderedRoot[1].match(/class="seo-static-content"/g) || []).length !== 1) {
    throw new Error(`Expected exactly one static content section for ${route}.`);
  }
  html = html.replace(/<title>[^<]*<\/title>/i, `<title>${escapeHtml(title)}</title>`);
  html = replaceMeta(html, /<meta\s+name="description"[^>]*>/i, `<meta name="description" content="${escapeHtml(description)}" />`);
  html = replaceMeta(html, /<link\s+rel="canonical"[^>]*>/i, `<link rel="canonical" href="${canonical}" />`);
  html = replaceMeta(html, /<meta\s+property="og:title"[^>]*>/i, `<meta property="og:title" content="${escapeHtml(title)}" />`);
  html = replaceMeta(html, /<meta\s+property="og:description"[^>]*>/i, `<meta property="og:description" content="${escapeHtml(description)}" />`);
  html = replaceMeta(html, /<meta\s+property="og:url"[^>]*>/i, `<meta property="og:url" content="${canonical}" />`);
  html = replaceMeta(html, /<meta\s+name="twitter:title"[^>]*>/i, `<meta name="twitter:title" content="${escapeHtml(title)}" />`);
  html = replaceMeta(html, /<meta\s+name="twitter:description"[^>]*>/i, `<meta name="twitter:description" content="${escapeHtml(description)}" />`);
  const twitterUrl = /<meta\s+name="twitter:url"[^>]*>/i;
  if (twitterUrl.test(html)) html = html.replace(twitterUrl, `<meta name="twitter:url" content="${canonical}" />`);
  else html = html.replace('</head>', `    <meta name="twitter:url" content="${canonical}" />\n  </head>`);
  // The first HTML response gets a WebPage node. Dedicated React pages add richer schema on load.
  // Only pages without their own runtime schema get a static breadcrumb node, avoiding duplicate graph IDs.
  if (route === '/' || route === '/privacy-policy' || route === '/terms') {
    const pageId = `${canonical}#webpage`;
    const graph = [{ '@type': route === '/' ? 'HomePage' : 'WebPage', '@id': pageId, url: canonical, name: title, description, isPartOf: { '@id': 'https://www.beeyonix.com/#website' }, about: { '@id': 'https://www.beeyonix.com/#organization' }, inLanguage: 'en-IN' }];
    if (route !== '/') {
      const currentLabel = route === '/terms' ? 'Terms & Conditions' : 'Privacy Policy';
      graph.push({ '@type': 'BreadcrumbList', '@id': `${canonical}#breadcrumb`, itemListElement: [ { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.beeyonix.com/' }, { '@type': 'ListItem', position: 2, name: currentLabel, item: canonical } ] });
    }
    const staticSchema = `<script id="beeyonix-prerender-page-schema" type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })}</script>`;
    html = html.replace('</head>', `  ${staticSchema}\n  </head>`);
  }
  return html;
}
for (const [route, metadata] of Object.entries(seoData)) {
  const routeHtml = htmlForRoute(route, metadata);
  if (route === '/') {
    await writeFile(path.join(outDir, 'index.html'), routeHtml);
  } else {
    const folder = path.join(outDir, route.replace(/^\//, ''));
    await mkdir(folder, { recursive: true });
    await writeFile(path.join(folder, 'index.html'), routeHtml);
  }
}
console.log(`Generated SEO-aware entry HTML for ${Object.keys(seoData).length} BeeYonix routes.`);
