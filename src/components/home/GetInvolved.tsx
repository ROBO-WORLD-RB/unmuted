import { Camera, Church, HandHeart, Handshake, Mic2, Users, type LucideIcon } from "lucide-react";
import Link from "next/link";
import Reveal from "@/lib/motion/Reveal";
import { SectionHeader } from "@/components/ui/Section";
import { GET_INVOLVED_PATHS } from "@/lib/defaults";

const ICONS: Record<string, LucideIcon> = { volunteer: HandHeart, artist: Mic2, church: Church, sponsor: Handshake, creative: Camera, ministry: Users };

export default function GetInvolved() {
  return (
    <section id="get-involved" aria-labelledby="involved-title" className="section-y">
      <div className="container-x">
        <Reveal>
          <SectionHeader eyebrow="Get involved" id="involved-title" title={<>Find your<br />place</>}>
            <p>There is a seat at this table for every gift. Choose the way you want to serve.</p>
          </SectionHeader>
        </Reveal>
        <Reveal as="ul" items="li" className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {GET_INVOLVED_PATHS.map((p) => {
            const Icon = ICONS[p.key];
            return (
              <li key={p.key} className="group relative flex flex-col overflow-hidden rounded-3xl border border-line bg-charcoal p-7 transition-colors duration-500 hover:border-electric-glow/60 sm:p-8">
                <span aria-hidden="true" className="absolute -right-10 -top-10 size-40 rounded-full bg-electric/20 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />
                {Icon ? <Icon className="size-9 text-electric-glow" aria-hidden="true" /> : null}
                <h3 className="mt-8 font-display text-4xl uppercase leading-none">{p.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-soft/70">{p.blurb}</p>
                <Link href={p.href} className="mt-8 inline-flex items-center gap-2 font-heading text-xs font-semibold uppercase tracking-[0.18em] text-white after:content-['→'] after:transition-transform group-hover:text-electric-glow group-hover:after:translate-x-1">
                  {p.cta}
                </Link>
              </li>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
