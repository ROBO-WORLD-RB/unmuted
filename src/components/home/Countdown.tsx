"use client";

import { useEffect, useState } from "react";
import { Equalizer } from "@/components/graphics";
import { formatEventDate, getCountdown, type CountdownState } from "@/lib/time";
import type { Edition } from "@/lib/types";

const PHASE_COPY = {
  upcoming: "",
  "event-day": "It's event day. We will not be muted!",
  past: "The inaugural edition has taken place. Thank you for being part of it.",
} as const;

export default function Countdown({ edition }: { edition: Edition }) {
  const [state, setState] = useState<CountdownState | null>(null);

  useEffect(() => {
    const tick = () => setState(getCountdown(edition.eventDate, edition.startTime));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [edition.eventDate, edition.startTime]);

  const phase = state?.phase ?? "upcoming";
  const cells: [string, number | null][] = [
    ["Days", state?.days ?? null],
    ["Hours", state?.hours ?? null],
    ["Minutes", state?.minutes ?? null],
    ["Seconds", state?.seconds ?? null],
  ];

  return (
    <section id="countdown" aria-labelledby="countdown-title" className="relative border-y border-line bg-midnight py-14 sm:py-20">
      <div className="container-x grid items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="eyebrow mb-4">{phase === "upcoming" ? "Counting down to" : phase === "event-day" ? "Today" : "Inaugural edition"}</p>
          <h2 id="countdown-title" className="display-md">
            {formatEventDate(edition.eventDate)}
          </h2>
          <p className="mt-3 text-sm text-mute">
            {edition.startTime ? `Starts ${edition.startTime} GMT (Africa/Accra)` : "Start time to be confirmed"}
          </p>
          <Equalizer className="mt-6 h-8 w-28 text-electric-glow" bars={14} />
        </div>

        <div className="lg:col-span-8">
          {phase === "upcoming" ? (
            <div role="timer" aria-live="off" aria-label="Time until the event" className="grid grid-cols-4 gap-2 sm:gap-4">
              {cells.map(([label, value]) => (
                <div key={label} className="relative overflow-hidden rounded-2xl border border-line bg-charcoal/80 px-1 py-5 text-center sm:py-8">
                  <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-electric-glow to-transparent" />
                  <p className="font-display text-[clamp(2.6rem,9vw,6.5rem)] leading-none [font-variant-numeric:tabular-nums]">
                    {value === null ? "--" : String(value).padStart(2, "0")}
                  </p>
                  <p className="mt-2 font-heading text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-mute sm:text-xs">{label}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="display-md text-glow">{PHASE_COPY[phase]}</p>
          )}
          <p className="sr-only" role="status" aria-live="polite">
            {phase === "upcoming" ? "" : PHASE_COPY[phase]}
          </p>
        </div>
      </div>
    </section>
  );
}
