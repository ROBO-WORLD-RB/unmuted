export const dynamic = "force-static";

import type { MetadataRoute } from "next";
import { getArtists, getEditions } from "@/lib/data";
import { SITE_URL } from "@/lib/seo";

const STATIC = ["", "/about", "/experience", "/event", "/artists", "/media", "/get-involved", "/editions", "/contact", "/privacy", "/terms"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [artists, editions] = await Promise.all([getArtists().catch(() => []), getEditions().catch(() => [])]);
  return [
    ...STATIC.map((p) => ({ url: `${SITE_URL}${p}`, priority: p === "" ? 1 : 0.7 })),
    ...artists.map((a) => ({ url: `${SITE_URL}/artists/${a.slug}`, priority: 0.5 })),
    ...editions.map((e) => ({ url: `${SITE_URL}/editions/${e.year}`, priority: 0.6 })),
  ];
}
