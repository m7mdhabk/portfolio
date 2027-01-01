import { describe, expect, it } from "vitest";
import { deliverContact } from "../lib/contact-delivery";
import type { ContactInput } from "../lib/contact";

const data: ContactInput = {
  name: "Sara", email: "Sara@example.com", trap: "", locale: "ar", message: "مرحباً",
  topic: "freelance", budget: "EGP 5000",
};
function fixture() {
  const saved: { name: string; email: string; message: string }[] = [];
  let sent = 0;
  const deps: Parameters<typeof deliverContact>[1] = {
    recent: async () => saved,
    save: async row => { saved.push(row); return "saved" as const; },
    notify: async () => { sent++; },
  };
  return { saved, deps, count: () => sent };
}

describe("contact delivery", () => {
  it("includes the optional budget and suppresses duplicate sends", async () => {
    const f = fixture();
    await deliverContact(data, f.deps);
    await deliverContact(data, f.deps);
    expect(f.saved.length).toBe(1);
    expect(f.count()).toBe(1);
    expect(f.saved[0]?.message).toBe("[freelance | EGP 5000]\nمرحباً");
    expect(f.saved[0]?.email).toBe("sara@example.com");
  });
  it("drops a hidden budget for job requests", async () => {
    const f = fixture();
    await deliverContact({ ...data, topic: "role" }, f.deps);
    expect(f.saved[0]?.message).toBe("[role]\nمرحباً");
  });
  it("ignores the trap before any database call", async () => {
    const f = fixture();
    f.deps.recent = async () => { throw new Error("unexpected lookup"); };
    await deliverContact({ ...data, trap: "spam" }, f.deps);
    expect(f.saved.length).toBe(0);
    expect(f.count()).toBe(0);
  });
  it("acknowledges storage even if the email provider fails", async () => {
    const f = fixture();
    f.deps.notify = async () => { throw new Error("offline"); };
    expect((await deliverContact(data, f.deps)).ok).toBe(true);
    expect(f.saved.length).toBe(1);
  });
  it("limits the fourth distinct message", async () => {
    const f = fixture();
    for (let i = 0; i < 3; i++) await deliverContact({ ...data, message: String(i) }, f.deps);
    expect((await deliverContact(data, f.deps)).limited).toBe(true);
    expect(f.count()).toBe(3);
  });
  it("does not notify on repeated IDs", async () => {
    const f = fixture();
    f.deps.save = async () => "duplicate" as const;
    await deliverContact(data, f.deps);
    expect(f.count()).toBe(0);
  });
  it("reports database failure without sending email", async () => {
    const f = fixture();
    f.deps.save = async () => { throw new Error("storage failed"); };
    let failed = false;
    try { await deliverContact(data, f.deps); } catch { failed = true; }
    expect(failed).toBe(true);
    expect(f.count()).toBe(0);
  });
});

describe("service selection", () => {
  it("keeps a service in the saved message and notification", async () => {
    const f = fixture();
    let notice = "";
    f.deps.notify = async (row) => { notice = row.message; };
    await deliverContact({ ...data, service: "landing" }, f.deps);
    expect(notice).toBe("[freelance | landing | EGP 5000]\nمرحباً");
    expect(f.saved[0]?.message).toBe(notice);
  });

  it("treats different services as different requests", async () => {
    const f = fixture();
    await deliverContact({ ...data, service: "frontend" }, f.deps);
    await deliverContact({ ...data, service: "maintenance" }, f.deps);
    expect(f.count()).toBe(2);
  });

  it("ignores stale service and budget fields for an internship", async () => {
    const f = fixture();
    await deliverContact({ ...data, service: "landing", topic: "internship" }, f.deps);
    expect(f.saved[0]?.message).toBe("[internship]\nمرحباً");
  });
});
