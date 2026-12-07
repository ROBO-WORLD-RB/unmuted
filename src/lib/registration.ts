import type { Edition } from "./types";

export interface RegistrationCta {
  label: string;
  href: string;
  external: boolean;
}

export function registrationCta(edition: Edition): RegistrationCta | null {
  if (edition.registrationMode === "closed") return null;
  if (edition.registrationMode === "interest") return { label: "Register interest", href: "/event#register", external: false };
  if (edition.registrationUrl) return { label: "Register", href: edition.registrationUrl, external: true };
  return { label: "Register", href: "/event#register", external: false };
}
