import { useLocation } from '@tanstack/react-router';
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

export function useHomeLocale() {
  const path = useLocation({ select: (location) => location.pathname });
  if (path === '/ar' || path === '/ar/' || path === '/ar/privacy' || path === '/ar/privacy/') return 'ar';
  if (path === '/privacy' || path === '/privacy/') return 'en';
  if (path === '/') return 'en';
  return null;
}

export function SiteProvider({ children }: { children: ReactNode }) {
  const homeLocale = useHomeLocale();
  const [choice, setLocaleState] = useState<Locale>(homeLocale ?? 'en');
  const locale = homeLocale ?? choice;
  const [theme, setTheme] = useState<Theme>('dark');

  useEffect(() => {
    try {
      if (localStorage.getItem('theme') === 'light') setTheme('light');
    } catch { /* Storage is optional. */ }
  }, []);

  useEffect(() => {
    if (homeLocale) setLocaleState(homeLocale);
    try {
      if (homeLocale) localStorage.setItem('locale', homeLocale);
      else setLocaleState(localStorage.getItem('locale') === 'ar' ? 'ar' : 'en');
    } catch { /* Keep the in-memory choice. */ }
  }, [homeLocale]);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
  }, [locale, homeLocale]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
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

export const prePaintScript = `try{if(localStorage.getItem('theme')==='light')document.documentElement.classList.remove('dark')}catch{}`;
