import { z } from "zod";
import { DEFAULT_ARTISTS, DEFAULT_EDITION, DEFAULT_SETTINGS } from "./defaults";
import { createPublicClient } from "./supabase/public";
import type {
  Announcement,
  Artist,
  Edition,
  LinkItem,
  MediaAsset,
  ScheduleItem,
  SiteData,
  SiteSettings,
  SocialLinks,
} from "./types";

/**
 * Public read layer. Cookie-free anon client, so pages stay cacheable via their `revalidate`
 * (the (site) layout sets 60s: admin edits show up on the public site within about a minute).
 * Every function falls back to confirmed-only defaults when Supabase is missing or a query fails.
 */

const linkItem = z.object({ label: z.string(), url: z.string() });
const scheduleItem = z.object({ time: z.string(), title: z.string(), description: z.string().optional() });
const socials = z.record(z.string(), z.string()).transform((v) => v as SocialLinks);

const settingSchemas = {
  about: z.object({ headline: z.string(), intro: z.string(), paragraphs: z.array(z.string()) }),
  vision: z.string(),
  mission: z.string(),
  founder: z.object({
    name: z.string(),
    title: z.string(),
    bio: z.string().nullable(),
    imageUrl: z.string().nullable(),
    links: z.array(linkItem),
  }),
  socials,
  contact: z.object({
    email: z.string().nullable(),
    phone: z.string().nullable(),
    whatsapp: z.string().nullable(),
    address: z.string().nullable(),
  }),
  beliefs: z.array(z.string()),
  future_initiatives: z.array(z.object({ title: z.string(), description: z.string() })),
} as const;

export async function getSiteSettings(): Promise<SiteSettings> {
  const db = createPublicClient();
  if (!db) return DEFAULT_SETTINGS;
  const { data, error } = await db.from("site_settings").select("key, value");
  if (error || !data) return DEFAULT_SETTINGS;

  const out: SiteSettings = { ...DEFAULT_SETTINGS };
  for (const row of data as { key: string; value: unknown }[]) {
    switch (row.key) {
      case "about": {
        const p = settingSchemas.about.safeParse(row.value);
        if (p.success) out.about = p.data;
        break;
      }
      case "vision": {
        const p = settingSchemas.vision.safeParse(row.value);
        if (p.success) out.vision = p.data;
        break;
      }
      case "mission": {
        const p = settingSchemas.mission.safeParse(row.value);
        if (p.success) out.mission = p.data;
        break;
      }
      case "founder": {
        const p = settingSchemas.founder.safeParse(row.value);
        if (p.success) out.founder = p.data;
        break;
      }
      case "socials": {
        const p = settingSchemas.socials.safeParse(row.value);
        if (p.success) out.socials = p.data;
        break;
      }
      case "contact": {
        const p = settingSchemas.contact.safeParse(row.value);
        if (p.success) out.contact = p.data;
        break;
      }
      case "beliefs": {
        const p = settingSchemas.beliefs.safeParse(row.value);
        if (p.success && p.data.length) out.beliefs = p.data;
        break;
      }
      case "future_initiatives": {
        const p = settingSchemas.future_initiatives.safeParse(row.value);
        if (p.success && p.data.length) out.futureInitiatives = p.data;
        break;
      }
    }
  }
  return out;
}

interface EditionRow {
  id: string;
  year: number;
  title: string;
  tagline: string;
  description: string;
  event_date: string;
  start_time: string | null;
  timezone: string;
  venue_name: string;
  venue_address: string | null;
  map_url: string | null;
  registration_mode: Edition["registrationMode"];
  registration_url: string | null;
  admission_info: string | null;
  schedule: unknown;
  hero_image_url: string | null;
  is_current: boolean;
  status: Edition["status"];
}

function toEdition(r: EditionRow): Edition {
  const schedule = z.array(scheduleItem).safeParse(r.schedule);
  return {
    id: r.id,
    year: r.year,
    title: r.title,
    tagline: r.tagline,
    description: r.description,
    eventDate: r.event_date,
    startTime: r.start_time ? r.start_time.slice(0, 5) : null,
    timezone: r.timezone,
    venueName: r.venue_name,
    venueAddress: r.venue_address,
    mapUrl: r.map_url,
    registrationMode: r.registration_mode,
    registrationUrl: r.registration_url,
    admissionInfo: r.admission_info,
    schedule: schedule.success ? (schedule.data as ScheduleItem[]) : [],
    heroImageUrl: r.hero_image_url,
    isCurrent: r.is_current,
    status: r.status,
  };
}

export async function getCurrentEdition(): Promise<Edition> {
  const db = createPublicClient();
  if (!db) return DEFAULT_EDITION;
  const { data: current, error } = await db.from("editions").select("*").eq("is_current", true).maybeSingle();
  if (error) return DEFAULT_EDITION;
  if (current) return toEdition(current as EditionRow);
  const { data: latest } = await db.from("editions").select("*").order("year", { ascending: false }).limit(1).maybeSingle();
  return latest ? toEdition(latest as EditionRow) : DEFAULT_EDITION;
}

export async function getEditions(): Promise<Edition[]> {
  const db = createPublicClient();
  if (!db) return [DEFAULT_EDITION];
  const { data, error } = await db.from("editions").select("*").order("year", { ascending: false });
  if (error || !data?.length) return [DEFAULT_EDITION];
  return (data as EditionRow[]).map(toEdition);
}

export async function getEditionByYear(year: number): Promise<Edition | null> {
  const db = createPublicClient();
  if (!db) return year === DEFAULT_EDITION.year ? DEFAULT_EDITION : null;
  const { data, error } = await db.from("editions").select("*").eq("year", year).maybeSingle();
  if (error) return year === DEFAULT_EDITION.year ? DEFAULT_EDITION : null;
  return data ? toEdition(data as EditionRow) : null;
}

interface ArtistRow {
  id: string;
  slug: string;
  name: string;
  role_title: string | null;
  bio: string | null;
  image_url: string | null;
  socials: unknown;
  music_links: unknown;
  featured: boolean;
  sort_order: number;
}

function toArtist(r: ArtistRow): Artist {
  const s = socials.safeParse(r.socials ?? {});
  const m = z.array(linkItem).safeParse(r.music_links ?? []);
  return {
    id: r.id,
    slug: r.slug,
    name: r.name,
    roleTitle: r.role_title,
    bio: r.bio,
    imageUrl: r.image_url,
    socials: s.success ? s.data : {},
    musicLinks: m.success ? (m.data as LinkItem[]) : [],
    featured: r.featured,
    sortOrder: r.sort_order,
  };
}

const ARTIST_COLS = "id, slug, name, role_title, bio, image_url, socials, music_links, featured, sort_order";

export async function getArtists(opts: { featuredOnly?: boolean; editionId?: string } = {}): Promise<Artist[]> {
  const db = createPublicClient();
  if (!db) return opts.editionId ? [] : DEFAULT_ARTISTS;

  if (opts.editionId) {
    const { data, error } = await db
      .from("edition_artists")
      .select(`sort_order, artists!inner(${ARTIST_COLS})`)
      .eq("edition_id", opts.editionId)
      .order("sort_order", { ascending: true });
    if (error || !data) return [];
    const rows = (data as unknown as { artists: ArtistRow | ArtistRow[] }[]).map((d) =>
      toArtist(Array.isArray(d.artists) ? d.artists[0] : d.artists),
    );
    return opts.featuredOnly ? rows.filter((a) => a.featured) : rows;
  }

  let q = db.from("artists").select(ARTIST_COLS);
  if (opts.featuredOnly) q = q.eq("featured", true);
  const { data, error } = await q.order("sort_order", { ascending: true }).order("name", { ascending: true });
  if (error || !data) return [];
  return (data as ArtistRow[]).map(toArtist);
}

export async function getArtistBySlug(slug: string): Promise<Artist | null> {
  const db = createPublicClient();
  if (!db) return DEFAULT_ARTISTS.find((a) => a.slug === slug) ?? null;
  const { data, error } = await db.from("artists").select(ARTIST_COLS).eq("slug", slug).maybeSingle();
  if (error || !data) return null;
  return toArtist(data as ArtistRow);
}

interface MediaRow {
  id: string;
  kind: MediaAsset["kind"];
  url: string;
  thumbnail_url: string | null;
  title: string | null;
  alt_text: string | null;
  collection: string | null;
  edition_id: string | null;
  sort_order: number;
}

export async function getMedia(opts: { editionId?: string } = {}): Promise<MediaAsset[]> {
  const db = createPublicClient();
  if (!db) return [];
  let q = db
    .from("media_assets")
    .select("id, kind, url, thumbnail_url, title, alt_text, collection, edition_id, sort_order");
  if (opts.editionId) q = q.eq("edition_id", opts.editionId);
  const { data, error } = await q.order("sort_order", { ascending: true }).order("created_at", { ascending: false });
  if (error || !data) return [];
  return (data as MediaRow[]).map((r) => ({
    id: r.id,
    kind: r.kind,
    url: r.url,
    thumbnailUrl: r.thumbnail_url,
    title: r.title,
    altText: r.alt_text,
    collection: r.collection,
    editionId: r.edition_id,
    sortOrder: r.sort_order,
  }));
}

export async function getAnnouncements(): Promise<Announcement[]> {
  const db = createPublicClient();
  if (!db) return [];
  const { data, error } = await db
    .from("announcements")
    .select("id, title, body, link_url, link_label, published_at")
    .order("published_at", { ascending: false })
    .limit(5);
  if (error || !data) return [];
  return (
    data as {
      id: string;
      title: string;
      body: string | null;
      link_url: string | null;
      link_label: string | null;
      published_at: string;
    }[]
  ).map((r) => ({
    id: r.id,
    title: r.title,
    body: r.body,
    linkUrl: r.link_url,
    linkLabel: r.link_label,
    publishedAt: r.published_at,
  }));
}

export async function getSiteData(): Promise<SiteData> {
  const [settings, edition, artists, media, announcements] = await Promise.all([
    getSiteSettings(),
    getCurrentEdition(),
    getArtists({ featuredOnly: true }),
    getMedia(),
    getAnnouncements(),
  ]);
  return { settings, edition, artists, media, announcements };
}
