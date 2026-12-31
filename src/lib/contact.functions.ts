import { createServerFn } from "@tanstack/react-start";
import { notifyOwner } from "@lovable.dev/email-js";

import { contactSchema } from "./contact";

export const sendContactMessage = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => contactSchema.parse(input))
  .handler(async ({ data }) => {
    const { name, email, message, locale, trap } = data;
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin
      .from("contact_messages")
      .insert({ id, name, email, message, locale });
    if (error) {
      console.error("contact message not stored", error.message);
      return { ok: false as const };
    }
    if (trap) return { ok: true as const }; // a bot: stored, not emailed

    await notifyOwner(
      {
        subject: "New message from your portfolio contact form",
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
        replyTo: email,
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `contact-${id}` },
    );
    return { ok: true as const };
  });
