function parseBody(body) {
  if (body && typeof body === 'object') return body;
  if (typeof body === 'string') {
    try { return JSON.parse(body); } catch { return {}; }
  }
  return {};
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
  if (!url || !secretKey) throw new Error('Enquiry storage is not configured.');

  const response = await fetch(`${url}/rest/v1/enquiries`, {
    method: 'POST',
    headers: {
      apikey: secretKey,
      'Content-Type': 'application/json',
      Prefer: 'return=minimal',
    },
    body: JSON.stringify({
      name: lead.name,
      phone: lead.phone,
      email: lead.email,
      service: lead.service,
      message: lead.message,
      consent: lead.consent,
      source_path: sourcePath || '/contact',
      status: 'new',
    }),
  });
  if (!response.ok) {
    const responseText = await response.text().catch(() => '');
    let detail = {};
    try { detail = JSON.parse(responseText); } catch { /* Keep a short plain-text diagnostic below. */ }
    const code = String(detail.code || 'unknown').slice(0, 40);
    const message = String(detail.message || responseText || 'No response detail').replace(/[\r\n]+/g, ' ').slice(0, 180);
    const keyKind = secretKey.startsWith('sb_secret_') ? 'secret-key' : secretKey.startsWith('sb_publishable_') ? 'publishable-key' : secretKey.startsWith('eyJ') ? 'legacy-jwt' : 'unknown-key-format';
    const serverRef = new URL(url).hostname.split('.')[0];
    const clientUrl = String(process.env.VITE_SUPABASE_URL || '').replace(/\/$/, '');
    const clientRef = clientUrl ? new URL(clientUrl).hostname.split('.')[0] : '';
    throw new Error(`Supabase enquiry storage failed (${response.status}; ${code}; ${keyKind}; server=${serverRef}; client-match=${Boolean(clientRef && clientRef === serverRef)}): ${message}`);
  }
}

// Best-effort per-instance throttling helps limit automated spam without
// adding a challenge or hidden input to the visitor's form.
const rateBuckets = new Map();
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT = 8;
function isRateLimited(req) {
  const ip = String(req.headers['x-vercel-forwarded-for'] || req.headers['x-forwarded-for'] || 'unknown').split(',')[0].trim();
  const now = Date.now();
  const existing = rateBuckets.get(ip);
  if (!existing || now - existing.startedAt > RATE_WINDOW_MS) {
    rateBuckets.set(ip, { startedAt: now, count: 1 });
    return false;
  }
  existing.count += 1;
  return existing.count > RATE_LIMIT;
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed.' });
  }

  const body = parseBody(req.body);
  if (isRateLimited(req)) return res.status(429).json({ ok: false, error: 'Too many enquiries were sent from this connection. Please try again in a few minutes.' });

  const check = validateLead(body.lead);
  if (check.error) return res.status(400).json({ ok: false, error: check.error });
  const sourcePath = typeof body.source_path === 'string' && body.source_path.startsWith('/')
    ? body.source_path.slice(0, 300)
    : '/contact';

  try {
    await storeEnquiryInSupabase(check.lead, sourcePath);
    return res.status(200).json({ ok: true, delivery: 'admin' });
  } catch (error) {
    console.error('BeeYonix enquiry could not be saved in Supabase:', error instanceof Error ? error.message : 'Unknown error');
    return res.status(503).json({ ok: false, error: 'We could not save your enquiry just now. Please try again or email contact@beeyonix.com.' });
  }
}
