const SUPABASE_URL = String(import.meta.env.VITE_SUPABASE_URL || '').replace(/\/$/, '');
const SUPABASE_PUBLISHABLE_KEY = String(import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || '');
const SESSION_KEY = 'beeyonix.supabase.session.v1';

export function isSupabaseConfigured() {
  return Boolean(SUPABASE_URL && SUPABASE_PUBLISHABLE_KEY);
}

function readSession() {
  try {
    const value = localStorage.getItem(SESSION_KEY);
    return value ? JSON.parse(value) : null;
  } catch {
    return null;
  }
}

function writeSession(session) {
  try {
    if (session) localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    else localStorage.removeItem(SESSION_KEY);
  } catch {
    // Storage can be unavailable in privacy-restricted browser contexts.
  }
}

function authHeaders(accessToken) {
  const headers = {
    apikey: SUPABASE_PUBLISHABLE_KEY,
    'Content-Type': 'application/json',
  };
  // Supabase sb_publishable_* keys are API keys, not JWTs. Authorization is
  // included only when we have a real Auth access token for a signed-in user.
  if (accessToken) headers.Authorization = `Bearer ${accessToken}`;
  return headers;
}

async function readResponse(response) {
  const text = await response.text();
  let body = null;
  try { body = text ? JSON.parse(text) : null; } catch { body = text; }
  if (!response.ok) {
    const message = body?.msg || body?.message || body?.error_description || body?.error || body?.hint || `Request failed (${response.status}).`;
    throw new Error(String(message));
  }
  return body;
}

export async function signInWithPassword(email, password) {
  if (!isSupabaseConfigured()) throw new Error('Supabase is not configured. Add the VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY environment variables.');
  const response = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`, {
    method: 'POST',
    headers: { apikey: SUPABASE_PUBLISHABLE_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: email.trim(), password }),
  });
  const data = await readResponse(response);
  const session = {
    access_token: data.access_token,
    refresh_token: data.refresh_token,
    token_type: data.token_type || 'bearer',
    expires_at: Math.floor(Date.now() / 1000) + Number(data.expires_in || 3600),
    user: data.user,
  };
  writeSession(session);
  return session;
}

export async function getSession({ refresh = true } = {}) {
  let session = readSession();
  if (!session?.access_token) return null;
  const expiresAt = Number(session.expires_at || 0);
  if (refresh && expiresAt && expiresAt < Math.floor(Date.now() / 1000) + 90) {
    try {
      const response = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=refresh_token`, {
        method: 'POST',
        headers: { apikey: SUPABASE_PUBLISHABLE_KEY, 'Content-Type': 'application/json' },
        body: JSON.stringify({ refresh_token: session.refresh_token }),
      });
      const data = await readResponse(response);
      session = {
        access_token: data.access_token,
        refresh_token: data.refresh_token,
        token_type: data.token_type || 'bearer',
        expires_at: Math.floor(Date.now() / 1000) + Number(data.expires_in || 3600),
        user: data.user || session.user,
      };
      writeSession(session);
    } catch {
      writeSession(null);
      return null;
    }
  }
  return session;
}

export async function getCurrentUser() {
  const session = await getSession();
  if (!session) return null;
  const response = await fetch(`${SUPABASE_URL}/auth/v1/user`, { headers: authHeaders(session.access_token) });
  if (!response.ok) {
    if (response.status === 401) writeSession(null);
    return null;
  }
  return readResponse(response);
}

export async function signOut() {
  const session = await getSession({ refresh: false });
  if (session?.access_token) {
    try {
      await fetch(`${SUPABASE_URL}/auth/v1/logout`, { method: 'POST', headers: authHeaders(session.access_token) });
    } catch {
      // Always clear the local session even if the network request fails.
    }
  }
  writeSession(null);
}

async function request(path, { method = 'GET', body, prefer, headers = {}, token } = {}) {
  if (!isSupabaseConfigured()) throw new Error('Supabase is not configured. Check your VITE_SUPABASE_* environment variables.');
  const session = token ? null : await getSession();
  const accessToken = token || session?.access_token;
  const requestHeaders = { ...authHeaders(accessToken), ...headers };
  if (prefer) requestHeaders.Prefer = prefer;
  const response = await fetch(`${SUPABASE_URL}${path}`, {
    method,
    headers: requestHeaders,
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  return readResponse(response);
}

export async function selectRows(table, query = {}, { token } = {}) {
  const params = new URLSearchParams(query);
  return (await request(`/rest/v1/${encodeURIComponent(table)}?${params.toString()}`, { token })) || [];
}

export async function insertRow(table, values) {
  return request(`/rest/v1/${encodeURIComponent(table)}`, { method: 'POST', body: values, prefer: 'return=representation' });
}

export async function updateRows(table, query, values) {
  const params = new URLSearchParams(query);
  return request(`/rest/v1/${encodeURIComponent(table)}?${params.toString()}`, { method: 'PATCH', body: values, prefer: 'return=representation' });
}

export async function deleteRows(table, query) {
  const params = new URLSearchParams(query);
  return request(`/rest/v1/${encodeURIComponent(table)}?${params.toString()}`, { method: 'DELETE', prefer: 'return=minimal' });
}

export async function uploadBlogImage(file) {
  const session = await getSession();
  if (!session?.access_token) throw new Error('Please sign in again before uploading an image.');
  if (!(file instanceof File)) throw new Error('Choose a valid image file.');
  if (!/^image\/(jpeg|png|webp|gif|avif)$/.test(file.type)) throw new Error('Use a JPG, PNG, WebP, GIF or AVIF image.');
  if (file.size > 8 * 1024 * 1024) throw new Error('Images must be 8 MB or smaller.');
  const safeName = file.name.toLowerCase().replace(/[^a-z0-9.-]+/g, '-').replace(/^-+|-+$/g, '').slice(-90) || 'image';
  const path = `${new Date().toISOString().slice(0, 10)}/${crypto.randomUUID()}-${safeName}`;
  const response = await fetch(`${SUPABASE_URL}/storage/v1/object/blog-media/${path}`, {
    method: 'POST',
    headers: {
      apikey: SUPABASE_PUBLISHABLE_KEY,
      Authorization: `Bearer ${session.access_token}`,
      'Content-Type': file.type,
      'x-upsert': 'false',
    },
    body: file,
  });
  await readResponse(response);
  return `${SUPABASE_URL}/storage/v1/object/public/blog-media/${path}`;
}

export function getSupabaseProjectUrl() {
  return SUPABASE_URL;
}
