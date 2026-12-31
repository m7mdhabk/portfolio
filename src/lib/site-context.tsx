import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";

import { ar } from "@/content/ar";
import { en } from "@/content/en";
import type { Content } from "@/content/types";

export type Locale = "en" | "ar";
export type Theme = "dark" | "light";

interface SiteContextValue {
  locale: Locale;
  theme: Theme;
  t: Content;
  setLocale: (locale: Locale) => void;
  toggleTheme: () => void;
}

const SiteContext = createContext<SiteContextValue | null>(null);

const dictionaries: Record<Locale, Content> = { en, ar };

function applyLocale(locale: Locale) {
  const root = document.documentElement;
  root.lang = locale;
  root.dir = locale === "ar" ? "rtl" : "ltr";
  root.removeAttribute("data-locale-pending");
}

export function SiteProvider({ children }: { children: ReactNode }) {
  // The server always renders English and dark; saved choices are applied after hydration.
  const [locale, setLocaleState] = useState<Locale>("en");
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    let savedLocale: Locale = "en";
    let savedTheme: Theme = "dark";
    try {
      if (localStorage.getItem("locale") === "ar") savedLocale = "ar";
      if (localStorage.getItem("theme") === "light") savedTheme = "light";
    } catch {
      // Storage can be blocked; the defaults stay.
    }
    setLocaleState(savedLocale);
    setTheme(savedTheme);
    applyLocale(savedLocale);
  }, []);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    applyLocale(next);
    try {
      localStorage.setItem("locale", next);
    } catch {
      // ignore
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((current) => {
      const next: Theme = current === "dark" ? "light" : "dark";
      document.documentElement.classList.toggle("dark", next === "dark");
      try {
        localStorage.setItem("theme", next);
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const value = useMemo<SiteContextValue>(
    () => ({ locale, theme, t: dictionaries[locale], setLocale, toggleTheme }),
    [locale, theme, setLocale, toggleTheme],
  );

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export function useSite(): SiteContextValue {
  const value = useContext(SiteContext);
  if (!value) throw new Error("useSite must be used inside SiteProvider");
  return value;
}

/** Runs before first paint so the saved theme and language do not flash. */
export const prePaintScript = `(function(){try{var d=document.documentElement;if(localStorage.getItem('theme')==='light')d.classList.remove('dark');if(localStorage.getItem('locale')==='ar'){d.lang='ar';d.dir='rtl';d.setAttribute('data-locale-pending','')}}catch(e){}})()`;
