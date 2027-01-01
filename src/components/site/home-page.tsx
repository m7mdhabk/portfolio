import {
	About,
	Approach,
	Contact,
	Experience,
	FeaturedProjects,
	Hero,
	Services,
	Skills,
} from '@/components/site/sections';
import { useRef } from 'react';
import type { ServiceId } from '@/content/service-ids';
import { structuredData } from '@/lib/structured-data';
import { useSite, type Locale } from '@/lib/site-context';

const siteUrl = 'https://www.mhmdroshdy.tech';
const socialImage = siteUrl + '/og-cover.jpg';
const siteName = 'Mohamed Roshdy';
const copy = {
	en: {
		title: 'Mohamed Roshdy | Full-Stack Developer in Egypt',
		description:
			'Mohamed Roshdy is a Full-Stack Developer and AI student at Horus University in Egypt. Explore his web development projects, skills and services.',
		imageAlt: 'Mohamed Roshdy — Full Stack Developer | M7',
	},
	ar: {
		title: 'محمد رشدي | مطور مواقع وتطبيقات ويب في مصر',
		description:
			'أنا محمد رشدي، مطور ويب متكامل وطالب ذكاء اصطناعي بجامعة حورس في مصر. تعرّف على مهاراتي وخدماتي في تطوير المواقع وتطبيقات الويب وطرق التواصل معي.',
		imageAlt: 'محمد رشدي — مطور ويب متكامل | M7',
	},
};

export function homeHead(locale: Locale) {
	const arabic = locale === 'ar';
	const canonicalUrl = siteUrl + (arabic ? '/ar' : '/');
	const { title, description, imageAlt } = copy[locale];
	return {
		meta: [
			// Primary SEO
			{ title },

			{
				name: 'description',
				content: description,
			},

			{
				name: 'author',
				content: siteName,
			},

			{
				name: 'robots',
				content: 'index, follow, max-image-preview:large',
			},

			// Open Graph
			{
				property: 'og:type',
				content: 'website',
			},

			{
				property: 'og:site_name',
				content: siteName,
			},

			{
				property: 'og:title',
				content: title,
			},

			{
				property: 'og:description',
				content: description,
			},

			{
				property: 'og:url',
				content: canonicalUrl,
			},

			{
				property: 'og:locale',
				content: arabic ? 'ar_EG' : 'en_US',
			},
			{
				property: 'og:image',
				content: socialImage,
			},
			{
				property: 'og:image:secure_url',
				content: socialImage,
			},
			{
				property: 'og:image:type',
				content: 'image/jpeg',
			},
			{
				property: 'og:image:width',
				content: '1200',
			},
			{
				property: 'og:image:height',
				content: '630',
			},
			{
				property: 'og:image:alt',
				content: imageAlt,
			},
			// Twitter / X
			{
				name: 'twitter:card',
				content: 'summary_large_image',
			},

			{
				name: 'twitter:title',
				content: title,
			},

			{
				name: 'twitter:description',
				content: description,
			},
			{
				name: 'twitter:image',
				content: socialImage,
			},
			{
				name: 'twitter:image:alt',
				content: imageAlt,
			},
		],

		// Canonical URL
		links: [
			{ rel: 'alternate', hrefLang: 'en', href: siteUrl + '/' },
			{ rel: 'alternate', hrefLang: 'ar', href: siteUrl + '/ar' },
			{ rel: 'alternate', hrefLang: 'x-default', href: siteUrl + '/' },
			{
				rel: 'canonical',
				href: canonicalUrl,
			},
		],
	};
}

export function HomePage() {
	const { locale } = useSite();
	const request = useRef<((id: ServiceId) => void) | null>(null);
	const data = structuredData(locale, copy[locale].title);
	return (
		<>
			{/* SEO Structured Data */}
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: JSON.stringify(data).replace(/</g, '\\u003c'),
				}}
			/>

			<Hero />
			<About />
			<Skills />
			<FeaturedProjects />
			<Experience />
			<Services onRequest={(id) => request.current?.(id)} />
			<Approach />
			<Contact requestRef={request} />
		</>
	);
}
