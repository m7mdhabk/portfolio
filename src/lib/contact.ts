import { serviceIds } from "../content/service-ids";
import { z } from "zod";

import { CONTACT_LIMITS, topics } from "./contact-fields";
export * from "./contact-fields";

export const contactSchema = z.object({
  name: z.string().trim().min(1).max(CONTACT_LIMITS.name),
  email: z.string().trim().email().max(CONTACT_LIMITS.email),
  message: z.string().trim().min(1).max(CONTACT_LIMITS.message),
  service: z.enum(serviceIds).optional(),
  topic: z.enum(topics).optional(),
  budget: z.string().trim().max(80).optional(),
  requestId: z.string().uuid().optional(),
  locale: z.enum(["en", "ar"]),
  // Hidden field a person leaves empty; bots tend to fill it.
  trap: z.string().max(200),
});

export type ContactInput = z.infer<typeof contactSchema>;
