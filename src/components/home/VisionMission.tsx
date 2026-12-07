import Reveal from "@/lib/motion/Reveal";
import { StageBeams, Vinyl, WaveDivider } from "@/components/graphics";
import type { SiteSettings } from "@/lib/types";

export default function VisionMission({ settings }: { settings: SiteSettings }) {
  return (
    <section aria-label="Vision and mission" className="grid lg:grid-cols-2">
      <article aria-labelledby="vision-title" className="relative isolate overflow-hidden bg-midnight px-[var(--gutter)] py-24 sm:py-32 lg:min-h-[44rem]">
        <StageBeams count={2} className="-z-10 h-full opacity-60" />
        <Vinyl className="absolute -right-24 -top-24 -z-10 size-[26rem] opacity-40" />
        <Reveal className="relative max-w-xl lg:ml-auto lg:pr-8">
          <p className="eyebrow mb-6">01 &mdash; Where we are going</p>
          <h2 id="vision-title" className="display-lg stroke-text">Our vision</h2>
          <p className="mt-10 font-heading text-2xl font-medium leading-snug sm:text-3xl">{settings.vision}</p>
        </Reveal>
      </article>

      <article aria-labelledby="mission-title" className="relative isolate overflow-hidden bg-soft px-[var(--gutter)] py-24 text-void sm:py-32">
        <WaveDivider className="absolute inset-x-0 bottom-8 -z-10 h-24 opacity-70" tone="violet" speed={20} />
        <Reveal className="relative max-w-xl lg:pl-8">
          <p className="mb-6 font-heading text-xs font-semibold uppercase tracking-[0.28em] text-violet-deep">02 &mdash; What we do</p>
          <h2 id="mission-title" className="display-lg text-void">Our mission</h2>
          <p className="mt-10 font-heading text-2xl font-medium leading-snug sm:text-3xl">{settings.mission}</p>
        </Reveal>
      </article>
    </section>
  );
}
