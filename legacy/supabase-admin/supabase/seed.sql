-- Confirmed facts only. Start time, admission and schedule stay empty until the team confirms them in /admin.
insert into public.editions (year, title, tagline, description, event_date, venue_name, venue_address, hero_image_url, is_current, status)
values (
  2026,
  'The Unmuted Experience 2026',
  'The beginning of something greater.',
  'The inaugural edition of The Unmuted Experience: an evening of urban gospel music, contemporary worship and ministry, gathered for one purpose, to glorify Jesus Christ.',
  '2026-12-23',
  'Gospel Light International Church, Fruitful Youth Auditorium',
  'Nungua Beach Drive, Nungua, Accra, Ghana',
  '/images/concert/event-flyer.jpg',
  true,
  'upcoming'
)
on conflict (year) do nothing;

-- Lineup named on the official flyer. Add roles, bios and portraits in /admin.
insert into public.artists (slug, name, featured, sort_order) values
  ('dj-paloma', 'DJ Paloma', true, 0),
  ('christ-bwoy', 'Christ Bwoy', true, 1),
  ('dj-princz', 'DJ Princz', true, 2),
  ('scott-evans', 'Scott Evans', true, 3)
on conflict (slug) do nothing;

insert into public.edition_artists (edition_id, artist_id, sort_order)
select e.id, a.id, a.sort_order from public.editions e join public.artists a on a.slug in ('dj-paloma','christ-bwoy','dj-princz','scott-evans')
where e.year = 2026
on conflict do nothing;
