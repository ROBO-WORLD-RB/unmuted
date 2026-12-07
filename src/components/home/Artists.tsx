import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/lib/motion/Reveal";
import ArtistCard from "@/components/artists/ArtistCard";
import ArtistsEmptyState from "@/components/artists/ArtistsEmptyState";
import { StageBeams } from "@/components/graphics";
import { SectionHeader } from "@/components/ui/Section";
import type { Artist } from "@/lib/types";

export default function Artists({ artists }: { artists: Artist[] }) {
  return (
    <section id="artists" aria-labelledby="artists-title" className="section-y relative isolate overflow-hidden">
      <StageBeams count={5} className="-z-10 h-[60%] opacity-40" />
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <SectionHeader eyebrow="Featured artists & ministers" id="artists-title" title={<>The voices<br />behind it</>} />
          </Reveal>
          {artists.length ? (
            <Link href="/artists" className="group inline-flex items-center gap-2 font-heading text-sm font-semibold uppercase tracking-[0.16em] hover:text-electric-glow">
              All artists <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          ) : null}
        </div>
        <div className="mt-14">
          {artists.length ? (
            <Reveal items="li">
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {artists.slice(0, 8).map((a, i) => (
                  <li key={a.id} className={i % 2 ? "lg:mt-12" : ""}>
                    <ArtistCard artist={a} />
                  </li>
                ))}
              </ul>
            </Reveal>
          ) : (
            <Reveal>
              <ArtistsEmptyState />
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
