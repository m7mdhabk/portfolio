import { Mail } from "lucide-react";
import type { ReactNode } from "react";

import { site } from "@/content/site";
import { useSite } from "@/lib/site-context";
import { clsx as cn } from "clsx";

import { GithubIcon, LinkedinIcon } from "./icons";

export function SocialLinks({ className }: { className?: string }) {
  const { t } = useSite();
  const items: { name: string; href: string | null; icon: ReactNode }[] = [
    { name: "GitHub", href: site.github, icon: <GithubIcon className="size-4" /> },
    { name: "LinkedIn", href: site.linkedin, icon: <LinkedinIcon className="size-4" /> },
    { name: t.contact.email, href: `mailto:${site.email}`, icon: <Mail className="size-4" /> },
  ];
  const base =
    "grid size-10 place-items-center rounded-md border transition-colors duration-200";
  return (
    <ul className={cn("flex items-center gap-2", className)}>
      {items.map((item) => (
        <li key={item.name}>
          {item.href ? (
            <a
              href={item.href}
              aria-label={item.name}
              {...(item.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
              className={cn(
                base,
                "border-border text-muted-foreground hover:border-primary hover:text-primary",
              )}
            >
              {item.icon}
            </a>
          ) : (
            <span
              role="img"
              aria-label={`${item.name}: ${t.ui.notAdded}`}
              title={`${item.name}: ${t.ui.notAdded}`}
              className={cn(base, "border-dashed border-border-strong text-muted-foreground/60")}
            >
              {item.icon}
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}
