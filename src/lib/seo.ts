import type { Metadata } from "next";
import { BRAND } from "./defaults";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

/** Page metadata with canonical, Open Graph and Twitter. The root opengraph-image is inherited. */
export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${title} | ${BRAND.name}`, description, url: path, type: "website", siteName: BRAND.name },
    twitter: { card: "summary_large_image", title: `${title} | ${BRAND.name}`, description },
  };
}
