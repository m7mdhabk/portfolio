import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Check } from "lucide-react";
import { useState } from "react";
import type { FormEvent } from "react";

import { validateContact } from "@/lib/contact";
import type { ContactError, ContactField } from "@/lib/contact";
import { sendContactMessage } from "@/lib/contact.functions";
import { useSite } from "@/lib/site-context";
import { cn } from "@/lib/utils";

const empty: Record<ContactField, string> = { name: "", email: "", message: "" };

const fieldClass =
  "w-full rounded-md border border-input bg-background px-3.5 py-3 text-base text-foreground placeholder:text-muted-foreground/70 transition-colors duration-200 hover:border-border-strong focus:border-primary focus:outline-hidden focus:ring-3 focus:ring-primary/20 aria-invalid:border-destructive";

export function ContactForm() {
  const { t, locale } = useSite();
  const f = t.contact.form;
  const [values, setValues] = useState(empty);
  const [trap, setTrap] = useState("");
  const [errors, setErrors] = useState<Partial<Record<ContactField, ContactError>>>({});
  const send = useServerFn(sendContactMessage);

  const mutation = useMutation({
    mutationFn: async () => {
      const result = await send({ data: { ...values, locale, trap } });
      if (!result.ok) throw new Error("not stored");
      return result;
    },
    onSuccess: () => setValues(empty),
  });

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (mutation.isPending) return;
    const found = validateContact(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    mutation.mutate();
  }

  function field(name: ContactField) {
    const error = errors[name];
    return {
      id: `contact-${name}`,
      name,
      value: values[name],
      "aria-invalid": error ? true : undefined,
      "aria-describedby": error ? `contact-${name}-error` : undefined,
      className: fieldClass,
      onChange: (event: { target: { value: string } }) => {
        setValues((current) => ({ ...current, [name]: event.target.value }));
        if (error) setErrors((current) => ({ ...current, [name]: undefined }));
        if (mutation.isSuccess || mutation.isError) mutation.reset();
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
        <label htmlFor="contact-message" className="label-mono mb-2 block text-muted-foreground">
          {f.message}
        </label>
        <textarea rows={6} placeholder={f.messagePlaceholder} {...field("message")} />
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
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={mutation.isPending}
          className="inline-flex h-12 items-center justify-center rounded-md bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors duration-200 hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {mutation.isPending ? f.sending : f.send}
        </button>
        <p role="status" aria-live="polite" className="text-sm">
          {mutation.isSuccess && (
            <span className="inline-flex items-center gap-2 text-primary">
              <Check className="size-4" />
              {f.success}
            </span>
          )}
          {mutation.isError && <span className="text-destructive">{f.failure}</span>}
        </p>
      </div>
    </form>
  );
}
