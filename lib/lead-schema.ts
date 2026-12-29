import { z } from "zod";

const attrField = z.string().max(300).optional();
const attrUrlField = z.string().max(1500).optional();

/**
 * Session attribution (internal, email only; never sent to ad platforms).
 * `.catch(undefined)`: a malformed attribution never blocks a lead; the server
 * re-sanitizes it anyway (lib/lead-attribution → normalizeAttribution).
 */
export const attributionSchema = z.object({
  utmSource: attrField,
  utmMedium: attrField,
  utmCampaign: attrField,
  utmTerm: attrField,
  utmContent: attrField,
  gclid: attrField,
  gbraid: attrField,
  wbraid: attrField,
  fbclid: attrField,
  msclkid: attrField,
  campaignId: attrField,
  gadCampaignId: attrField,
  adId: attrField,
  landingPage: attrUrlField,
  landingUrl: attrUrlField,
  referrer: attrField,
  page: attrField,
});

/**
 * Invisible anti-bot input. Its name must mean nothing to browser autofill: it
 * used to be "company", which autofill can fill from a saved address, and
 * validation then blocked the real lead without showing any error.
 */
export const HONEYPOT_FIELD = "hp_x7q2";

/** Shared lead schema — used by react-hook-form (client) and the API (server). */
export const leadSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name").max(120),
  email: z.string().trim().email("Enter a valid email"),
  phone: z
    .string()
    .trim()
    .min(7, "Enter a valid phone number")
    .max(25)
    .regex(/^[0-9+()\-.\s]+$/, "Enter a valid phone number"),
  procedure: z.string().trim().min(1, "Select a procedure"),
  message: z.string().trim().max(1000).optional().or(z.literal("")),
  consent: z.literal(true, { message: "Please agree to be contacted" }),
  // anti-spam (not user-facing)
  [HONEYPOT_FIELD]: z.string().optional().catch(undefined), // honeypot: never blocks, only flags the email
  ts: z.number().int().optional(), // client render timestamp (ms) for time-trap
  // lead source (internal, email only; never sent to ad platforms)
  attribution: attributionSchema.optional().catch(undefined),
  /** "How did you hear about us?" Whitelisted on the server (parseDeclaredSource). */
  declaredSource: z.string().max(40).optional().catch(undefined),
});

export type LeadInput = z.infer<typeof leadSchema>;

/** Minimum ms a human takes to fill the form (server-side time-trap). */
export const MIN_FILL_MS = 2000;
