-- The Unmuted Experience: initial schema
-- Apply with the Supabase CLI (`supabase db push`) or paste into the SQL editor.

create extension if not exists pgcrypto;

-- ───────── helpers ─────────
create or replace function public.set_updated_at() returns trigger
language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;

-- ───────── admin_profiles ─────────
create table public.admin_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  full_name text,
  role text not null default 'editor' check (role in ('admin', 'editor')),
  created_at timestamptz not null default now()
);

-- Authorization helper used by every RLS policy. security definer so it can read admin_profiles under RLS.
create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admin_profiles where id = auth.uid());
$$;
revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

-- ───────── editions ─────────
create table public.editions (
  id uuid primary key default gen_random_uuid(),
  year integer not null unique check (year between 2000 and 2200),
  title text not null,
  tagline text not null default '',
  description text not null default '',
  event_date date not null,
  start_time time,
  timezone text not null default 'Africa/Accra',
  venue_name text not null,
  venue_address text,
  map_url text,
  registration_mode text not null default 'closed' check (registration_mode in ('closed', 'interest', 'open')),
  registration_url text,
  admission_info text,
  schedule jsonb not null default '[]'::jsonb,
  hero_image_url text,
  is_current boolean not null default false,
  status text not null default 'upcoming' check (status in ('upcoming', 'live', 'past')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create unique index editions_one_current on public.editions (is_current) where is_current;
create trigger editions_updated before update on public.editions for each row execute function public.set_updated_at();

-- ───────── artists ─────────
create table public.artists (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name text not null,
  role_title text,
  bio text,
  image_url text,
  socials jsonb not null default '{}'::jsonb,
  music_links jsonb not null default '[]'::jsonb,
  featured boolean not null default false,
  is_published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index artists_featured_idx on public.artists (featured, sort_order);
create trigger artists_updated before update on public.artists for each row execute function public.set_updated_at();

create table public.edition_artists (
  edition_id uuid not null references public.editions(id) on delete cascade,
  artist_id uuid not null references public.artists(id) on delete cascade,
  sort_order integer not null default 0,
  primary key (edition_id, artist_id)
);
create index edition_artists_artist_idx on public.edition_artists (artist_id);

-- ───────── media_assets ─────────
create table public.media_assets (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('image', 'video')),
  url text not null,
  thumbnail_url text,
  title text,
  alt_text text,
  collection text,
  edition_id uuid references public.editions(id) on delete set null,
  storage_path text,
  sort_order integer not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);
create index media_assets_edition_idx on public.media_assets (edition_id, sort_order);
create index media_assets_collection_idx on public.media_assets (collection);

-- ───────── announcements ─────────
create table public.announcements (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  body text,
  link_url text,
  link_label text,
  is_active boolean not null default true,
  published_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);
create index announcements_active_idx on public.announcements (is_active, published_at desc);

-- ───────── site_settings (key/value jsonb) ─────────
-- Keys used by the app: about, vision, mission, founder, socials, contact, beliefs, future_initiatives
create table public.site_settings (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);
create trigger site_settings_updated before update on public.site_settings for each row execute function public.set_updated_at();

-- ───────── registrations ─────────
create table public.registrations (
  id uuid primary key default gen_random_uuid(),
  edition_id uuid not null references public.editions(id) on delete cascade,
  full_name text not null check (char_length(full_name) between 2 and 120),
  email text not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  phone text,
  guests integer not null default 1 check (guests between 1 and 10),
  notes text check (char_length(notes) <= 1000),
  consent boolean not null check (consent),
  created_at timestamptz not null default now()
);
create unique index registrations_unique_email on public.registrations (edition_id, lower(email));

-- ───────── applications ─────────
create table public.volunteer_applications (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(full_name) between 2 and 120),
  email text not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  phone text,
  interest text not null,
  message text check (char_length(message) <= 2000),
  consent boolean not null check (consent),
  status text not null default 'new' check (status in ('new', 'reviewing', 'accepted', 'declined', 'archived')),
  admin_notes text,
  created_at timestamptz not null default now()
);
create index volunteer_applications_status_idx on public.volunteer_applications (status, created_at desc);

create table public.artist_applications (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(full_name) between 2 and 120),
  stage_name text,
  email text not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  phone text,
  church_or_ministry text,
  role_type text not null,
  music_link text,
  bio text check (char_length(bio) <= 2000),
  consent boolean not null check (consent),
  status text not null default 'new' check (status in ('new', 'reviewing', 'accepted', 'declined', 'archived')),
  admin_notes text,
  created_at timestamptz not null default now()
);
create index artist_applications_status_idx on public.artist_applications (status, created_at desc);

create table public.partnership_applications (
  id uuid primary key default gen_random_uuid(),
  organisation text not null check (char_length(organisation) between 2 and 160),
  contact_name text not null check (char_length(contact_name) between 2 and 120),
  email text not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  phone text,
  partnership_type text not null check (partnership_type in ('church', 'sponsor', 'ministry_partner', 'creative', 'other')),
  message text check (char_length(message) <= 2000),
  consent boolean not null check (consent),
  status text not null default 'new' check (status in ('new', 'reviewing', 'accepted', 'declined', 'archived')),
  admin_notes text,
  created_at timestamptz not null default now()
);
create index partnership_applications_status_idx on public.partnership_applications (status, created_at desc);

create table public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 120),
  email text not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  subject text,
  message text not null check (char_length(message) between 5 and 4000),
  consent boolean not null check (consent),
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);
create index contact_messages_read_idx on public.contact_messages (is_read, created_at desc);

-- ───────── Row level security ─────────
alter table public.admin_profiles enable row level security;
alter table public.editions enable row level security;
alter table public.artists enable row level security;
alter table public.edition_artists enable row level security;
alter table public.media_assets enable row level security;
alter table public.announcements enable row level security;
alter table public.site_settings enable row level security;
alter table public.registrations enable row level security;
alter table public.volunteer_applications enable row level security;
alter table public.artist_applications enable row level security;
alter table public.partnership_applications enable row level security;
alter table public.contact_messages enable row level security;

-- Public read of published website content.
create policy "public read editions" on public.editions for select to anon, authenticated using (true);
create policy "public read artists" on public.artists for select to anon, authenticated using (is_published);
create policy "public read edition_artists" on public.edition_artists for select to anon, authenticated using (true);
create policy "public read media" on public.media_assets for select to anon, authenticated using (is_published);
create policy "public read announcements" on public.announcements for select to anon, authenticated using (is_active);
create policy "public read settings" on public.site_settings for select to anon, authenticated using (true);

-- Admin full access. Form tables have NO anon policies: public submissions are inserted only
-- by server actions using the service-role key (after validation, honeypot and rate limiting).
create policy "admin all editions" on public.editions for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin all artists" on public.artists for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin all edition_artists" on public.edition_artists for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin all media" on public.media_assets for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin all announcements" on public.announcements for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin all settings" on public.site_settings for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin all registrations" on public.registrations for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin all volunteer" on public.volunteer_applications for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin all artist apps" on public.artist_applications for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin all partnership" on public.partnership_applications for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin all contact" on public.contact_messages for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin read own profile" on public.admin_profiles for select to authenticated using (id = auth.uid() or public.is_admin());
-- admin_profiles rows are created manually (see docs/ADMIN_SETUP.md); no client-side writes.

-- ───────── Storage ─────────
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('site-media', 'site-media', true, 4194304, array['image/jpeg', 'image/png', 'image/webp', 'image/avif'])
on conflict (id) do nothing;

create policy "public read site-media" on storage.objects for select to anon, authenticated using (bucket_id = 'site-media');
create policy "admin insert site-media" on storage.objects for insert to authenticated with check (bucket_id = 'site-media' and public.is_admin());
create policy "admin update site-media" on storage.objects for update to authenticated using (bucket_id = 'site-media' and public.is_admin());
create policy "admin delete site-media" on storage.objects for delete to authenticated using (bucket_id = 'site-media' and public.is_admin());
