import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Edition } from "@/lib/types";
import { formatEventDate } from "@/lib/time";

export default function EditionCard({ edition }: { edition: Edition }) {
  return (
    <li className="group relative border-t border-line py-8 sm:grid sm:grid-cols-[8rem_1fr_auto] sm:items-baseline sm:gap-8">
      <span className="display-md text-electric-glow">{edition.year}</span>
      <div className="mt-3 sm:mt-0">
        <h2 className="font-heading text-2xl font-semibold">{edition.title}</h2>
        <p className="mt-2 text-mute">{edition.tagline}</p>
        <p className="mt-3 text-sm text-soft/70">
          {formatEventDate(edition.eventDate)} · {edition.venueName}
        </p>
      </div>
      <Link
        href={`/editions/${edition.year}`}
        className="mt-5 inline-flex items-center gap-2 font-heading text-sm font-semibold uppercase tracking-[0.16em] text-soft after:absolute after:inset-0 hover:text-electric-glow sm:mt-0"
      >
        {edition.status === "past" ? "View archive" : "View edition"} <ArrowUpRight size={16} aria-hidden="true" />
      </Link>
    </li>
  );
}
