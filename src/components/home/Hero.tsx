import { ArrowDown } from "lucide-react";
import { Microphone, Particles, StageBeams, WaveDivider } from "@/components/graphics";
import { ButtonLink } from "@/components/ui/Button";
import SafeImage from "@/components/ui/SafeImage";
import EventPoster from "@/components/ui/EventPoster";
import { ASSETS } from "@/lib/assets";
import { BRAND } from "@/lib/defaults";
import { formatEventDate } from "@/lib/time";
import type { Edition } from "@/lib/types";
import HeroMotion from "./HeroMotion";

const LINES = ["The Unmuted", "Experience"];

export default function Hero({ edition }: { edition: Edition }) {
  const date = formatEventDate(edition.eventDate, { day: "numeric", month: "long", year: "numeric" }).toUpperCase();
  return (
    <HeroMotion className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden bg-void pb-20 pt-28 grain sm:pb-24">
      {/* atmosphere */}
      <div className="absolute inset-0 -z-20">
        <SafeImage src={ASSETS.hero.background} alt="" priority hint={ASSETS.hero.background} fallback={<div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_75%_30%,rgb(47_107_255/0.28),transparent_65%),radial-gradient(60%_60%_at_15%_90%,rgb(122_60_255/0.3),transparent_65%),linear-gradient(180deg,#080b1c,#04050a)]" />} className="opacity-60" />
      </div>
      <StageBeams count={4} className="-z-10 h-[85%] opacity-80" />
      <Particles className="-z-10" count={22} />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-gradient-to-t from-void to-transparent" aria-hidden="true" />

      {/* microphone fallback when the edition has no flyer */}
      {!edition.heroImageUrl ? (
      <div data-hero="mic" data-reveal="hero" className="pointer-events-none absolute inset-y-0 right-[-12%] -z-10 flex w-[80%] items-center justify-center sm:right-0 sm:w-[55%] lg:right-[4%] lg:w-[42%]" aria-hidden="true">
        <div data-hero="scroll-mic" className="h-[78%] w-full sm:h-[88%]">
          <div data-parallax="26" className="h-full transition-transform duration-700 ease-out will-change-transform">
            <SafeImage
              src={ASSETS.hero.microphone}
              alt=""
              sizes="(min-width: 1024px) 40vw, 80vw"
              priority
              imgClassName="!object-contain"
              hint={ASSETS.hero.microphone}
              fallback={<Microphone className="absolute inset-0 h-full w-full" />}
            />
          </div>
        </div>
      </div>
      ) : null}

      <div className="container-x relative grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
        <div className={edition.heroImageUrl ? "lg:col-span-7" : "lg:col-span-12"}>
        <p data-hero="kicker" data-reveal="hero" className="eyebrow mb-6">
          Presented by {BRAND.presenter}
        </p>
        <h1 id="hero-title" className="font-display uppercase leading-[0.84] text-[clamp(3.5rem,15vw,9rem)] lg:text-[clamp(3.5rem,min(8.6vw,24svh),11rem)]">
          <span className="sr-only">{BRAND.name}</span>
          <span aria-hidden="true" className="block">
            {LINES.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.04em]">
                <span data-hero="line" data-reveal="hero" className="block">
                  {i === 0 ? (<>The <span className="text-glow">Unmuted</span></>) : line}
                </span>
              </span>
            ))}
          </span>
        </h1>

        <div className="mt-8 flex flex-col gap-8 lg:mt-10">
          <div>
            <p data-hero="declaration" data-reveal="hero" className="font-display text-[clamp(1.9rem,5vw,3.4rem)] uppercase leading-none">
              {BRAND.declaration}
            </p>
            <p data-hero="meta" data-reveal="hero" className="mt-4 font-heading text-sm font-medium uppercase tracking-[0.22em] text-soft/80 sm:text-base">
              {BRAND.slogan}
            </p>
            <p data-hero="meta" data-reveal="hero" className="mt-5 font-heading text-lg font-semibold tracking-[0.12em]">
              {date}
            </p>
          </div>
          <div data-hero="cta" data-reveal="hero" className="flex flex-wrap gap-3">
            <ButtonLink href="#movement">Explore the movement</ButtonLink>
            <ButtonLink href="/event" variant="outline">
              Event details
            </ButtonLink>
          </div>
        </div>
        </div>

        {edition.heroImageUrl ? (
          <div data-hero="mic" data-reveal="hero" className="order-first lg:order-none lg:col-span-5">
            <div data-hero="scroll-mic">
              <div data-parallax="18" className="transition-transform duration-700 ease-out will-change-transform">
                <EventPoster src={edition.heroImageUrl} title={edition.title} className="mx-auto w-full max-w-[15rem] sm:max-w-sm lg:max-w-none lg:-rotate-2" />
              </div>
            </div>
          </div>
        ) : null}
      </div>

      <a href="#countdown" data-hero="scroll" data-reveal="hero" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-soft/60 hover:text-white sm:flex">
        Scroll
        <ArrowDown className="size-4 animate-bounce motion-reduce:animate-none" aria-hidden="true" />
      </a>
      <WaveDivider className="absolute inset-x-0 bottom-0 h-8 opacity-60" tone="violet" speed={18} />
    </HeroMotion>
  );
}
