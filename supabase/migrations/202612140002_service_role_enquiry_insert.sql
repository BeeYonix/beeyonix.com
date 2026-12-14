-- Allow the server-only Vercel endpoint to insert contact enquiries.
-- Do not grant this to anon/authenticated; those roles remain denied.
grant insert on table public.enquiries to service_role;
