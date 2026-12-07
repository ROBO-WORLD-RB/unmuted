# Setup

## 1. Environment variables

Copy `.env.example` to `.env.local` and fill in:

| Variable | Where | Notes |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | public | Production URL, no trailing slash. Used for canonical URLs, sitemap, Open Graph. |
| `NEXT_PUBLIC_SUPABASE_URL` | public | Supabase Settings > API. |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | public | Safe in the browser: Row Level Security protects data. |
| `SUPABASE_SERVICE_ROLE_KEY` | **server only** | Never prefix with `NEXT_PUBLIC_`. Used only by public form server actions to insert submissions. |

Without Supabase variables the site still renders using confirmed defaults, public forms return "This form is not connected yet", and `/admin` redirects to login with a not-configured notice. Nothing pretends to save.

## 2. Supabase project

1. Create a project at supabase.com.
2. Run `supabase/migrations/0001_init.sql` (SQL editor, or `supabase db push` with the CLI). It creates all tables, indexes, RLS policies, the `is_admin()` helper and the public `site-media` storage bucket (4 MB limit, images only) with admin-only write policies.
3. Run `supabase/seed.sql` to create the 2026 edition with confirmed facts only (date and venue). Start time, admission and schedule stay empty until set in `/admin`.

## 3. First admin

1. Supabase > Authentication > Users > Add user (email + password, tick "Auto confirm").
2. In the SQL editor:

```sql
insert into admin_profiles (id, email, role)
select id, email, 'admin' from auth.users where email = 'you@example.com';
```

3. Sign in at `/admin/login`. Users without an `admin_profiles` row are rejected by `requireAdmin()` and by RLS.

Disable public sign-ups: Authentication > Providers > Email > turn off "Allow new users to sign up".

## 4. Vercel

1. Import the repository, framework preset Next.js.
2. Add the four variables above for Production and Preview (`vercel env add` or the dashboard). Mark the service-role key as sensitive.
3. Set `NEXT_PUBLIC_SITE_URL` to the final domain, then redeploy.

## 5. Content freshness

Public pages revalidate every 60 seconds (`revalidate = 60`), so admin edits appear on the public site within about a minute.

## 6. Spam protection

Forms use server-side zod validation, a hidden honeypot, a minimum fill time (2 s) and a best-effort in-memory rate limit (5 submits per 10 minutes per IP, per server instance). For stricter protection add Vercel BotID or a shared store (Upstash) as an optional upgrade.

## 7. Outstanding configuration

- Supabase project, keys and migrations (above).
- First admin user.
- Confirmed event start time, admission details, schedule and registration mode (set in `/admin`).
- Real images (see `public/images/IMAGE_ASSET_GUIDE.md`).
- Contact details, social links, Jeffrey De Rapper biography and links (set in `/admin`).
- Privacy policy and terms reviewed by the team before launch.
