import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SafeImage from "@/components/ui/SafeImage";
import { ASSETS } from "@/lib/assets";
import type { Artist } from "@/lib/types";

export default function ArtistCard({ artist, priority = false }: { artist: Artist; priority?: boolean }) {
  return (
    <Link
      href={`/artists/${artist.slug}`}
      className="group relative block aspect-[3/4] overflow-hidden rounded-2xl border border-line bg-charcoal"
    >
      <SafeImage
        src={artist.imageUrl ?? ASSETS.artists.placeholder}
        alt={`Portrait of ${artist.name}`}
        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 45vw, 90vw"
        priority={priority}
        hint={ASSETS.artists.placeholder}
        imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.06]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-void via-void/30 to-transparent" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
        {artist.roleTitle ? <p className="eyebrow mb-2 !text-[0.65rem]">{artist.roleTitle}</p> : null}
        <h3 className="font-display text-4xl uppercase leading-none sm:text-5xl">{artist.name}</h3>
        <span className="mt-4 inline-flex items-center gap-1.5 font-heading text-xs font-semibold uppercase tracking-[0.18em] text-soft/70 transition-colors group-hover:text-electric-glow">
          View profile
          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
        </span>
      </div>
      <span className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-transparent transition-colors duration-500 group-hover:ring-electric-glow/60" aria-hidden="true" />
    </Link>
  );
}
