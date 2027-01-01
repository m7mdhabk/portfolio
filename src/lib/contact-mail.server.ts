type Message = { id: string; name: string; email: string; message: string };

export async function notifyContact(row: Message) {
  const key = process.env["RESEND_API_KEY"]?.trim();
  const from = process.env["CONTACT_FROM_EMAIL"]?.trim();
  const to = process.env["CONTACT_TO_EMAIL"]?.trim();
  if (!key || !from || !to) {
    console.error("Contact mail configuration missing", row.id);
    throw new Error("Mail not configured");
  }
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    redirect: "error",
    signal: AbortSignal.timeout(6000),
    headers: {
      Authorization: "Bearer " + key,
      "Content-Type": "application/json",
      "Idempotency-Key": "contact-" + row.id,
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: row.email,
      subject: "M7 | New portfolio inquiry",
      text: `Name: ${row.name}\nEmail: ${row.email}\n\n${row.message}`,
    }),
  });
  if (!response.ok) {
    console.error("Contact mail rejected", row.id, response.status);
    throw new Error("Mail request rejected");
  }
  const result = (await response.json()) as { id?: string };
  if (!result.id) throw new Error("Missing email receipt");
  console.info("Contact mail accepted", row.id, result.id);
}
