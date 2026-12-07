import { ArrowUpRight } from "lucide-react";
import Reveal from "@/lib/motion/Reveal";
import SafeImage from "@/components/ui/SafeImage";
import { SoundRings } from "@/components/graphics";
import { ASSETS } from "@/lib/assets";
import type { FounderProfile } from "@/lib/types";

export default function Founder({ founder }: { founder: FounderProfile }) {
  return (
    <section id="founder" aria-labelledby="founder-title" className="section-y relative overflow-hidden bg-midnight">
      <div className="container-x grid items-center gap-14 lg:grid-cols-12">
        <Reveal variant="mask" className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
          <SoundRings className="absolute left-1/2 top-1/2 -z-0 size-[130%] -translate-x-1/2 -translate-y-1/2" />
          <div className="relative z-10 aspect-[4/5] overflow-hidden rounded-3xl border border-line bg-charcoal">
            <SafeImage src={founder.imageUrl ?? ASSETS.founder.portrait} alt={`Portrait of ${founder.name}`} sizes="(min-width: 1024px) 40vw, 90vw" hint={ASSETS.founder.portrait} />
          </div>
          <div aria-hidden="true" className="absolute -bottom-4 -right-4 z-0 size-full rounded-3xl border border-electric/50" />
        </Reveal>

        <Reveal className="lg:col-span-7">
          <p className="eyebrow mb-5">Presented by</p>
          <h2 id="founder-title" className="display-xl">
            {founder.name.split(" ").map((w, i) => (
              <span key={w} className={`block ${i === 1 ? "stroke-text" : ""}`}>{w}</span>
            ))}
          </h2>
          <p className="mt-6 font-heading text-sm font-semibold uppercase tracking-[0.22em] text-electric-glow">{founder.title}</p>
          {founder.bio ? (
            <div className="lede mt-8 max-w-xl space-y-4">
              {founder.bio.split(/\n{2,}/).map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          ) : (
            <p className="lede mt-8 max-w-xl">
              The story behind the vision will be shared here soon. For now, know this: {founder.name} presents The Unmuted Experience, a movement built so that no voice raised to Jesus is ever silenced.
            </p>
          )}
          {founder.links.length ? (
            <ul className="mt-8 flex flex-wrap gap-3">
              {founder.links.map((l) => (
                <li key={l.url}>
                  <a href={l.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-line px-5 py-2.5 font-heading text-xs font-semibold uppercase tracking-[0.16em] hover:border-electric-glow">
                    {l.label}
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </Reveal>
      </div>
    </section>
  );
}
