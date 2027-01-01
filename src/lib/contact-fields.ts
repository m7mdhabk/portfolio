import { regexes } from "zod/v4/core";

export const CONTACT_LIMITS = { name: 100, email: 255, message: 2000 } as const;

export const topics = ["general", "freelance", "role", "internship"] as const;
export type Topic = (typeof topics)[number];

export type ContactField = "name" | "email" | "message";
export type ContactError = "required" | "invalidEmail" | "tooLong";

// Keep client and server email syntax in sync without shipping the schema.
const emailRule = regexes.email;

/** Field-level checks for the form, so each field can show its own message. */
export function validateContact(
  values: Record<ContactField, string>,
): Partial<Record<ContactField, ContactError>> {
  const errors: Partial<Record<ContactField, ContactError>> = {};
  for (const field of ["name", "email", "message"] as const) {
    const value = values[field].trim();
    if (value.length === 0) errors[field] = "required";
    else if (value.length > CONTACT_LIMITS[field]) errors[field] = "tooLong";
    else if (field === "email" && !emailRule.test(value)) errors[field] = "invalidEmail";
  }
  return errors;
}
