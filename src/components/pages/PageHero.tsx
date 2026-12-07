import type { ReactNode } from "react";
import Reveal from "@/lib/motion/Reveal";
import WaveDivider from "@/components/graphics/WaveDivider";
import StageBeams from "@/components/graphics/StageBeams";

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
  /** Right-hand decorative or functional slot. */
  aside?: ReactNode;
}

export default function PageHero({ eyebrow, title, children, aside }: PageHeroProps) {
  return (
    <header className="grain relative isolate overflow-hidden bg-midnight pt-[calc(var(--header-h)+4rem)]">
      <StageBeams className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-full opacity-60" />
      <div className="container-x grid items-end gap-10 pb-16 lg:grid-cols-[1fr_auto] lg:pb-24">
        <Reveal>
          <p className="eyebrow mb-5">{eyebrow}</p>
          <h1 className="display-lg max-w-5xl">{title}</h1>
          {children ? <div className="lede mt-6 max-w-2xl">{children}</div> : null}
        </Reveal>
        {aside ? <div>{aside}</div> : null}
      </div>
      <WaveDivider className="absolute inset-x-0 bottom-0 h-10 w-full text-electric/60" />
    </header>
  );
}
