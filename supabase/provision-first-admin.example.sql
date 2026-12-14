-- Run only after creating the intended admin user under Supabase Dashboard > Authentication > Users.
-- Replace the email and display name below. This does not create an Auth account or set a password.

insert into public.admin_users (user_id, email, full_name)
select id, email, 'BeeYonix Admin'
from auth.users
where lower(email) = lower('REPLACE_WITH_ADMIN_EMAIL')
on conflict (user_id) do update
set email = excluded.email,
    full_name = excluded.full_name,
    is_active = true;

-- Confirm the allow-list entry:
select user_id, email, full_name, is_active, created_at
from public.admin_users
where lower(email) = lower('REPLACE_WITH_ADMIN_EMAIL');
