import Link from "next/link";
import { CalendarDays, Clock, MapPin, Ticket } from "lucide-react";
import Reveal from "@/lib/motion/Reveal";
import SafeImage from "@/components/ui/SafeImage";
import EventPoster from "@/components/ui/EventPoster";
import { ButtonLink } from "@/components/ui/Button";
import { Equalizer, StageBeams } from "@/components/graphics";
import { ASSETS } from "@/lib/assets";
import { registrationCta } from "@/lib/registration";
import { formatEventDate } from "@/lib/time";
import type { Edition as EditionT } from "@/lib/types";

export default function Edition({ edition }: { edition: EditionT }) {
  const cta = registrationCta(edition);
  const facts = [
    { Icon: CalendarDays, label: "Date", value: formatEventDate(edition.eventDate, { weekday: "long", day: "numeric", month: "long", year: "numeric" }) },
    { Icon: Clock, label: "Time", value: edition.startTime ? `${edition.startTime} GMT` : "To be confirmed" },
    { Icon: MapPin, label: "Venue", value: [edition.venueName, edition.venueAddress].filter(Boolean).join(", ") },
    { Icon: Ticket, label: "Attendance", value: edition.admissionInfo ?? "Admission details to be confirmed" },
  ];
  return (
    <section id="inaugural" aria-labelledby="edition-title" className="relative isolate overflow-hidden border-y border-line bg-charcoal py-[var(--section-y)]">
      <SafeImage src={ASSETS.concert.stage} alt="" hint={ASSETS.concert.stage} className="-z-20 opacity-30" fallback={<div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_0%,rgb(47_107_255/0.25),transparent_70%)]" />} />
      <StageBeams count={3} className="-z-10 h-[70%] opacity-60" />
      <div className="container-x">
        <Reveal>
          <p className="eyebrow mb-6">The inaugural edition</p>
          <h2 id="edition-title" className="display-xl max-w-5xl">
            The Unmuted<br />Experience <span className="text-glow">{edition.year}</span>
          </h2>
          <p className="mt-6 font-heading text-xl font-medium uppercase tracking-[0.1em] sm:text-2xl">{edition.tagline}</p>
        </Reveal>

        <div className="mt-16 grid gap-12 lg:grid-cols-12">
          <Reveal as="dl" items="div" className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:col-span-7">
            {facts.map(({ Icon, label, value }) => (
              <div key={label} className="bg-midnight/90 p-6 sm:p-8">
                <dt className="flex items-center gap-2 eyebrow"><Icon className="size-4" aria-hidden="true" />{label}</dt>
                <dd className="mt-3 font-heading text-lg leading-snug">{value}</dd>
              </div>
            ))}
          </Reveal>

          <Reveal className="lg:col-span-5 lg:row-span-2 lg:row-start-1 lg:col-start-8">
            <EventPoster src={edition.heroImageUrl} title={edition.title} />
          </Reveal>

          <Reveal className="lg:col-span-7">
            <p className="lede">{edition.description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              {cta ? (
                <ButtonLink href={cta.href} {...(cta.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{cta.label}</ButtonLink>
              ) : null}
              <ButtonLink href="/event" variant="outline">Full event details</ButtonLink>
            </div>
            {!cta ? <p className="mt-4 text-sm text-mute">Registration will open once admission arrangements are confirmed.</p> : null}
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <Reveal className="rounded-3xl border border-line bg-midnight/70 p-6 sm:p-8">
            <h3 className="font-display text-3xl uppercase">Schedule</h3>
            {edition.schedule.length ? (
              <ol className="mt-6 divide-y divide-line">
                {edition.schedule.map((s) => (
                  <li key={`${s.time}-${s.title}`} className="flex gap-6 py-4">
                    <span className="w-20 shrink-0 font-heading font-semibold text-electric-glow">{s.time}</span>
                    <span>
                      <span className="block font-medium">{s.title}</span>
                      {s.description ? <span className="text-sm text-mute">{s.description}</span> : null}
                    </span>
                  </li>
                ))}
              </ol>
            ) : (
              <div className="mt-6 flex items-center gap-4 text-mute">
                <Equalizer className="h-8 w-20 shrink-0 text-violet" bars={9} />
                <p className="text-sm">The order of service will be published here once confirmed.</p>
              </div>
            )}
          </Reveal>
          <Reveal className="rounded-3xl border border-line bg-midnight/70 p-6 sm:p-8">
            <h3 className="font-display text-3xl uppercase">Directions</h3>
            <p className="mt-6 text-sm text-soft/80">{edition.venueName}{edition.venueAddress ? `, ${edition.venueAddress}` : ""}</p>
            {edition.mapUrl ? (
              <Link href={edition.mapUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 font-heading text-sm font-semibold uppercase tracking-[0.14em] text-electric-glow hover:underline">
                <MapPin className="size-4" aria-hidden="true" /> Open in maps
              </Link>
            ) : (
              <p className="mt-4 text-sm text-mute">A map link will be added soon.</p>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
