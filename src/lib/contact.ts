import { z } from "zod";

/** Shared by the form (client-side hints) and the API route (authoritative validation). */
export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100, "Name is too long."),
  email: z.string().trim().email("Please enter a valid email address.").max(254),
  subject: z.string().trim().min(3, "Please add a short subject.").max(150, "Subject is too long."),
  message: z.string().trim().min(20, "Please write at least 20 characters.").max(5000, "Message is too long (5000 max)."),
  /** Honeypot — real visitors never see or fill this. */
  website: z.string().max(0).optional().or(z.literal("")),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type ContactField = Exclude<keyof ContactInput, "website">;
