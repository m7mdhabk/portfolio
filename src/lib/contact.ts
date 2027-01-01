import { serviceIds } from "../content/service-ids";
import { z } from "zod";

export const CONTACT_LIMITS = { name: 100, email: 255, message: 2000 } as const;

export const topics = ["general", "freelance", "role", "internship"] as const;
export type Topic = (typeof topics)[number];

export const contactSchema = z.object({
  name: z.string().trim().min(1).max(CONTACT_LIMITS.name),
  email: z.string().trim().email().max(CONTACT_LIMITS.email),
  message: z.string().trim().min(1).max(CONTACT_LIMITS.message),
  service: z.enum(serviceIds).optional(),
  topic: z.enum(topics).optional(),
  budget: z.string().trim().max(80).optional(),
  requestId: z.string().uuid().optional(),
  locale: z.enum(["en", "ar"]),
  // Hidden field a person leaves empty; bots tend to fill it.
  trap: z.string().max(200),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type ContactField = "name" | "email" | "message";
export type ContactError = "required" | "invalidEmail" | "tooLong";

const emailRule = z.string().email();

/** Field-level checks for the form, so each field can show its own message. */
export function validateContact(
  values: Record<ContactField, string>,
): Partial<Record<ContactField, ContactError>> {
  const errors: Partial<Record<ContactField, ContactError>> = {};
  for (const field of ["name", "email", "message"] as const) {
    const value = values[field].trim();
    if (value.length === 0) errors[field] = "required";
    else if (value.length > CONTACT_LIMITS[field]) errors[field] = "tooLong";
    else if (field === "email" && !emailRule.safeParse(value).success) errors[field] = "invalidEmail";
  }
  return errors;
}
