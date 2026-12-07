# Admin guide

## Signing in
Go to `/admin/login` with the email and password of a user listed in `admin_profiles`. Access is checked on the server for every page and action, and again by database RLS.

## Sections
- **Editions:** create editions, set date, start time, venue, description, schedule, registration mode (`closed`, `interest`, `open`) and admission text.
- **Artists:** add profiles, upload portraits, set featured status, manage social and music links.
- **Media:** upload images (max 4 MB each) or add video links; organise collections.
- **Content:** about text, vision and mission, founder profile, announcements, social links, contact details.
- **Applications:** volunteer, artist and partnership submissions with status updates.
- **Registrations:** list, statistics and CSV export (shown when registration is enabled).

Changes appear on the public site within about 60 seconds.

## Rotating keys
- **Service-role key:** Supabase > Settings > API > roll the key, update `SUPABASE_SERVICE_ROLE_KEY` in Vercel, redeploy.
- **Anon key:** same screen; update `NEXT_PUBLIC_SUPABASE_ANON_KEY` and redeploy.
- **Removing an admin:** `delete from admin_profiles where email = '...';` (and delete the Auth user).
