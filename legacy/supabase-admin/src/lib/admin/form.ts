import type { z } from "zod";

export type ActionState = { ok: boolean; message: string; errors?: Record<string, string> } | null;

export const fail = (message: string, errors?: Record<string, string>): ActionState => ({ ok: false, message, errors });
export const done = (message: string): ActionState => ({ ok: true, message });

export function str(fd: FormData, key: string): string {
  const v = fd.get(key);
  return typeof v === "string" ? v.trim() : "";
}
export function nul(fd: FormData, key: string): string | null {
  return str(fd, key) || null;
}
export function flag(fd: FormData, key: string): boolean {
  const v = fd.get(key);
  return v === "on" || v === "true";
}
export function json<T>(fd: FormData, key: string, fallback: T): T {
  const raw = str(fd, key);
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}
export function zodErrors(err: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const i of err.issues) out[i.path.join(".") || "_"] ??= i.message;
  return out;
}
export function firstError(err: z.ZodError): string {
  const i = err.issues[0];
  return i ? `${i.path.join(".") || "Form"}: ${i.message}` : "Invalid input";
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}
