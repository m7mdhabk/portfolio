import { createServerFn } from "@tanstack/react-start";
import { notifyOwner } from "@lovable.dev/email-js";
import { contactSchema } from "./contact";
import { deliverContact } from "./contact-delivery";

export const sendContactMessage = createServerFn({ method: "POST" })
  .validator((input: unknown) => contactSchema.parse(input))
  .handler(async ({ data }) => {
    if (data.trap) return { ok: true, limited: false } as const;
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    return deliverContact(data, {
      async recent(email, since) {
        const { data: rows, error } = await supabaseAdmin.from("contact_messages")
          .select("name,message").eq("email", email)
          .gte("created_at", since).limit(3);
        if (error) throw new Error("Contact lookup failed");
        return rows ?? [];
      },
      async save(row) {
        const { error } = await supabaseAdmin.from("contact_messages").insert(row);
        if (error?.code === "23505") return "duplicate" as const;
        if (error) throw new Error("Contact storage failed");
        return "saved" as const;
      },
      async notify(row) {
        await notifyOwner(
          {
            subject: "Portfolio contact: " + (data.topic ?? "general"),
            text: `Name: ${row.name}\nEmail: ${row.email}\n\n${row.message}`,
            replyTo: row.email,
          },
          { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: "contact-" + row.id },
        );
      },
    });
  });
