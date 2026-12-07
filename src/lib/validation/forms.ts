import { z } from "zod";

export const MIN_FILL_MS = 2000;

const text = (min: number, max: number, label: string) =>
  z
    .string()
    .trim()
    .min(min, `${label} must be at least ${min} characters.`)
    .max(max, `${label} must be ${max} characters or fewer.`);

const optional = (max: number) =>
  z
    .string()
    .trim()
    .max(max, `Must be ${max} characters or fewer.`)
    .optional()
    .transform((v) => (v ? v : undefined));

const email = z.string().trim().toLowerCase().email("Enter a valid email address.").max(200);

/** Fields every public form carries: honeypot, render timestamp, privacy consent. */
const guard = {
  website: z.string().max(0).optional().default(""),
  startedAt: z.coerce.number().int().positive(),
  consent: z.literal("on", { message: "Please accept the privacy notice to continue." }),
};

export const registrationSchema = z.object({
  ...guard,
  editionId: z.string().uuid("Registration is not available right now."),
  fullName: text(2, 120, "Full name"),
  email,
  phone: optional(40),
  guests: z.coerce.number().int().min(1, "At least 1 guest.").max(10, "Up to 10 guests."),
  notes: optional(1000),
});

export const rsvpSchema = z.object({
  website: guard.website,
  startedAt: guard.startedAt,
  fullName: text(2, 120, "Name"),
  phone: z
    .string()
    .trim()
    .transform((v) => v.replace(/[\s\-().]/g, ""))
    .pipe(z.string().regex(/^\+?\d{7,15}$/, "Enter a valid phone number, e.g. 0244000000 or +233244000000.")),
  expectations: optional(1000),
});

export const volunteerSchema = z.object({
  ...guard,
  fullName: text(2, 120, "Full name"),
  email,
  phone: optional(40),
  interest: text(2, 200, "Area of interest"),
  message: optional(2000),
});

export const artistApplicationSchema = z.object({
  ...guard,
  fullName: text(2, 120, "Full name"),
  stageName: optional(120),
  email,
  phone: optional(40),
  churchOrMinistry: optional(200),
  roleType: text(2, 120, "Role"),
  musicLink: z
    .string()
    .trim()
    .max(500)
    .optional()
    .transform((v) => (v ? v : undefined))
    .refine((v) => !v || /^https?:\/\//i.test(v), "Link must start with http:// or https://"),
  bio: optional(2000),
});

export const PARTNERSHIP_TYPES = ["church", "sponsor", "ministry_partner", "creative", "other"] as const;

export const partnershipSchema = z.object({
  ...guard,
  organisation: text(2, 160, "Organisation"),
  contactName: text(2, 120, "Contact name"),
  email,
  phone: optional(40),
  partnershipType: z.enum(PARTNERSHIP_TYPES, { message: "Choose a partnership type." }),
  message: optional(2000),
});

export const contactSchema = z.object({
  ...guard,
  name: text(2, 120, "Name"),
  email,
  subject: optional(200),
  message: text(5, 4000, "Message"),
});
