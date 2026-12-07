import { Equalizer, SoundRings, StageBeams, WaveDivider } from "@/components/graphics";
import Reveal from "@/lib/motion/Reveal";
import { BRAND } from "@/lib/defaults";

const BLOCKS = [
  ["One sound.", "One voice.", "One Kingdom."],
  ["No silence.", "No limits.", "Just Jesus."],
];

export default function FinalDeclaration() {
  return (
    <section aria-labelledby="declaration-title" className="relative isolate overflow-hidden bg-void py-[calc(var(--section-y)*1.2)] text-center">
      <StageBeams count={5} className="-z-10 h-full opacity-70" />
      <SoundRings className="absolute left-1/2 top-1/2 -z-10 w-[90vmin] -translate-x-1/2 -translate-y-1/2" rings={5} />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_50%_50%,rgb(47_107_255/0.18),transparent_70%)]" />
      <div className="container-x">
        <Reveal variant="mask" items="span">
          <h2 id="declaration-title" className="display-xl">
            <span className="block">We will not</span>
            <span className="block text-glow">be muted!</span>
          </h2>
        </Reveal>
        <div className="mt-16 grid gap-12 sm:mt-24 md:grid-cols-2">
          {BLOCKS.map((lines, b) => (
            <Reveal key={b} items="span" className="font-display text-[clamp(2.4rem,6vw,4.5rem)] uppercase leading-[0.95]">
              {lines.map((l, i) => (
                <span key={l} className={`block ${b === 1 && i === 2 ? "text-glow" : ""} ${b === 0 && i === 2 ? "stroke-text" : ""}`}>{l}</span>
              ))}
            </Reveal>
          ))}
        </div>
        <p className="sr-only">{BRAND.slogan} {BRAND.supporting}</p>
        <Equalizer className="mx-auto mt-20 h-24 w-full max-w-4xl text-electric/70" bars={64} />
      </div>
      <WaveDivider className="absolute inset-x-0 bottom-6 h-16" tone="blue" speed={10} />
    </section>
  );
}
