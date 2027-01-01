import { afterEach, describe, expect, it, vi } from "vitest";
import { contactSchema, topics } from "../lib/contact";
import { serviceIds } from "../content/service-ids";
import { notifyContact } from "../lib/contact-mail.server";
import { deliverContact } from "../lib/contact-delivery";

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

function setup() {
  vi.stubEnv("RESEND_API_KEY", "test");
  vi.stubEnv("CONTACT_FROM_EMAIL", "from@example.org");
  vi.stubEnv("CONTACT_TO_EMAIL", "owner@example.org");
  const post = vi.fn(async (_url: string, _init: RequestInit) => Response.json({ id: "mock" }));
  vi.stubGlobal("fetch", post);
  return post;
}

const base = { name: "Test", email: "visitor@example.org", message: "تفاصيل المشروع",
  locale: "ar", budget: "٥٠٠٠ جنيه", trap: "" };

describe("portfolio mail", () => {
  it.each([...serviceIds, undefined])("delivers freelance data for %s", async service => {
    const post = setup();
    const data = contactSchema.parse({ ...base, topic: "freelance", service });
    const save = vi.fn(async () => "saved" as const);
    await deliverContact(data, { recent: async () => [], save,
      notify: row => notifyContact(row.id, data) });
    expect(save).toHaveBeenCalledOnce();
    expect(post).toHaveBeenCalledOnce();
    const mail = JSON.parse(String(post.mock.calls[0]?.[1].body));
    expect(mail.subject).toContain("Freelance project");
    expect(mail.text).toContain("Service: " + (service ?? "Other"));
    expect(mail.text).toContain("Budget: " + base.budget);
    expect(mail.text).toContain(base.message);
    expect(mail.reply_to).toBe(base.email);
    expect(mail.to).toEqual(["owner@example.org"]);
  });
  it.each(topics)("handles %s without a budget", async topic => {
    const post = setup();
    await notifyContact("test", contactSchema.parse({ ...base, locale: "en", topic, budget: "" }));
    const mail = JSON.parse(String(post.mock.calls[0]?.[1].body));
    expect(mail.text.includes("Budget: Not specified")).toBe(topic === "freelance");
  });
  it("reuses the key on a transient failure", async () => {
    const post = setup().mockRejectedValueOnce(new Error("offline"));
    await notifyContact("test", contactSchema.parse(base));
    expect(post).toHaveBeenCalledTimes(2);
    expect(post.mock.calls[0]?.[1].headers).toEqual(post.mock.calls[1]?.[1].headers);
  });
  it("does not retry permanent errors", async () => {
    const post = setup().mockResolvedValueOnce(new Response(null, { status: 403 }));
    await expect(notifyContact("test", contactSchema.parse(base))).rejects.toThrow();
    expect(post).toHaveBeenCalledTimes(1);
  });
});
