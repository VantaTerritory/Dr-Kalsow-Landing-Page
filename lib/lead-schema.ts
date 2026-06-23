import { z } from "zod";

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
  company: z.string().max(0).optional().or(z.literal("")), // honeypot — must stay empty
  ts: z.number().int().optional(), // client render timestamp (ms) for time-trap
});

export type LeadInput = z.infer<typeof leadSchema>;

/** Minimum ms a human takes to fill the form (server-side time-trap). */
export const MIN_FILL_MS = 2000;
