import type { ApplicationStatus, LinkItem, ScheduleItem, SocialLinks } from "@/lib/types";

export interface EditionRow {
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
  registration_mode: "closed" | "interest" | "open";
  registration_url: string | null;
  admission_info: string | null;
  schedule: ScheduleItem[];
  hero_image_url: string | null;
  is_current: boolean;
  status: "upcoming" | "live" | "past";
}

export interface ArtistRow {
  id: string;
  slug: string;
  name: string;
  role_title: string | null;
  bio: string | null;
  image_url: string | null;
  socials: SocialLinks;
  music_links: LinkItem[];
  featured: boolean;
  is_published: boolean;
  sort_order: number;
}

export interface MediaRow {
  id: string;
  kind: "image" | "video";
  url: string;
  thumbnail_url: string | null;
  title: string | null;
  alt_text: string | null;
  collection: string | null;
  edition_id: string | null;
  storage_path: string | null;
  sort_order: number;
  is_published: boolean;
  created_at: string;
}

export interface AnnouncementRow {
  id: string;
  title: string;
  body: string | null;
  link_url: string | null;
  link_label: string | null;
  is_active: boolean;
  published_at: string;
}

export const STATUSES: ApplicationStatus[] = ["new", "reviewing", "accepted", "declined", "archived"];

export const APPLICATION_TABLES = {
  volunteer: "volunteer_applications",
  artist: "artist_applications",
  partnership: "partnership_applications",
} as const;
