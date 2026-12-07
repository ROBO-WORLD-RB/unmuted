import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import SafeImage from "@/components/ui/SafeImage";
import Reveal from "@/lib/motion/Reveal";
import Equalizer from "@/components/graphics/Equalizer";
import { getArtistBySlug, getArtists } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import { ASSETS } from "@/lib/assets";

export const dynamicParams = false;

export async function generateStaticParams() {
  try {
    return (await getArtists()).map((a) => ({ slug: a.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const artist = await getArtistBySlug(slug);
  if (!artist) return { title: "Artist not found", robots: { index: false } };
  return pageMeta({
    title: artist.name,
    description: artist.bio?.slice(0, 160) || `${artist.name}${artist.roleTitle ? `, ${artist.roleTitle}` : ""} at The Unmuted Experience.`,
    path: `/artists/${artist.slug}`,
  });
}

const SOCIAL_LABELS: Record<string, string> = {
  instagram: "Instagram", facebook: "Facebook", youtube: "YouTube", tiktok: "TikTok",
  x: "X", spotify: "Spotify", appleMusic: "Apple Music", website: "Website",
};

export default async function ArtistPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const artist = await getArtistBySlug(slug);
  if (!artist) notFound();
  const socials = Object.entries(artist.socials).filter(([, url]) => url);

  return (
    <article className="container-x pb-[var(--section-y)] pt-[calc(var(--header-h)+3rem)]">
      <Link href="/artists" className="mb-10 inline-flex items-center gap-2 font-heading text-sm uppercase tracking-[0.16em] text-mute hover:text-soft">
        <ArrowLeft size={16} aria-hidden="true" /> All artists
      </Link>
      <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
        <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-line">
          <SafeImage src={artist.imageUrl} alt={`Portrait of ${artist.name}`} hint={ASSETS.artists.placeholder} sizes="(min-width:1024px) 45vw, 100vw" priority />
        </div>
        <Reveal>
          {artist.roleTitle ? <p className="eyebrow mb-4">{artist.roleTitle}</p> : null}
          <h1 className="display-lg">{artist.name}</h1>
          <Equalizer className="my-6 h-10 w-24 text-electric-glow" />
          {artist.bio ? <p className="lede whitespace-pre-line">{artist.bio}</p> : <p className="lede text-mute">Biography coming soon.</p>}

          {artist.musicLinks.length > 0 ? (
            <div className="mt-10">
              <h2 className="eyebrow mb-4">Listen</h2>
              <ul className="flex flex-wrap gap-3">
                {artist.musicLinks.map((l) => (
                  <li key={l.url}>
                    <a href={l.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-sm hover:border-electric-glow">
                      {l.label} <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {socials.length > 0 ? (
            <div className="mt-8">
              <h2 className="eyebrow mb-4">Follow</h2>
              <ul className="flex flex-wrap gap-x-6 gap-y-2">
                {socials.map(([k, url]) => (
                  <li key={k}>
                    <a href={url} target="_blank" rel="noopener noreferrer" className="text-soft/80 underline-offset-4 hover:text-white hover:underline">
                      {SOCIAL_LABELS[k] ?? k}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </Reveal>
      </div>
    </article>
  );
}
