const GA4_ID = import.meta.env.VITE_GA4_MEASUREMENT_ID || 'G-2XQT05FH1M';
const GOOGLE_ADS_ID = import.meta.env.VITE_GOOGLE_ADS_ID || '';
const GOOGLE_ADS_CONVERSION_LABEL = import.meta.env.VITE_GOOGLE_ADS_CONVERSION_LABEL || '';
const META_PIXEL_ID = import.meta.env.VITE_META_PIXEL_ID || '';
let initialized = false;

function appendScript(src, id) {
  if (id && document.getElementById(id)) return;
  const script = document.createElement('script');
  if (id) script.id = id;
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
}

export function initMarketing() {
  if (initialized || typeof window === 'undefined') return;
  initialized = true;
  const googleTagId = GA4_ID || GOOGLE_ADS_ID;
  if (googleTagId) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function gtag() { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    if (GA4_ID) window.gtag('config', GA4_ID, { send_page_view: false });
    if (GOOGLE_ADS_ID && GOOGLE_ADS_ID !== GA4_ID) window.gtag('config', GOOGLE_ADS_ID, { send_page_view: false });
    appendScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(googleTagId)}`, 'beeyonix-google-tag');
  }
  if (META_PIXEL_ID) {
    if (!window.fbq) {
      const fbq = function fbq() {
        if (fbq.callMethod) fbq.callMethod.apply(fbq, arguments);
        else fbq.queue.push(arguments);
      };
      fbq.queue = [];
      fbq.version = '2.0';
      fbq.loaded = true;
      window.fbq = fbq;
    }
    window.fbq('init', META_PIXEL_ID);
    appendScript('https://connect.facebook.net/en_US/fbevents.js', 'beeyonix-meta-pixel');
  }
}

export function trackPageView(path) {
  if (GA4_ID && window.gtag) window.gtag('event', 'page_view', { page_path: path, page_location: `${window.location.origin}${path}` });
  if (META_PIXEL_ID && window.fbq) window.fbq('track', 'PageView');
}

export function trackContactInitiated(service) {
  if (GA4_ID && window.gtag) window.gtag('event', 'contact_initiated', { service_name: service, contact_method: 'whatsapp' });
  if (GOOGLE_ADS_ID && GOOGLE_ADS_CONVERSION_LABEL && window.gtag) {
    window.gtag('event', 'conversion', { send_to: `${GOOGLE_ADS_ID}/${GOOGLE_ADS_CONVERSION_LABEL}`, value: 1.0, currency: 'INR' });
  }
  if (META_PIXEL_ID && window.fbq) window.fbq('track', 'Contact', { content_name: service, contact_method: 'WhatsApp' });
}
