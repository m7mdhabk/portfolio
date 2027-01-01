import { Link } from '@tanstack/react-router';
import { site } from '@/content/site';
import { useSite, type Locale } from '@/lib/site-context';

const urls = {
  en: 'https://www.mhmdroshdy.tech/privacy',
  ar: 'https://www.mhmdroshdy.tech/ar/privacy',
};

const copy = {
  en: {
    back: 'Back to home',
    heading: 'Privacy policy',
    title: 'Privacy policy | Mohamed Roshdy',
    description: 'How Mohamed Roshdy handles your contact details, site preferences and performance data on this portfolio.',
    intro: 'I’m Mohamed Roshdy. Here’s what happens when you visit my portfolio or send me a message.',
    sections: [
      ['When you contact me', 'I use your name, email address, language, inquiry type and message to respond to you. If you include a service or budget, I receive that too. Please leave out passwords, payment details and other sensitive information.'],
      ['Where messages go', 'The form saves your inquiry in Supabase and sends an email notification through Lovable. I check recent submissions to reduce duplicates and spam. A confirmation on the site means your message was recorded, even if the notification is delayed.'],
      ['How long messages stay', 'The contact form does not automatically delete messages. A record may remain in the database and in my inbox until removed manually. You can ask me to review or delete your message by email.'],
      ['Site traffic and performance', 'Vercel hosts this site. I use Vercel Web Analytics to understand which pages people visit and Speed Insights to measure loading and responsiveness. These tools can process the page URL and technical details such as the browser and device type.'],
      ['Your browser and other sites', 'Your browser stores language and theme preferences locally. You can remove them by clearing site data. Loading fonts connects your browser to Google Fonts. External sites you open, including LinkedIn and GitHub, have their own privacy policies.'],
    ],
    contact: 'Questions or requests',
    instructions: 'To ask about a message, correct it or request its deletion, write from the address you used and include the approximate date.',
  },
  ar: {
    back: 'العودة للرئيسية',
    heading: 'سياسة الخصوصية',
    title: 'سياسة الخصوصية | محمد رشدي',
    description: 'كيف يتعامل محمد رشدي مع بيانات التواصل وتفضيلات اللغة والمظهر وقياسات أداء الموقع.',
    intro: 'أنا محمد رشدي. هنا أوضّح كيف أتعامل مع بياناتك عند زيارة الموقع أو إرسال رسالة.',
    sections: [
      ['عند التواصل معي', 'أستخدم اسمك وبريدك الإلكتروني واللغة ونوع الطلب ونص الرسالة للرد عليك. إذا حدّدت خدمة أو كتبت ميزانية، تصلني هذه التفاصيل أيضاً. لا ترسل كلمات مرور أو بيانات دفع أو معلومات حساسة.'],
      ['أين تذهب رسالتك؟', 'يحفظ النموذج رسالتك في قاعدة بيانات Supabase ويرسل لي إشعاراً بالبريد عبر Lovable. أراجع الطلبات الأخيرة آلياً للحد من التكرار والرسائل المزعجة. تأكيد الاستلام يعني أن الرسالة حُفظت حتى لو تأخر الإشعار.'],
      ['مدة الاحتفاظ', 'لا يحذف النموذج الرسائل تلقائياً. قد تبقى نسخة في قاعدة البيانات وأخرى في بريدي حتى الحذف يدوياً. تقدر تطلب مني مراجعة رسالتك أو حذفها عبر البريد.'],
      ['الزيارات وأداء الموقع', 'تستضيف Vercel الموقع. أستخدم Vercel Web Analytics لمعرفة الصفحات التي يزورها الناس، وSpeed Insights لقياس سرعة التحميل والاستجابة. قد تعالج هذه الأدوات رابط الصفحة وبيانات تقنية مثل نوع الجهاز والمتصفح.'],
      ['المتصفح والمواقع الأخرى', 'يخزّن متصفحك تفضيلات اللغة والمظهر محلياً، ويمكنك حذفها بمسح بيانات الموقع. يتصل المتصفح بخدمة Google Fonts لتحميل الخطوط. تسري سياسات المواقع الخارجية مثل LinkedIn وGitHub عند فتح روابطها.'],
    ],
    contact: 'الاستفسارات والطلبات',
    instructions: 'للاستفسار عن رسالة أو تصحيحها أو طلب حذفها، راسلني من نفس البريد المستخدم واذكر التاريخ التقريبي للإرسال.',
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

export function PrivacyPage() {
  const { locale } = useSite();
  const page = copy[locale];
  return (
    <article className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
      <Link className="text-sm font-semibold text-primary hover:underline" to={locale === 'ar' ? '/ar' : '/'}>
        {page.back}
      </Link>
      <h1 className="mt-8 text-4xl font-semibold sm:text-5xl">{page.heading}</h1>
      <p className="mb-10 mt-5 text-lg leading-8 text-muted-foreground">{page.intro}</p>
      {page.sections.map(([heading, body]) => (
        <section key={heading} className="border-t border-border py-6">
          <h2 className="text-xl font-semibold">{heading}</h2>
          <p className="mt-3 leading-8 text-muted-foreground">{body}</p>
        </section>
      ))}
      <section className="mt-4 rounded-xl border border-border bg-surface p-6">
        <h2 className="text-xl font-semibold">{page.contact}</h2>
        <p className="my-3 leading-7">{page.instructions}</p>
        <a dir="ltr" className="break-all text-primary underline underline-offset-4" href={'mailto:' + site.email}>{site.email}</a>
      </section>
    </article>
  );
}
