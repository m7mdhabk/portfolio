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
import { structuredData } from '@/lib/structured-data';
import { createFileRoute } from '@tanstack/react-router';

// ==========================================
// SEO Configuration
// ==========================================

const siteUrl = 'https://www.mhmdroshdy.tech';
const canonicalUrl = `${siteUrl}/`;
const socialImage = `${siteUrl}/og-cover.png`;

const siteName = 'Mohamed Roshdy';

const title = 'Mohamed Roshdy | Full-Stack Developer in Egypt';

const description =
	'Mohamed Roshdy is a Full-Stack Developer and AI student at Horus University in Egypt. Explore his web development projects, skills and services.';
// ==========================================
// Homepage Route
// ==========================================

export const Route = createFileRoute('/')({
	head: () => ({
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
				content: 'en_US',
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
				content: 'image/png',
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
				content: 'Mohamed Roshdy — Full Stack Developer | M7',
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
				content: 'Mohamed Roshdy — Full Stack Developer | M7',
			},
		],

		// Canonical URL
		links: [
			{
				rel: 'canonical',
				href: canonicalUrl,
			},
		],
	}),

	component: Index,
});

// ==========================================
// Homepage Content
// ==========================================

function Index() {
	return (
		<>
			{/* SEO Structured Data */}
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
				}}
			/>

			<Hero />
			<About />
			<Skills />
			<FeaturedProjects />
			<Experience />
			<Services />
			<Approach />
			<Contact />
		</>
	);
}
