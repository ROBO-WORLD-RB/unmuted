# The Unmuted Experience

Official website for The Unmuted Experience, a Christ-centred urban gospel movement presented by Jeffrey De Rapper.
First edition: 23 December 2026, Gospel Light International Church, Fruitful Youth Auditorium, Nungua.

Stack: Next.js 16 (App Router) · TypeScript · Tailwind v4 · Anime.js 5 · Supabase (Postgres, Auth, Storage) · Vercel.

## Run locally

```bash
npm install
cp .env.example .env.local   # fill in Supabase values (optional for a frontend-only preview)
npm run dev
```

Without Supabase the site renders from confirmed-only defaults (`src/lib/defaults.ts`), forms return an honest
"not connected" error, and `/admin` redirects to login with a not-configured notice.

## Documentation

- `docs/SETUP.md` – Supabase project, migrations, seed, storage, first admin, Vercel env vars, outstanding configuration.
- `docs/ADMIN_SETUP.md` – what each admin section does.
- `public/images/IMAGE_ASSET_GUIDE.md` – every image, filename, size and where it appears. Missing images fall back to gradients.
- `MASTER_BUILD_DIRECTIVE.md` – the original brief.

## Structure

- `src/app/(site)` public pages · `src/app/admin` protected dashboard · `src/app/api/admin` CSV export
- `src/lib/data.ts` public read layer (Supabase with defaults fallback) · `src/lib/actions` form server actions
- `src/lib/auth/admin.ts` `requireAdmin()` gate, called in every admin page/action/route; RLS `is_admin()` enforces it again
- `src/lib/motion` motion tokens and reusable Anime.js reveals · `src/components/graphics` music SVG/CSS graphics
- `supabase/migrations`, `supabase/seed.sql` schema, RLS and storage policies

## Notes

- Public form inserts use the service-role key server-side only (`SUPABASE_SERVICE_ROLE_KEY`, never `NEXT_PUBLIC_`).
- Admin edits show on public pages within about 60 seconds (page revalidation) or sooner where the admin action revalidates.
- The in-memory form rate limit is best-effort per server instance; add BotID or a shared store for stronger protection.
- Privacy and Terms are drafts and must be reviewed by the organisation before launch.
- Animation code follows the Anime.js editor conventions (literal ids). The editor itself is a dev dependency and is not wired into the app yet; see AGENTS.md.
