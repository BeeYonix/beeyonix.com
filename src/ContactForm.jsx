import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { trackContactInitiated } from './marketing.js';

const PHONE = '6362638317';
const EMAIL = 'beeyonixtech@gmail.com';
const WA_URL = `https://wa.me/91${PHONE}`;
const RECAPTCHA_SITE_KEY = import.meta.env.VITE_RECAPTCHA_SITE_KEY || '';
const SERVICE_OPTIONS = ['Custom Application Development','Website Design & Development','WordPress / Shopify Website','Website Maintenance / Landing Page','Hosting & Deployment','AI Tools / Automation','Other'];
let recaptchaLoadPromise;

function loadRecaptchaApi() {
  if (!RECAPTCHA_SITE_KEY) return Promise.resolve(null);
  if (window.grecaptcha?.execute) return Promise.resolve(window.grecaptcha);
  if (!recaptchaLoadPromise) {
    recaptchaLoadPromise = new Promise((resolve, reject) => {
      const existing = document.getElementById('beeyonix-recaptcha-script');
      const script = existing || document.createElement('script');
      script.src = `https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(RECAPTCHA_SITE_KEY)}&badge=bottomright`;
      script.id = 'beeyonix-recaptcha-script';
      script.async = true;
      script.onload = () => window.grecaptcha ? resolve(window.grecaptcha) : reject(new Error('Google reCAPTCHA could not be initialized.'));
      script.onerror = () => reject(new Error('Google reCAPTCHA could not load.'));
      if (!existing) document.head.appendChild(script);
    });
  }
  return recaptchaLoadPromise;
}
function getRecaptchaToken(action = 'enquiry') {
  return loadRecaptchaApi().then(api => {
    if (!api) return null;
    return new Promise((resolve, reject) => api.ready(() => api.execute(RECAPTCHA_SITE_KEY, { action }).then(resolve, reject)));
  });
}
async function submitVerifiedEnquiry(lead) {
  const token = await getRecaptchaToken('enquiry');
  const response = await fetch('/api/submit-enquiry', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ token, action: 'enquiry', lead })
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok || !result.ok) throw new Error(result.error || 'Verification failed. Please try again.');
  return result;
}

export default function ContactForm({ compact = false, defaultService = '', onSuccess }) {
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [whatsAppTarget, setWhatsAppTarget] = useState('');

  async function submit(e) {
    e.preventDefault();
    if (submitting) return;
    const fd = new FormData(e.currentTarget);
    const d = Object.fromEntries(fd.entries());
    const cleanName = String(d.name || '').trim();
    const cleanPhone = String(d.phone || '').trim();
    const cleanEmail = String(d.email || '').trim();
    const cleanService = String(d.service || defaultService || '').trim();
    const cleanMessage = String(d.message || '').trim();
    if (!d.consent) return setError('Please accept the terms to continue.');
    if (!cleanService) return setError('Please choose a service.');
    if (cleanMessage.length < 5) return setError('Please add a short description of your requirement.');
    if (cleanName.length < 2 || !/^[A-Za-z]+([ '.-][A-Za-z]+)*$/.test(cleanName)) return setError('Please enter a valid name.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleanEmail)) return setError('Please enter a valid email address.');
    if (!/^((\+91)?[0-9]{10})$/.test(cleanPhone.replace(/[\s-]/g, ''))) return setError('Please enter a valid 10-digit mobile number.');

    const msg = ['Hello BeeYonix, I would like to discuss a project.', '', `Name: ${cleanName}`, `Mobile: ${cleanPhone}`, `Email: ${cleanEmail}`, `Service: ${cleanService}`, `Requirement: ${cleanMessage}`].join('\n');
    const destination = `${WA_URL}?text=${encodeURIComponent(msg)}`;
    setWhatsAppTarget(destination);
    setError('');

    // Without BeeYonix reCAPTCHA credentials, this is an explicit WhatsApp hand-off, not stored lead delivery.
    if (!RECAPTCHA_SITE_KEY) {
      trackContactInitiated(cleanService);
      window.open(destination, '_blank', 'noopener,noreferrer');
      setStatus('whatsapp');
      onSuccess?.();
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitVerifiedEnquiry({ name: cleanName, phone: cleanPhone, email: cleanEmail, service: cleanService, message: cleanMessage, consent: true });
      trackContactInitiated(cleanService);
      if (result.delivery === 'whatsapp') {
        window.open(destination, '_blank', 'noopener,noreferrer');
        setStatus('whatsapp');
      } else {
        setStatus('received');
      }
      onSuccess?.();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not verify the enquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  if (status) return <div className="sent show form-success"><div className="success-mark"><Check size={28}/></div><h3>{status === 'received' ? 'Thank you! We’ve received your enquiry.' : 'Thank you for reaching out.'}</h3><p>{status === 'received' ? 'Your details have been submitted successfully. BeeYonix will review your requirement and get back to you.' : <>Your enquiry has been prepared in WhatsApp. Please press <b>Send</b> in WhatsApp to share it with BeeYonix.</>}</p>{whatsAppTarget && <a className="btn btn-primary form-wa-continue" href={whatsAppTarget} target="_blank" rel="noreferrer">{status === 'received' ? 'Also contact us on WhatsApp' : 'Continue to WhatsApp'} <ArrowUpRight size={16}/></a>}<a className="tlink" href={`mailto:${EMAIL}`}>Or email us directly <ArrowRight size={16}/></a><button className="btn btn-ghost" onClick={() => { setStatus(''); setError(''); }} type="button">Send another enquiry</button></div>;

  return <form className={`form bx-form ${compact ? 'compact' : ''}`} onSubmit={submit} noValidate><div className="fgrid">
    <div className="field"><label className="sr-only" htmlFor={compact ? 'popup-name' : 'contact-name'}>Name *</label><input id={compact ? 'popup-name' : 'contact-name'} name="name" autoComplete="name" placeholder="Name *" required/></div>
    <div className="field"><label className="sr-only" htmlFor={compact ? 'popup-phone' : 'contact-phone'}>Mobile No *</label><input id={compact ? 'popup-phone' : 'contact-phone'} name="phone" autoComplete="tel" type="tel" placeholder="Mobile No *" required/></div>
    <div className="field full"><label className="sr-only" htmlFor={compact ? 'popup-email' : 'contact-email'}>Email Id *</label><input id={compact ? 'popup-email' : 'contact-email'} name="email" autoComplete="email" type="email" placeholder="Email Id *" required/></div>
    <div className="field full"><label className="sr-only" htmlFor={compact ? 'popup-service' : 'contact-service'}>Service interested in *</label><select id={compact ? 'popup-service' : 'contact-service'} name="service" defaultValue={defaultService} required><option value="">Service Interested In *</option>{SERVICE_OPTIONS.map(x => <option key={x}>{x}</option>)}</select></div>
    <div className="field full"><label className="sr-only" htmlFor={compact ? 'popup-message' : 'contact-message'}>Tell us about your requirement *</label><textarea id={compact ? 'popup-message' : 'contact-message'} name="message" placeholder="Tell us about your requirement *" rows={compact ? 3 : 4} required/></div>
    </div><div className="consent"><label className="consent-label"><input type="checkbox" name="consent" required/><span><b>*</b> I accept the <Link to="/terms">Terms and Conditions</Link> and <Link to="/privacy-policy">Privacy Policy</Link>.</span></label></div>{RECAPTCHA_SITE_KEY && <p className="recaptcha-terms">Protected by reCAPTCHA. Google’s <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">Privacy Policy</a> and <a href="https://policies.google.com/terms" target="_blank" rel="noreferrer">Terms of Service</a> apply.</p>}{error && <p className="err show form-error" role="alert">{error}</p>}<button className="btn btn-primary form-submit" type="submit" disabled={submitting}>{submitting ? 'Verifying…' : <>Send Enquiry <ArrowRight size={17}/></>}</button><p className="form-note">{RECAPTCHA_SITE_KEY ? 'Your enquiry is verified before submission. If online delivery is not configured yet, you can continue in WhatsApp.' : 'Your enquiry opens a pre-filled WhatsApp message for you to review and send.'}</p></form>;
}
