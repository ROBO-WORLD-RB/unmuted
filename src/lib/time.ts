/**
 * Event times are stored as a calendar date plus optional HH:mm in the event timezone.
 * Africa/Accra is UTC+0 all year with no DST, so the UTC instant is computed directly.
 * shortcut: only valid for fixed-offset zones; add Temporal/Intl offset math if a zone with DST is ever used.
 */
export const ACCRA_OFFSET = "Z";

export function eventInstant(eventDate: string, startTime: string | null): Date {
  return new Date(`${eventDate}T${startTime ?? "00:00"}:00${ACCRA_OFFSET}`);
}

export type CountdownPhase = "upcoming" | "event-day" | "past";

export interface CountdownState {
  phase: CountdownPhase;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

/** Never returns negative values. event-day = the calendar day of the event in Accra. */
export function getCountdown(eventDate: string, startTime: string | null, now: Date = new Date()): CountdownState {
  const target = eventInstant(eventDate, startTime).getTime();
  const diff = target - now.getTime();
  if (diff > 0) {
    const s = Math.floor(diff / 1000);
    return {
      phase: "upcoming",
      days: Math.floor(s / 86400),
      hours: Math.floor((s % 86400) / 3600),
      minutes: Math.floor((s % 3600) / 60),
      seconds: s % 60,
    };
  }
  const dayStart = eventInstant(eventDate, "00:00").getTime();
  const phase: CountdownPhase = now.getTime() < dayStart + 86_400_000 ? "event-day" : "past";
  return { phase, days: 0, hours: 0, minutes: 0, seconds: 0 };
}

export function formatEventDate(eventDate: string, opts: Intl.DateTimeFormatOptions = { day: "numeric", month: "long", year: "numeric" }): string {
  return new Intl.DateTimeFormat("en-GB", { ...opts, timeZone: "UTC" }).format(new Date(`${eventDate}T12:00:00Z`));
}
