<p align="center">
  <a href="https://www.mhmdroshdy.tech/"><img src="./public/og-cover.jpg" alt="M7 — Mohamed Roshdy, Full-Stack Developer" width="100%"></a>
</p>

# Mohamed Roshdy · Full-Stack Developer

[Explore the portfolio](https://www.mhmdroshdy.tech/) · [النسخة العربية](https://www.mhmdroshdy.tech/ar) · [Get in touch](https://www.mhmdroshdy.tech/#contact)

I’m Mohamed Roshdy, a full-stack developer and AI student at Horus University in Egypt. I build web applications with React and TypeScript. I’m especially interested in how people experience a site on a phone, in their own language, and on a slow connection.

This repository powers my bilingual portfolio. It brings together my work, the services I offer, and a way to reach me about a project or role.

## Three decisions behind the site

### Give each language its own URL

The [English homepage](https://www.mhmdroshdy.tech/) and [Arabic homepage](https://www.mhmdroshdy.tech/ar) share components. Each route renders its own language, reading direction, title, and description on the server. Arabic visitors get a right-to-left layout from the first render, and anyone can share a link in the language they prefer.

[Page metadata](./src/components/site/home-page.tsx) · [English copy](./src/content/en.ts) · [Arabic copy](./src/content/ar.ts) · [Structured data](./src/lib/structured-data.ts)

### Make the introduction readable immediately

An earlier mobile test showed the first content at **0.9 s**, but the largest element appeared at **2.6 s**. I kept the desktop entrance animation, removed the delay on small screens, and preloaded the local font used for the introduction. A follow-up mobile test recorded **0.9 s** for both metrics.

| PageSpeed Insights | Mobile | Desktop |
| --- | ---: | ---: |
| Performance | 100 | 100 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 100 | 100 |
| Largest Contentful Paint | 0.9 s | 0.2 s |
| Total Blocking Time | 0 ms | 0 ms |
| Cumulative Layout Shift | 0 | 0 |

These are Lighthouse lab results for the English homepage on January 1, 2027. Scores vary between runs and may differ from real visitor experiences.

[Run a fresh test](https://pagespeed.web.dev/analysis?url=https%3A%2F%2Fwww.mhmdroshdy.tech%2F) · [Font loading](./src/routes/__root.tsx) · [Motion and layout](./src/styles.css)

### Save the message before sending a notification

The contact form validates submissions on the server, checks for repeated requests, and stores accepted messages in Supabase. If the email notification fails after storage, the sender still receives confirmation. A regression test covers that failure path.

[Server function](./src/lib/contact.functions.ts) · [Delivery logic](./src/lib/contact-delivery.ts) · [Tests](./src/test/contact-delivery.test.ts)

## Technology

| Area | Tools |
| --- | --- |
| Application | React, TypeScript, TanStack Start, TanStack Router |
| Styling | Tailwind CSS, self-hosted WOFF2 fonts |
| Contact | Supabase, Resend |
| Development | Vite, Vitest, ESLint |
| Hosting and monitoring | Vercel, Web Analytics, Speed Insights |

## Run locally

I use Node.js 24 and npm for local development.

```bash
git clone https://github.com/m7mdhabk/portfolio.git
cd portfolio
npm ci
npm run dev
```

Open the local URL printed by Vite. Check both `/` and `/ar` when changing shared components.

For end-to-end contact testing, configure a development Supabase project with the `contact_messages` table and the credentials used by the [server client](./src/integrations/supabase/client.server.ts). Email notifications use `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` (verified sender), and `CONTACT_TO_EMAIL` (your inbox). Keep private keys in the server environment and out of version control.

### Quality checks

```bash
npx tsc --noEmit
npm run lint
npm test
npm run build
```

## Work with me

I’m open to freelance projects, internships, and collaborations. If you’re planning a web application, tell me who it’s for, what you need it to do, and your target launch date.

[Email](mailto:contact@mhmdroshdy.tech) · [LinkedIn](https://www.linkedin.com/in/m7mdhabk/) · [GitHub](https://github.com/m7mdhabk) · [WhatsApp](https://wa.me/@m7mdhabk)

**M7** · Think. Code. Innovate.
