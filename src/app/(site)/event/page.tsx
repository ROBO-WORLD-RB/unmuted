import { CalendarDays, MapPin, Ticket, Clock } from "lucide-react";
import PageHero from "@/components/pages/PageHero";
import JsonLd from "@/components/pages/JsonLd";
import Countdown from "@/components/home/Countdown";
import RegistrationForm from "@/components/forms/RegistrationForm";
import Reveal from "@/lib/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import EventPoster from "@/components/ui/EventPoster";
import { getCurrentEdition } from "@/lib/data";
import { registrationCta } from "@/lib/registration";
import { formatEventDate } from "@/lib/time";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { BRAND } from "@/lib/defaults";

export const metadata = pageMeta({
  title: "Event Details",
  description: "The Unmuted Experience 2026: 23 December 2026 at Gospel Light International Church, Fruitful Youth Auditorium, Nungua.",
  path: "/event",
});

export default async function EventPage() {
  const edition = await getCurrentEdition();
  const cta = registrationCta(edition);
  const date = formatEventDate(edition.eventDate, { weekday: "long", day: "numeric", month: "long", year: "numeric" });

  // Only confirmed fields are emitted: no offers, performers or end time.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: edition.title,
    description: edition.description,
    startDate: edition.startTime ? `${edition.eventDate}T${edition.startTime}:00+00:00` : edition.eventDate,
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    location: {
      "@type": "Place",
      name: edition.venueName,
      ...(edition.venueAddress ? { address: edition.venueAddress } : {}),
    },
    organizer: { "@type": "Person", name: BRAND.presenter },
    url: `${SITE_URL}/event`,
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero eyebrow={`Inaugural edition · ${edition.year}`} title={<>{BRAND.name}<br /><span className="stroke-text">{edition.year}</span></>}>
        {edition.tagline}
      </PageHero>

      <section className="container-x section-y" aria-label="Event essentials">
        <Reveal items="li" as="ul" className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-2">
          <li className="bg-void p-8 sm:p-10">
            <CalendarDays className="mb-5 text-electric-glow" aria-hidden="true" />
            <h2 className="eyebrow mb-3">Date</h2>
            <p className="font-heading text-2xl font-semibold">{date}</p>
          </li>
          <li className="bg-charcoal p-8 sm:p-10">
            <Clock className="mb-5 text-electric-glow" aria-hidden="true" />
            <h2 className="eyebrow mb-3">Start time</h2>
            <p className="font-heading text-2xl font-semibold">{edition.startTime ? `${edition.startTime} GMT` : "To be announced"}</p>
          </li>
          <li className="bg-charcoal p-8 sm:p-10">
            <MapPin className="mb-5 text-electric-glow" aria-hidden="true" />
            <h2 className="eyebrow mb-3">Venue</h2>
            <p className="font-heading text-2xl font-semibold">{edition.venueName}</p>
            {edition.venueAddress ? <p className="mt-2 text-mute">{edition.venueAddress}</p> : null}
          </li>
          <li className="bg-void p-8 sm:p-10">
            <Ticket className="mb-5 text-electric-glow" aria-hidden="true" />
            <h2 className="eyebrow mb-3">Attendance</h2>
            <p className="font-heading text-2xl font-semibold">{edition.admissionInfo ?? "Admission details will be announced"}</p>
          </li>
        </Reveal>
        {cta ? (
          <div className="mt-10">
            <ButtonLink href={cta.href} {...(cta.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{cta.label}</ButtonLink>
          </div>
        ) : null}
      </section>

      <section className="bg-midnight section-y" aria-label="Countdown">
        <div className="container-x">
          <Countdown edition={edition} />
        </div>
      </section>

      <section className="container-x section-y grid gap-12 lg:grid-cols-2" aria-labelledby="about-event">
        <div>
          <p className="eyebrow mb-4">About the evening</p>
          <h2 id="about-event" className="display-md">The beginning of something greater</h2>
          <p className="lede mt-6">{edition.description}</p>
          <EventPoster src={edition.heroImageUrl} title={edition.title} className="mt-10 max-w-md" />
        </div>
        <div>
          <h2 className="eyebrow mb-4">Schedule</h2>
          {edition.schedule.length > 0 ? (
            <ol className="divide-y divide-line border-y border-line">
              {edition.schedule.map((s) => (
                <li key={`${s.time}-${s.title}`} className="grid gap-2 py-5 sm:grid-cols-[6rem_1fr]">
                  <span className="font-display text-2xl text-electric-glow">{s.time}</span>
                  <div>
                    <p className="font-heading text-lg font-semibold">{s.title}</p>
                    {s.description ? <p className="mt-1 text-mute">{s.description}</p> : null}
                  </div>
                </li>
              ))}
            </ol>
          ) : (
            <p className="rounded-2xl border border-dashed border-line p-8 text-mute">The programme for the evening will be published here once it is confirmed.</p>
          )}
        </div>
      </section>

      <section className="container-x pb-[var(--section-y)]" aria-labelledby="directions">
        <h2 id="directions" className="display-md mb-8">Directions</h2>
        <div className="grid gap-8 rounded-3xl border border-line bg-charcoal p-8 sm:p-12 md:grid-cols-[2fr_1fr] md:items-center">
          <div>
            <p className="font-heading text-xl font-semibold">{edition.venueName}</p>
            <p className="mt-2 text-mute">{edition.venueAddress ?? "Nungua, Accra, Ghana"}</p>
            {!edition.mapUrl ? <p className="mt-6 text-sm text-mute">A map link will be added once the team confirms it.</p> : null}
          </div>
          {edition.mapUrl ? (
            <ButtonLink href={edition.mapUrl} target="_blank" rel="noopener noreferrer" variant="outline">Open in maps</ButtonLink>
          ) : null}
        </div>
      </section>

      <section id="register" className="bg-midnight section-y scroll-mt-24" aria-labelledby="register-title">
        <div className="container-x max-w-3xl">
          <p className="eyebrow mb-4">Register</p>
          <h2 id="register-title" className="display-md mb-8">{edition.registrationMode === "interest" ? "Register your interest" : "Reserve your place"}</h2>
          {edition.registrationMode === "closed" ? (
            <p className="lede">Registration is not open yet. Admission arrangements will be announced soon.</p>
          ) : (
            <RegistrationForm edition={edition} />
          )}
        </div>
      </section>
    </>
  );
}
