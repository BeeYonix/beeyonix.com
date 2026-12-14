function parseBody(body) {
  if (body && typeof body === 'object') return body;
  if (typeof body === 'string') {
    try { return JSON.parse(body); } catch { return {}; }
  }
  return {};
}
function validEntryKey(value) {
  return typeof value === 'string' && /^entry\.\d+$/.test(value.trim());
}
function validateLead(lead) {
  const name = String(lead?.name || '').trim();
  const phone = String(lead?.phone || '').trim();
  const email = String(lead?.email || '').trim();
  const service = String(lead?.service || '').trim();
  const message = String(lead?.message || '').trim();
  const consent = lead?.consent === true;
  if (!consent) return { error: 'Please accept the terms to continue.' };
  if (name.length < 2 || name.length > 100 || !/^[A-Za-z]+([ '.-][A-Za-z]+)*$/.test(name)) return { error: 'Please enter a valid name.' };
  if (!/^((\+91)?[0-9]{10})$/.test(phone.replace(/[\s-]/g, ''))) return { error: 'Please enter a valid 10-digit mobile number.' };
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return { error: 'Please enter a valid email address.' };
  if (service.length < 2 || service.length > 120) return { error: 'Please choose a valid service.' };
  if (message.length < 5 || message.length > 5000) return { error: 'Please enter a requirement between 5 and 5,000 characters.' };
  return { lead: { name, phone, email, service, message, consent } };
}

async function storeEnquiryInSupabase(lead, sourcePath) {
  const url = String(process.env.SUPABASE_URL || '').replace(/\/$/, '');
  const secretKey = process.env.SUPABASE_SECRET_KEY || '';
  // Preserve the pre-existing WhatsApp / Google Forms hand-off until the new
  // server-only Supabase secret is configured in the deployment environment.
  if (!url || !secretKey) return { configured: false };
  const response = await fetch(`${url}/rest/v1/enquiries`, {
    method: 'POST',
    headers: {
      // sb_secret_* is an API key, not a JWT: keep it in apikey only.
      apikey: secretKey,
      'Content-Type': 'application/json',
      Prefer: 'return=minimal',
    },
    body: JSON.stringify({
      name: lead.name, phone: lead.phone, email: lead.email, service: lead.service,
      message: lead.message, consent: lead.consent, source_path: sourcePath || '/contact',
      status: 'new',
    }),
  });
  if (!response.ok) {
    const body = await response.text().catch(() => '');
    throw new Error(`Supabase enquiry storage failed (${response.status}): ${body.slice(0, 300)}`);
  }
  return { configured: true };
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed.' });
  }

  const secret = process.env.RECAPTCHA_SECRET_KEY;
  const body = parseBody(req.body);
  const token = body.token;
  const action = body.action;
  if (action !== 'enquiry') return res.status(400).json({ ok: false, error: 'Invalid verification action. Please refresh and try again.' });
  if (typeof token === 'string' && token.length > 10000) return res.status(400).json({ ok: false, error: 'Invalid verification token. Please try again.' });
  const check = validateLead(body.lead);
  if (check.error) return res.status(400).json({ ok: false, error: check.error });
  if (!secret) return res.status(503).json({ ok: false, error: 'BeeYonix enquiry verification is not configured yet.' });
  if (typeof token !== 'string' || token.length < 10) return res.status(400).json({ ok: false, error: 'Verification token is missing. Please try again.' });

  try {
    const verify = await fetch('https://www.google.com/recaptcha/api/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ secret, response: token }),
    });
    if (!verify.ok) throw new Error('Google verification service returned an error.');
    const captcha = await verify.json();
    const allowedHosts = (process.env.RECAPTCHA_ALLOWED_HOSTNAMES || 'beeyonix.com,www.beeyonix.com,localhost,127.0.0.1')
      .split(',').map(host => host.trim().toLowerCase()).filter(Boolean);
    const hostname = String(captcha.hostname || '').toLowerCase();
    const hostOk = Boolean(hostname) && allowedHosts.includes(hostname) && !hostname.endsWith('.');
    const scoreOk = typeof captcha.score === 'number' && captcha.score >= 0.5;
    const actionOk = captcha.action === action;
    if (!captcha.success || !scoreOk || !actionOk || !hostOk) {
      return res.status(403).json({ ok: false, error: 'Verification failed. Please try again.' });
    }

    try {
      await storeEnquiryInSupabase(check.lead, typeof body.source_path === 'string' ? body.source_path.slice(0, 300) : '/contact');
    } catch (storageError) {
      console.error('BeeYonix enquiry database storage failed:', storageError);
      return res.status(503).json({ ok: false, error: 'Your enquiry could not be saved just now. Please try again or contact BeeYonix on WhatsApp.' });
    }

    const responseUrl = process.env.GOOGLE_FORMS_RESPONSE_URL;
    const ENTRY_KEYS = {
      name: process.env.GOOGLE_FORMS_ENTRY_NAME,
      phone: process.env.GOOGLE_FORMS_ENTRY_PHONE,
      email: process.env.GOOGLE_FORMS_ENTRY_EMAIL,
      service: process.env.GOOGLE_FORMS_ENTRY_SERVICE,
      message: process.env.GOOGLE_FORMS_ENTRY_MESSAGE,
      consent: process.env.GOOGLE_FORMS_ENTRY_CONSENT,
    };
    // Until a BeeYonix-owned Google Form is configured, fall back to WhatsApp after verification.
    if (!responseUrl) return res.status(200).json({ ok: true, delivery: 'whatsapp' });

    const missingMapping = Object.values(ENTRY_KEYS).some(key => !validEntryKey(key));
    if (missingMapping) return res.status(503).json({ ok: false, error: 'The enquiry form destination is not fully configured. Please contact BeeYonix on WhatsApp.' });
    let parsedUrl;
    try { parsedUrl = new URL(responseUrl); } catch { return res.status(503).json({ ok: false, error: 'The enquiry destination URL is invalid.' }); }
    if (parsedUrl.hostname !== 'docs.google.com' || !parsedUrl.pathname.endsWith('/formResponse')) {
      return res.status(503).json({ ok: false, error: 'The enquiry destination must be a Google Forms formResponse URL.' });
    }

    const lead = check.lead;
    const fields = new URLSearchParams();
    fields.set(ENTRY_KEYS.name.trim(), lead.name);
    fields.set(ENTRY_KEYS.phone.trim(), lead.phone);
    fields.set(ENTRY_KEYS.email.trim(), lead.email);
    fields.set(ENTRY_KEYS.service.trim(), lead.service);
    fields.set(ENTRY_KEYS.message.trim(), lead.message);
    fields.set(ENTRY_KEYS.consent.trim(), 'Yes');
    const formResponse = await fetch(responseUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: fields,
      redirect: 'follow',
    });
    if (!formResponse.ok) return res.status(502).json({ ok: false, error: 'Your enquiry could not be submitted. Please try again or use WhatsApp.' });
    return res.status(200).json({ ok: true, delivery: 'google_forms' });
  } catch {
    return res.status(502).json({ ok: false, error: 'Could not complete verification or submit your enquiry. Please try again.' });
  }
}
