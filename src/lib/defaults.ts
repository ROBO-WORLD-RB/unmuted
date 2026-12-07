import { ASSETS } from "./assets";
import type { Artist, Edition, SiteSettings } from "./types";

export const BRAND = {
  name: "The Unmuted Experience",
  shortName: "Unmuted",
  presenter: "Jeffrey De Rapper",
  declaration: "We will not be muted!",
  slogan: "One Sound. One Voice. One Kingdom.",
  supporting: "No Silence. No Limits. Just Jesus.",
} as const;

/** Fallback used until an admin saves content in the database. Only confirmed facts live here. */
export const DEFAULT_SETTINGS: SiteSettings = {
  about: {
    headline: "More than a concert. A movement.",
    intro:
      "The Unmuted Experience is a Christ-centred urban gospel movement founded on the conviction that the Gospel of Jesus Christ must never be silenced.",
    paragraphs: [
      "Presented by Jeffrey De Rapper, The Unmuted Experience is more than a concert. It is a platform, a vision and a growing movement committed to raising a generation that is bold about its faith, passionate about worship and unashamed to use its gifts and talents for the glory of God.",
      "Through urban gospel music, contemporary praise and worship, creative expression and impactful ministry, we seek to reach young people, inspire believers, encourage emerging Christian talents and create opportunities for people to encounter Jesus Christ.",
      "We believe that contemporary sounds and creative platforms can carry an eternal message without compromising the truth of the Gospel.",
      "We are committed to creating a platform where established and emerging gospel ministers, musicians, creatives, churches and young people can come together with one purpose: to glorify Jesus Christ.",
      "We are not gathering merely to entertain. We are gathering to worship, to proclaim Christ, to inspire a generation and to make His name known.",
    ],
  },
  vision:
    "To build a generation whose voices, gifts, creativity and influence become instruments for advancing God's Kingdom.",
  mission:
    "To create Christ-centred experiences that inspire worship, promote unity, develop Christian talents, spread the Gospel and encourage spiritual transformation.",
  beliefs: [
    "The Gospel of Jesus Christ must never be silenced.",
    "Contemporary sounds and creative platforms can carry an eternal message without compromising the truth of the Gospel.",
    "Every voice, gift and talent belongs to God and exists for His glory.",
    "Unity in worship is stronger than any one voice.",
  ],
  founder: {
    name: "Jeffrey De Rapper",
    title: "Presenter & Founder",
    bio: null,
    imageUrl: null,
    links: [],
  },
  socials: {},
  contact: { email: null, phone: null, whatsapp: null, address: null },
  futureInitiatives: [
    { title: "Annual Editions", description: "A yearly gathering that grows in reach, voices and impact." },
    { title: "Youth Engagements", description: "Spaces where young people encounter Jesus and find their voice." },
    { title: "Gospel Outreach", description: "Taking the message beyond the auditorium and into communities." },
    { title: "Talent Development", description: "Raising emerging Christian artists, musicians and creatives." },
    { title: "Collaborations", description: "Churches, ministers and creatives united for one purpose." },
    { title: "Kingdom-Impacting Initiatives", description: "Projects that carry the movement's mission year-round." },
  ],
};

/** Only confirmed facts: date and venue. Time, price and schedule are intentionally empty. */
export const DEFAULT_EDITION: Edition = {
  id: "fallback-2026",
  year: 2026,
  title: "The Unmuted Experience 2026",
  tagline: "The beginning of something greater.",
  description:
    "The inaugural edition of The Unmuted Experience: an evening of urban gospel music, contemporary worship and ministry, gathered for one purpose, to glorify Jesus Christ.",
  eventDate: "2026-12-23",
  startTime: null,
  timezone: "Africa/Accra",
  venueName: "Gospel Light International Church, Fruitful Youth Auditorium",
  venueAddress: "Nungua Beach Drive, Nungua, Accra, Ghana",
  mapUrl: null,
  registrationMode: "closed",
  registrationUrl: null,
  admissionInfo: null,
  schedule: [],
  heroImageUrl: ASSETS.concert.flyer,
  isCurrent: true,
  status: "upcoming",
  isFallback: true,
};

export const EXPERIENCE_ELEMENTS = [
  { key: "urban-gospel", title: "Urban Gospel", icon: "Headphones", blurb: "Contemporary sounds and street-level creativity carrying an eternal message." },
  { key: "contemporary-worship", title: "Contemporary Worship", icon: "Mic2", blurb: "Passionate, unhindered worship that lifts one sound to heaven." },
  { key: "praise-celebration", title: "Praise & Celebration", icon: "Music2", blurb: "Joy that overflows. A celebration of what Christ has done." },
  { key: "creative-expression", title: "Creative Expression", icon: "Sparkles", blurb: "Gifts and talents offered back to God, on stage and beyond it." },
  { key: "gospel-ministry", title: "Gospel Ministry", icon: "Church", blurb: "The Word proclaimed clearly, so people can encounter Jesus." },
  { key: "community-fellowship", title: "Community & Fellowship", icon: "Users", blurb: "Churches, creatives and young people united in one Kingdom." },
] as const;

export const GET_INVOLVED_PATHS = [
  { key: "volunteer", title: "Volunteers", blurb: "Serve behind the scenes and on the ground.", cta: "Volunteer", href: "/get-involved#volunteer" },
  { key: "artist", title: "Artists & Ministers", blurb: "Apply to be a voice in the experience.", cta: "Apply to minister", href: "/get-involved#artist" },
  { key: "church", title: "Churches", blurb: "Stand with us as a partnering congregation.", cta: "Partner as a church", href: "/get-involved#partner" },
  { key: "sponsor", title: "Sponsors", blurb: "Support the movement with resources.", cta: "Become a sponsor", href: "/get-involved#partner" },
  { key: "creative", title: "Creative Professionals", blurb: "Photography, film, design, sound and more.", cta: "Offer your craft", href: "/get-involved#volunteer" },
  { key: "ministry", title: "Ministry Partners", blurb: "Collaborate to extend the reach of the Gospel.", cta: "Start a conversation", href: "/get-involved#partner" },
] as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "The Experience", href: "/experience" },
  { label: "Artists", href: "/artists" },
  { label: "Event", href: "/event" },
  { label: "Media", href: "/media" },
  { label: "Get Involved", href: "/get-involved" },
] as const;

/** Lineup named on the official flyer. Roles, bios and portraits stay empty until the team supplies them. */
export const DEFAULT_ARTISTS: Artist[] = [
  { id: "flyer-dj-paloma", slug: "dj-paloma", name: "DJ Paloma" },
  { id: "flyer-christ-bwoy", slug: "christ-bwoy", name: "Christ Bwoy" },
  { id: "flyer-dj-princz", slug: "dj-princz", name: "DJ Princz" },
  { id: "flyer-scott-evans", slug: "scott-evans", name: "Scott Evans" },
].map((a, i) => ({ ...a, roleTitle: null, bio: null, imageUrl: null, socials: {}, musicLinks: [], featured: true, sortOrder: i }));
