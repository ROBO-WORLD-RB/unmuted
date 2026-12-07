import { z } from "zod";

const httpsOnly = (v: string) => /^https:\/\/\S+$/i.test(v);
export const httpsUrl = z.string().trim().max(500).refine(httpsOnly, "Must be a full https:// URL");
export const optHttps = httpsUrl.nullable();

export const linkItem = z.object({ label: z.string().trim().min(1).max(60), url: httpsUrl });
export const linkItems = z.array(linkItem).max(12);

export const socials = z.object({
  instagram: optHttps,
  facebook: optHttps,
  youtube: optHttps,
  tiktok: optHttps,
  x: optHttps,
  spotify: optHttps,
  appleMusic: optHttps,
  website: optHttps,
});

export const scheduleItem = z.object({
  time: z.string().trim().min(1).max(40),
  title: z.string().trim().min(1).max(120),
  description: z.string().trim().max(400).optional(),
});

export const edition = z.object({
  year: z.coerce.number().int().min(2000).max(2200),
  title: z.string().trim().min(2).max(160),
  tagline: z.string().trim().max(200),
  description: z.string().trim().max(4000),
  event_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD"),
  start_time: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Use HH:mm").nullable(),
  venue_name: z.string().trim().min(2).max(200),
  venue_address: z.string().trim().max(300).nullable(),
  map_url: optHttps,
  registration_mode: z.enum(["closed", "interest", "open"]),
  registration_url: optHttps,
  admission_info: z.string().trim().max(1000).nullable(),
  status: z.enum(["upcoming", "live", "past"]),
  is_current: z.boolean(),
  schedule: z.array(scheduleItem).max(60),
});

export const artist = z.object({
  name: z.string().trim().min(2).max(120),
  role_title: z.string().trim().max(120).nullable(),
  bio: z.string().trim().max(3000).nullable(),
  featured: z.boolean(),
  is_published: z.boolean(),
  sort_order: z.coerce.number().int().min(0).max(9999),
  socials,
  music_links: linkItems,
});

export const mediaVideo = z.object({
  url: httpsUrl,
  title: z.string().trim().max(160).nullable(),
  collection: z.string().trim().max(80).nullable(),
  sort_order: z.coerce.number().int().min(0).max(9999),
});

export const mediaImageMeta = z.object({
  alt_text: z.string().trim().min(3, "Alt text is required").max(240),
  title: z.string().trim().max(160).nullable(),
  collection: z.string().trim().max(80).nullable(),
  sort_order: z.coerce.number().int().min(0).max(9999),
});

export const announcement = z.object({
  title: z.string().trim().min(2).max(160),
  body: z.string().trim().max(2000).nullable(),
  link_url: optHttps,
  link_label: z.string().trim().max(60).nullable(),
  is_active: z.boolean(),
});

export const statusEnum = z.enum(["new", "reviewing", "accepted", "declined", "archived"]);

export const settings = {
  about: z.object({
    headline: z.string().trim().min(2).max(160),
    intro: z.string().trim().min(2).max(1000),
    paragraphs: z.array(z.string().trim().min(1).max(2000)).max(12),
  }),
  vision: z.string().trim().min(2).max(1000),
  mission: z.string().trim().min(2).max(1000),
  founder: z.object({
    name: z.string().trim().min(2).max(120),
    title: z.string().trim().min(2).max(120),
    bio: z.string().trim().max(4000).nullable(),
    imageUrl: z.string().nullable(),
    links: linkItems,
  }),
  socials: socials.transform((s) => Object.fromEntries(Object.entries(s).filter(([, v]) => v))),
  contact: z.object({
    email: z.string().trim().email().max(200).nullable(),
    phone: z.string().trim().max(40).nullable(),
    whatsapp: z.string().trim().max(40).nullable(),
    address: z.string().trim().max(300).nullable(),
  }),
  beliefs: z.array(z.string().trim().min(1).max(400)).max(12),
  future_initiatives: z
    .array(z.object({ title: z.string().trim().min(1).max(100), description: z.string().trim().min(1).max(300) }))
    .max(12),
};
