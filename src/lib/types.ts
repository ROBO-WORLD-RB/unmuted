export type RegistrationMode = "closed" | "interest" | "open";
export type EditionStatus = "upcoming" | "live" | "past";
export type ApplicationStatus = "new" | "reviewing" | "accepted" | "declined" | "archived";

export interface LinkItem {
  label: string;
  url: string;
}

export interface SocialLinks {
  instagram?: string;
  facebook?: string;
  youtube?: string;
  tiktok?: string;
  x?: string;
  spotify?: string;
  appleMusic?: string;
  website?: string;
}

export interface ScheduleItem {
  time: string;
  title: string;
  description?: string;
}

export interface Edition {
  id: string;
  year: number;
  title: string;
  tagline: string;
  description: string;
  /** Calendar date, YYYY-MM-DD, in the event timezone. */
  eventDate: string;
  /** 24h HH:mm in the event timezone. null until confirmed. */
  startTime: string | null;
  timezone: string;
  venueName: string;
  venueAddress: string | null;
  mapUrl: string | null;
  registrationMode: RegistrationMode;
  registrationUrl: string | null;
  /** Free text set by admins, e.g. price/ticketing. null until confirmed. */
  admissionInfo: string | null;
  schedule: ScheduleItem[];
  heroImageUrl: string | null;
  isCurrent: boolean;
  status: EditionStatus;
  /** True for built-in fallback data that is not coming from the database. */
  isFallback?: boolean;
}

export interface Artist {
  id: string;
  slug: string;
  name: string;
  roleTitle: string | null;
  bio: string | null;
  imageUrl: string | null;
  socials: SocialLinks;
  musicLinks: LinkItem[];
  featured: boolean;
  sortOrder: number;
}

export type MediaKind = "image" | "video";

export interface MediaAsset {
  id: string;
  kind: MediaKind;
  /** Public image URL, or video page/embed/file URL. */
  url: string;
  thumbnailUrl: string | null;
  title: string | null;
  altText: string | null;
  collection: string | null;
  editionId: string | null;
  sortOrder: number;
}

export interface Announcement {
  id: string;
  title: string;
  body: string | null;
  linkUrl: string | null;
  linkLabel: string | null;
  publishedAt: string;
}

export interface AboutContent {
  headline: string;
  intro: string;
  paragraphs: string[];
}

export interface FounderProfile {
  name: string;
  title: string;
  /** null renders the editable placeholder. */
  bio: string | null;
  imageUrl: string | null;
  links: LinkItem[];
}

export interface ContactInfo {
  email: string | null;
  phone: string | null;
  whatsapp: string | null;
  address: string | null;
}

export interface SiteSettings {
  about: AboutContent;
  vision: string;
  mission: string;
  founder: FounderProfile;
  socials: SocialLinks;
  contact: ContactInfo;
  beliefs: string[];
  futureInitiatives: { title: string; description: string }[];
}

export interface SiteData {
  settings: SiteSettings;
  edition: Edition;
  artists: Artist[];
  media: MediaAsset[];
  announcements: Announcement[];
}
