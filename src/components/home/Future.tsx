import Link from "next/link";
import Reveal from "@/lib/motion/Reveal";
import SplitHeadline from "@/lib/motion/SplitHeadline";
import { Vinyl } from "@/components/graphics";
import type { Edition, SiteSettings } from "@/lib/types";

export default function Future({ settings, editions }: { settings: SiteSettings; editions: Edition[] }) {
  const sorted = [...editions].sort((a, b) => a.year - b.year);
  const nextYear = (sorted.at(-1)?.year ?? new Date().getFullYear()) + 1;
  return (
    <section id="future" aria-label="The movement's future" className="section-y relative overflow-hidden border-t border-line bg-midnight">
      <Vinyl className="absolute -left-40 top-1/3 size-[34rem] opacity-20" />
      <div className="container-x relative">
        <p className="eyebrow mb-6">The movement&apos;s future</p>
        <SplitHeadline text="This is only the beginning." className="display-xl max-w-5xl" />
        <Reveal className="lede mt-8 max-w-2xl">
          <p>The Unmuted Experience is intended to grow into an annual movement, with a wider reach through youth engagements, gospel outreach, talent development and collaborations.</p>
        </Reveal>

        <div className="mt-16 grid gap-16 lg:grid-cols-12">
          <Reveal as="ul" items="li" className="grid gap-x-10 sm:grid-cols-2 lg:col-span-7">
            {settings.futureInitiatives.map((f) => (
              <li key={f.title} className="border-t border-line py-6">
                <h3 className="font-display text-3xl uppercase leading-none">{f.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-soft/70">{f.description}</p>
              </li>
            ))}
          </Reveal>

          <div className="lg:col-span-5">
            <h3 className="eyebrow mb-8">Edition archive</h3>
            <Reveal as="ol" items="li" className="relative ml-3 space-y-10 border-l border-electric/40 pl-8">
              {sorted.map((e) => (
                <li key={e.id} className="relative">
                  <span aria-hidden="true" className="absolute -left-[2.4rem] top-2 size-3 rounded-full bg-electric shadow-[0_0_14px_3px_rgb(47_107_255/0.7)]" />
                  <Link href={`/editions/${e.year}`} className="group block">
                    <span className="font-display text-6xl leading-none group-hover:text-electric-glow">{e.year}</span>
                    <span className="mt-1 block font-heading text-sm text-soft/70">{e.title}</span>
                    <span className="mt-1 block text-xs uppercase tracking-widest text-mute">{e.status === "past" ? "Archive" : "Inaugural edition"}</span>
                  </Link>
                </li>
              ))}
              <li className="relative">
                <span aria-hidden="true" className="absolute -left-[2.4rem] top-2 size-3 rounded-full border border-soft/50 bg-void" />
                <span className="font-display text-6xl leading-none text-soft/30">{nextYear}</span>
                <span className="mt-1 block text-xs uppercase tracking-widest text-mute">To be announced</span>
              </li>
            </Reveal>
            <Link href="/editions" className="mt-10 inline-block font-heading text-sm font-semibold uppercase tracking-[0.16em] text-electric-glow hover:underline">View all editions</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
