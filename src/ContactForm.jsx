import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { trackContactInitiated } from './marketing.js';

const EMAIL = 'contact@beeyonix.com';
const SERVICE_OPTIONS = ['Custom Application Development','Website Design & Development','WordPress / Shopify Website','Website Maintenance / Landing Page','Hosting & Deployment','AI Tools / Automation','Other'];

async function submitEnquiry(lead, companyWebsite) {
  const response = await fetch('/api/submit-enquiry', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ lead, company_website: companyWebsite, source_path: window.location.pathname || '/contact' })
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok || !result.ok) throw new Error(result.error || 'Your enquiry could not be sent. Please try again.');
  return result;
}

export default function ContactForm({ compact = false, defaultService = '', onSuccess }) {
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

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

    setError('');
    setSubmitting(true);
    try {
      await submitEnquiry({ name: cleanName, phone: cleanPhone, email: cleanEmail, service: cleanService, message: cleanMessage, consent: true }, d.company_website);
      trackContactInitiated(cleanService);
      setStatus('received');
      onSuccess?.();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Your enquiry could not be sent. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  if (status) return <div className="sent show form-success"><div className="success-mark"><Check size={28}/></div><h3>Thank you! We’ve received your enquiry.</h3><p>Your details have been saved securely. The BeeYonix team will review your requirement and get back to you.</p><a className="tlink" href={`mailto:${EMAIL}`}>Email us directly <ArrowRight size={16}/></a><button className="btn btn-ghost" onClick={() => { setStatus(''); setError(''); }} type="button">Send another enquiry</button></div>;

  return <form className={`form bx-form ${compact ? 'compact' : ''}`} onSubmit={submit} noValidate><div className="fgrid">
    <div className="field"><label className="sr-only" htmlFor={compact ? 'popup-name' : 'contact-name'}>Name *</label><input id={compact ? 'popup-name' : 'contact-name'} name="name" autoComplete="name" maxLength={100} placeholder="Name *" required/></div>
    <div className="field"><label className="sr-only" htmlFor={compact ? 'popup-phone' : 'contact-phone'}>Mobile No *</label><input id={compact ? 'popup-phone' : 'contact-phone'} name="phone" autoComplete="tel" inputMode="tel" maxLength={16} type="tel" placeholder="Mobile No *" required/></div>
    <div className="field full"><label className="sr-only" htmlFor={compact ? 'popup-email' : 'contact-email'}>Email Id *</label><input id={compact ? 'popup-email' : 'contact-email'} name="email" autoComplete="email" maxLength={254} type="email" placeholder="Email Id *" required/></div>
    <div className="field full"><label className="sr-only" htmlFor={compact ? 'popup-service' : 'contact-service'}>Service interested in *</label><select id={compact ? 'popup-service' : 'contact-service'} name="service" defaultValue={defaultService} required><option value="">Service Interested In *</option>{SERVICE_OPTIONS.map(x => <option key={x}>{x}</option>)}</select></div>
    <div className="field full"><label className="sr-only" htmlFor={compact ? 'popup-message' : 'contact-message'}>Tell us about your requirement *</label><textarea id={compact ? 'popup-message' : 'contact-message'} name="message" maxLength={5000} placeholder="Tell us about your requirement *" rows={compact ? 3 : 4} required/></div>
    <div aria-hidden="true" style={{position:'absolute',left:'-10000px',top:'auto',width:1,height:1,overflow:'hidden'}}><label htmlFor={compact ? 'popup-company-website' : 'contact-company-website'}>Leave this field empty</label><input id={compact ? 'popup-company-website' : 'contact-company-website'} name="company_website" tabIndex={-1} autoComplete="off"/></div>
    </div><div className="consent"><label className="consent-label"><input type="checkbox" name="consent" required/><span><b>*</b> I accept the <Link to="/terms">Terms and Conditions</Link> and <Link to="/privacy-policy">Privacy Policy</Link>.</span></label></div>{error && <p className="err show form-error" role="alert">{error}</p>}<button className="btn btn-primary form-submit" type="submit" disabled={submitting}>{submitting ? 'Sending…' : <>Send Enquiry <ArrowRight size={17}/></>}</button><p className="form-note">Your enquiry is sent securely to the BeeYonix team.</p></form>;
}
