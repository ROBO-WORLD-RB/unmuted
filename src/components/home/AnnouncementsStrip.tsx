import Link from "next/link";
import { Megaphone } from "lucide-react";
import type { Announcement } from "@/lib/types";

export default function AnnouncementsStrip({ announcements }: { announcements: Announcement[] }) {
  if (announcements.length === 0) return null;
  const latest = announcements.slice(0, 2);
  return (
    <section aria-label="Announcements" className="border-b border-line bg-electric/10">
      <ul className="container-x divide-y divide-line">
        {latest.map((a) => (
          <li key={a.id} className="flex flex-wrap items-center gap-x-4 gap-y-1 py-3 text-sm">
            <Megaphone className="size-4 shrink-0 text-electric-glow" aria-hidden="true" />
            <strong className="font-heading font-semibold">{a.title}</strong>
            {a.body ? <span className="text-soft/75">{a.body}</span> : null}
            {a.linkUrl ? (
              <Link href={a.linkUrl} className="ml-auto font-heading text-xs font-semibold uppercase tracking-wider text-electric-glow hover:underline">
                {a.linkLabel ?? "Learn more"}
              </Link>
            ) : null}
          </li>
        ))}
      </ul>
    </section>
  );
}
