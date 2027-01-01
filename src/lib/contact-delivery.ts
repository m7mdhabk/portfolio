import type { ContactInput } from "./contact";

type Row = Pick<ContactInput, "name" | "email" | "message" | "locale"> & { id: string };
type Delivery = {
  recent: (email: string, since: string) => Promise<Pick<Row, "name" | "message">[]>;
  save: (row: Row) => Promise<"saved" | "duplicate">;
  notify: (row: Row) => Promise<void>;
};

export async function deliverContact(data: ContactInput, deps: Delivery) {
  const received = { ok: true, limited: false } as const;
  if (data.trap) return received;

  const topic = data.topic ?? "general";
  const service = topic === "freelance" && data.service ? " | " + data.service : "";
  const budget = topic === "freelance" && data.budget ? " | " + data.budget : "";
  const row: Row = {
    id: data.requestId ?? crypto.randomUUID(),
    email: data.email.toLowerCase(),
    name: data.name,
    locale: data.locale,
    message: "[" + topic + service + budget + "]\n" + data.message,
  };

  // Shared across Vercel instances. The count is a soft limit, not an atomic quota.
  const recent = await deps.recent(row.email, new Date(Date.now() - 600_000).toISOString());
  if (recent.some((item) => item.message === row.message && item.name === row.name)) {
    console.info("Contact duplicate suppressed", topic, row.id);
    return received;
  }
  if (recent.length >= 3) {
    console.info("Contact rate limited", topic, row.id);
    return { ok: false, limited: true } as const;
  }
  if ((await deps.save(row)) === "duplicate") return received;
  try {
    await deps.notify(row);
  } catch {
    console.error("Contact saved, notification failed", row.id);
  }
  return received;
}
