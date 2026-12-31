import { describe, expect, it } from "vitest";

import { CONTACT_LIMITS, contactSchema, validateContact } from "@/lib/contact";

const valid = { name: "Sara", email: "sara@example.com", message: "Hello there" };

describe("contact form rules", () => {
  it("accepts a complete message", () => {
    expect(validateContact(valid)).toEqual({});
    expect(contactSchema.safeParse({ ...valid, locale: "en", trap: "" }).success).toBe(true);
  });

  it("requires name, email and message", () => {
    expect(validateContact({ name: " ", email: "", message: "" })).toEqual({
      name: "required",
      email: "required",
      message: "required",
    });
  });

  it("rejects an invalid email address", () => {
    expect(validateContact({ ...valid, email: "sara@example" })).toEqual({
      email: "invalidEmail",
    });
    expect(
      contactSchema.safeParse({ ...valid, email: "not-an-email", locale: "en", trap: "" }).success,
    ).toBe(false);
  });

  it("rejects a message over the length limit", () => {
    const message = "a".repeat(CONTACT_LIMITS.message + 1);
    expect(validateContact({ ...valid, message })).toEqual({ message: "tooLong" });
    expect(contactSchema.safeParse({ ...valid, message, locale: "en", trap: "" }).success).toBe(
      false,
    );
  });
});
