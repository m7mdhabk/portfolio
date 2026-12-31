import { z } from "zod";

export const CONTACT_LIMITS = { name: 100, email: 255, message: 2000 } as const;

export const contactSchema = z.object({
  name: z.string().trim().min(1).max(CONTACT_LIMITS.name),
  email: z.string().trim().email().max(CONTACT_LIMITS.email),
  message: z.string().trim().min(1).max(CONTACT_LIMITS.message),
  locale: z.enum(["en", "ar"]),
  // Hidden field a person leaves empty; bots tend to fill it.
  trap: z.string().max(200),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type ContactField = "name" | "email" | "message";
export type ContactError = "required" | "invalidEmail" | "tooLong";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Field-level checks for the form, so each field can show its own message. */
export function validateContact(
  values: Record<ContactField, string>,
): Partial<Record<ContactField, ContactError>> {
  const errors: Partial<Record<ContactField, ContactError>> = {};
  for (const field of ["name", "email", "message"] as const) {
    const value = values[field].trim();
    if (value.length === 0) errors[field] = "required";
    else if (value.length > CONTACT_LIMITS[field]) errors[field] = "tooLong";
    else if (field === "email" && !EMAIL.test(value)) errors[field] = "invalidEmail";
  }
  return errors;
}
