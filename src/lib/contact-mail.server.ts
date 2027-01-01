import type { ContactInput, Topic } from "./contact";

const labels: Record<Topic, string> = {
  general: "General question", freelance: "Freelance project",
  role: "Job opportunity", internship: "Internship",
};

export async function notifyContact(id: string, data: ContactInput) {
  const key = process.env["RESEND_API_KEY"]?.trim();
  const from = process.env["CONTACT_FROM_EMAIL"]?.trim();
  const to = process.env["CONTACT_TO_EMAIL"]?.trim();
  if (!key || !from || !to) {
    console.error("Contact mail configuration missing", id);
    throw new Error("Mail not configured");
  }
  const topic = data.topic ?? "general";
  const details = topic === "freelance" ? [
    "Service: " + (data.service || "Other"),
    "Budget: " + (data.budget || "Not specified"),
  ] : [];
  const body = JSON.stringify({
    from, to: [to], reply_to: data.email,
    subject: `M7 | ${labels[topic]} | ${id.slice(0, 8)}`,
    text: [labels[topic], "Name: " + data.name, "Email: " + data.email,
      ...details, "", "Message:", data.message].join("\n"),
  });

  // Retry transient failures once with the identical payload and request key.
  for (let attempt = 0; attempt < 2; attempt++) {
    let response: Response;
    try {
      response = await fetch("https://api.resend.com/emails", {
        method: "POST", redirect: "error", signal: AbortSignal.timeout(4000),
        headers: {
          Authorization: "Bearer " + key,
          "Content-Type": "application/json",
          "Idempotency-Key": "contact-" + id,
        },
        body,
      });
    } catch {
      console.warn("Contact mail network error", topic, id, attempt + 1);
      if (attempt === 0) continue;
      throw new Error("Mail connection failed");
    }
    if (response.ok) {
      const result = (await response.json()) as { id?: string };
      if (!result.id) throw new Error("Missing email receipt");
      console.info("Contact mail accepted", topic, id, result.id);
      return;
    }
    console.warn("Contact mail rejected", topic, id, response.status);
    if (attempt === 0 && response.status >= 500) {
      await new Promise(resolve => setTimeout(resolve, 300));
      continue;
    }
    throw new Error("Mail request rejected");
  }
}
