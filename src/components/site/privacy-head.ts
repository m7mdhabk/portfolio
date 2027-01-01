import type { Locale } from '@/lib/site-context';

const urls = {
  en: 'https://www.mhmdroshdy.tech/privacy',
  ar: 'https://www.mhmdroshdy.tech/ar/privacy',
};

const copy = {
  en: {
    title: 'Privacy policy | Mohamed Roshdy',
    description: 'How Mohamed Roshdy handles your contact details, site preferences and performance data on this portfolio.',
  },
  ar: {
    title: 'سياسة الخصوصية | محمد رشدي',
    description: 'كيف يتعامل محمد رشدي مع بيانات التواصل وتفضيلات اللغة والمظهر وقياسات أداء الموقع.',
  },
};

export function privacyHead(locale: Locale) {
  const { title, description } = copy[locale];
  return {
    meta: [
      { title },
      { name: 'description', content: description },
      { property: 'og:type', content: 'website' },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:url', content: urls[locale] },
      { property: 'og:locale', content: locale === 'ar' ? 'ar_EG' : 'en_US' },
      { property: 'og:image', content: 'https://www.mhmdroshdy.tech/og-cover.jpg' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
    links: [
      { rel: 'canonical', href: urls[locale] },
      { rel: 'alternate', hrefLang: 'ar', href: urls.ar },
      { rel: 'alternate', hrefLang: 'en', href: urls.en },
      { rel: 'alternate', hrefLang: 'x-default', href: urls.en },
    ],
  };
}
