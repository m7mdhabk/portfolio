import { Check } from "lucide-react";
import { Link } from "@tanstack/react-router";
import type { ServiceId } from "@/content/service-ids";
import { useImperativeHandle, useRef, useState } from "react";
import type { FormEvent, Ref } from "react";

import { CONTACT_LIMITS, topics, validateContact, type Topic } from "@/lib/contact-fields";
import type { ContactError, ContactField } from "@/lib/contact-fields";
import { useSite } from "@/lib/site-context";
import { clsx as cn } from "clsx";

const empty: Record<ContactField, string> = { name: "", email: "", message: "" };

const fieldClass =
  "w-full rounded-md border border-input bg-background px-3.5 py-3 text-base text-foreground placeholder:text-muted-foreground/70 transition-colors duration-200 hover:border-border-strong focus:border-primary focus:outline-hidden focus:ring-3 focus:ring-primary/20 aria-invalid:border-destructive";

export function ContactForm({ requestRef }: { requestRef?: Ref<(id: ServiceId) => void> }) {
  const { t, locale } = useSite();
  const f = t.contact.form;
  const [values, setValues] = useState(empty);
  const [topic, setTopic] = useState<Topic>("general");
  const [service, setService] = useState<ServiceId | "">("");
  const [budget, setBudget] = useState("");
  const request = useRef<string | null>(null);
  const [trap, setTrap] = useState("");
  const [errors, setErrors] = useState<Partial<Record<ContactField, ContactError>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "limited" | "failed">("idle");
  const pending = status === "sending";
  const inFlight = useRef(false);

  function edited() {
    request.current = null;
    setStatus("idle");
  }

  useImperativeHandle(requestRef, () => (id: ServiceId) => {
    const section = document.getElementById("contact");
    if (!pending) {
      edited();
      setTopic("freelance");
      setService(id);
      requestAnimationFrame(() => {
        document.getElementById("contact-service")?.focus({ preventScroll: true });
        section?.scrollIntoView({ block: "start" });
      });
    } else {
      section?.scrollIntoView({ block: "start" });
    }
  });

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;
    const found = validateContact(values);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      document.getElementById("contact-" + first)?.focus();
      return;
    }
    inFlight.current = true;
    setStatus("sending");
    try {
      // Keep the same id on retry if the response was lost after saving.
      request.current ??= crypto.randomUUID();
      const { sendContactMessage } = await import("@/lib/contact.functions");
      const result = await sendContactMessage({ data: { ...values, locale, trap, topic,
        service: topic === "freelance" && service ? service : undefined,
        budget: topic === "freelance" ? budget : "", requestId: request.current } });
      if (!result.ok) {
        setStatus(result.limited ? "limited" : "failed");
        return;
      }
      request.current = null;
      setValues(empty);
      setTopic("general");
      setService("");
      setBudget("");
      setTrap("");
      setStatus("sent");
    } catch {
      setStatus("failed");
    } finally {
      inFlight.current = false;
    }
  }

  function field(name: ContactField) {
    const error = errors[name];
    return {
      id: `contact-${name}`,
      name,
      value: values[name],
      maxLength: CONTACT_LIMITS[name],
      required: true,
      disabled: pending,
      "aria-invalid": error ? true : undefined,
      "aria-describedby": error ? `contact-${name}-error` : undefined,
      className: fieldClass,
      onChange: (event: { target: { value: string } }) => {
        setValues((current) => ({ ...current, [name]: event.target.value }));
        if (error) setErrors((current) => ({ ...current, [name]: undefined }));
        edited();
      },
    };
  }

  function errorText(name: ContactField) {
    const error = errors[name];
    if (!error) return null;
    return (
      <p id={`contact-${name}-error`} className="mt-1.5 text-sm text-destructive">
        {f.errors[error]}
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="label-mono mb-2 block text-muted-foreground">
            {f.name}
          </label>
          <input
            type="text"
            autoComplete="name"
            placeholder={f.namePlaceholder}
            {...field("name")}
          />
          {errorText("name")}
        </div>
        <div>
          <label htmlFor="contact-email" className="label-mono mb-2 block text-muted-foreground">
            {f.email}
          </label>
          <input
            type="email"
            dir="ltr"
            autoComplete="email"
            placeholder={f.emailPlaceholder}
            {...field("email")}
            className={cn(fieldClass, "rtl:text-right")}
          />
          {errorText("email")}
        </div>
      </div>
      <div>
        <label htmlFor="contact-topic" className="label-mono mb-2 block text-muted-foreground">
          {t.contact.topic}
        </label>
        <select id="contact-topic" className={fieldClass} value={topic} disabled={pending}
          onChange={(event) => { edited(); setTopic(event.target.value as Topic); setService(""); setBudget(""); }}>
          {topics.map((key) => <option key={key} value={key}>{t.contact[key]}</option>)}
        </select>
      </div>
      {topic === "freelance" && (
        <div>
          <label htmlFor="contact-service" className="label-mono mb-2 block text-muted-foreground">
            {t.services.field}
          </label>
          <select id="contact-service" className={fieldClass} value={service} disabled={pending}
            onChange={(event) => { edited(); setService(event.target.value as ServiceId | ""); }}>
            <option value="">{t.services.other}</option>
            {t.services.items.map((item) => (
              <option key={item.id} value={item.id}>{item.title}</option>
            ))}
          </select>
        </div>
      )}
      {topic === "freelance" && (
        <div>
          <label htmlFor="contact-budget" className="label-mono mb-2 block text-muted-foreground">
            {t.contact.budget}
          </label>
          <input id="contact-budget" dir="auto" className={fieldClass} maxLength={80}
            disabled={pending} value={budget} placeholder={t.contact.budgetHint}
            onChange={(event) => { edited(); setBudget(event.target.value); }} />
        </div>
      )}
      <div>
        <label htmlFor="contact-message" className="label-mono mb-2 block text-muted-foreground">
          {f.message}
        </label>
        <textarea dir="auto" rows={6} placeholder={f.messagePlaceholder} {...field("message")} />
        <p dir="ltr" className="mt-1 text-end text-xs text-muted-foreground">
          {values.message.length} / {CONTACT_LIMITS.message}
        </p>
        {errorText("message")}
      </div>
      <div aria-hidden="true" className="absolute -start-[9999px] size-px overflow-hidden">
        <label>
          Website
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={trap}
            onChange={(event) => setTrap(event.target.value)}
          />
        </label>
      </div>
      <p className="text-sm leading-relaxed text-muted-foreground">{t.contact.privacy}{" "}
        <Link to={locale === "ar" ? "/ar/privacy" : "/privacy"} target="_blank" rel="noopener noreferrer"
          className="text-primary underline underline-offset-4">
          {locale === "ar" ? "الخصوصية (تبويب جديد)" : "Privacy (new tab)"}
        </Link>
      </p>
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={pending}
          className="inline-flex h-12 items-center justify-center rounded-md bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors duration-200 hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {pending ? f.sending : f.send}
        </button>
        <p role="status" aria-live="polite" className="text-sm">
          {status === "sent" && (
            <span className="inline-flex items-center gap-2 text-primary">
              <Check className="size-4" />
              {f.success}
            </span>
          )}
          {status === "limited" && <span className="text-destructive">{t.contact.limit}</span>}
          {status === "failed" && <span className="text-destructive">{f.failure}</span>}
        </p>
      </div>
    </form>
  );
}
