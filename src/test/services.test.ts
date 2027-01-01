import { describe, expect, it } from "vitest";
import { ar } from "../content/ar";
import { en } from "../content/en";
import { serviceIds } from "../content/service-ids";
import { contactSchema } from "../lib/contact";

describe("service catalog", () => {
  it("offers the same services in both languages", () => {
    for (const text of [ar, en]) {
      expect(text.services.items.map((item) => item.id)).toEqual([...serviceIds]);
    }
  });
  it("accepts known services and rejects unknown ones", () => {
    const input = { name: "Sara", email: "sara@example.com", topic: "freelance",
      message: "Hello", locale: "en", trap: "" };
    for (const service of serviceIds) {
      expect(contactSchema.safeParse({ ...input, service }).success).toBe(true);
    }
    expect(contactSchema.safeParse({ ...input, service: "unknown" }).success).toBe(false);
  });
});
