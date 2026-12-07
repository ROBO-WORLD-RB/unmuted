import { Church, Headphones, Mic2, Music2, Sparkles, Users, type LucideIcon } from "lucide-react";
import Reveal from "@/lib/motion/Reveal";
import { Vinyl } from "@/components/graphics";
import { EXPERIENCE_ELEMENTS } from "@/lib/defaults";
import { SectionHeader } from "@/components/ui/Section";

const ICONS: Record<string, LucideIcon> = { Headphones, Mic2, Music2, Sparkles, Church, Users };

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="section-y relative overflow-hidden border-t border-line">
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Reveal>
              <SectionHeader eyebrow="The experience" id="experience-title" title={<>Six ways<br />we <span className="text-glow">worship.</span></>}>
                <p>One evening, many expressions, one purpose: to glorify Jesus Christ.</p>
              </SectionHeader>
            </Reveal>
            <Vinyl className="mt-12 hidden size-56 opacity-80 lg:block" />
          </div>
        </div>
        <Reveal as="ol" items="li" className="lg:col-span-7">
          {EXPERIENCE_ELEMENTS.map((e, i) => {
            const Icon = ICONS[e.icon];
            return (
              <li key={e.key} className="group relative flex items-start gap-5 border-t border-line py-8 transition-colors hover:bg-white/[0.03] sm:gap-8 sm:px-4">
                <span className="font-display text-5xl leading-none text-electric-glow/60 transition-colors group-hover:text-electric-glow sm:text-6xl">{String(i + 1).padStart(2, "0")}</span>
                <div className="flex-1">
                  <h3 className="font-display text-4xl uppercase leading-none sm:text-5xl">{e.title}</h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-soft/70">{e.blurb}</p>
                </div>
                {Icon ? <Icon className="size-7 shrink-0 text-violet transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110" aria-hidden="true" /> : null}
              </li>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
