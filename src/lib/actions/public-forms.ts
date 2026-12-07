import { addDoc, collection, getFirestore, serverTimestamp } from "firebase/firestore";
import type { z } from "zod";
import { getFirebaseApp } from "@/lib/firebase/app";
import {
  MIN_FILL_MS,
  artistApplicationSchema,
  contactSchema,
  partnershipSchema,
  rsvpSchema,
  volunteerSchema,
} from "@/lib/validation/forms";
import type { FormState } from "./form-state";

/**
 * Client-side form submission (the site is a static export, so there are no server actions).
 * Data goes straight to Firestore; firestore.rules only allows well-formed creates.
 * shortcut: the cooldown and honeypot are browser-side and bypassable; Firestore rules are the real guard. Add App Check for strict limits.
 */
const NOT_CONNECTED: FormState = { status: "error", message: "This form is not connected yet. Please try again later." };
const GENERIC_ERROR: FormState = { status: "error", message: "Something went wrong. Please try again." };

const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 5;
const KEY = "unmuted-form-hits";

function recentHits(): number[] {
  try {
    const now = Date.now();
    return (JSON.parse(localStorage.getItem(KEY) ?? "[]") as number[]).filter((t) => now - t < WINDOW_MS);
  } catch {
    return [];
  }
}

const rateLimited = () => recentHits().length >= MAX_HITS;

/** Only successful submissions count, so failed attempts never lock a visitor out. */
function recordHit() {
  try {
    localStorage.setItem(KEY, JSON.stringify([...recentHits(), Date.now()]));
  } catch {
    /* storage blocked: ignore */
  }
}

async function handle<S extends z.ZodType>(
  schema: S,
  formData: FormData,
  collectionName: string,
  toDoc: (data: z.output<S>) => Record<string, unknown>,
  successMessage: string,
): Promise<FormState> {
  if (rateLimited()) return { status: "error", message: "Too many submissions. Please wait a few minutes and try again." };

  const raw: Record<string, FormDataEntryValue> = {};
  formData.forEach((v, k) => {
    raw[k] = v;
  });
  const result = schema.safeParse(raw);
  if (!result.success) {
    const fieldErrors: Record<string, string[]> = {};
    for (const issue of result.error.issues) (fieldErrors[String(issue.path[0] ?? "form")] ??= []).push(issue.message);
    if (fieldErrors.website) return GENERIC_ERROR; // honeypot filled: do not reveal why
    return { status: "error", message: "Please fix the highlighted fields.", fieldErrors };
  }
  if (Date.now() - Number((result.data as { startedAt: number }).startedAt) < MIN_FILL_MS) return GENERIC_ERROR;

  const app = getFirebaseApp();
  if (!app) return NOT_CONNECTED;
  try {
    await addDoc(collection(getFirestore(app), collectionName), { ...toDoc(result.data), createdAt: serverTimestamp() });
    recordHit();
    return { status: "success", message: successMessage };
  } catch {
    return GENERIC_ERROR;
  }
}

export const submitRsvp = (_prev: FormState, fd: FormData) =>
  handle(rsvpSchema, fd, "rsvps", (d) => ({ fullName: d.fullName, phone: d.phone, ...(d.expectations ? { expectations: d.expectations } : {}) }), "You're in! We'll be in touch.");

export const submitVolunteer = (_prev: FormState, fd: FormData) =>
  handle(
    volunteerSchema,
    fd,
    "volunteer_applications",
    (d) => ({ fullName: d.fullName, email: d.email, phone: d.phone ?? null, interest: d.interest, message: d.message ?? null }),
    "Thank you. Your volunteer application has been received.",
  );

export const submitArtistApplication = (_prev: FormState, fd: FormData) =>
  handle(
    artistApplicationSchema,
    fd,
    "artist_applications",
    (d) => ({
      fullName: d.fullName,
      stageName: d.stageName ?? null,
      email: d.email,
      phone: d.phone ?? null,
      churchOrMinistry: d.churchOrMinistry ?? null,
      roleType: d.roleType,
      musicLink: d.musicLink ?? null,
      bio: d.bio ?? null,
    }),
    "Thank you. Your application has been received.",
  );

export const submitPartnership = (_prev: FormState, fd: FormData) =>
  handle(
    partnershipSchema,
    fd,
    "partnership_applications",
    (d) => ({
      organisation: d.organisation,
      contactName: d.contactName,
      email: d.email,
      phone: d.phone ?? null,
      partnershipType: d.partnershipType,
      message: d.message ?? null,
    }),
    "Thank you. Your enquiry has been received.",
  );

export const submitContact = (_prev: FormState, fd: FormData) =>
  handle(
    contactSchema,
    fd,
    "contact_messages",
    (d) => ({ name: d.name, email: d.email, subject: d.subject ?? null, message: d.message }),
    "Thank you. Your message has been sent.",
  );
