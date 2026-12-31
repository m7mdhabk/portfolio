import { createFileRoute } from '@tanstack/react-router';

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

// ==========================================
// SEO Configuration
// ==========================================

const siteUrl = 'https://www.mhmdroshdy.tech';

const canonicalUrl = `${siteUrl}/`;

const siteName = 'Mohamed Roshdy';

const title = 'Mohamed Roshdy | Full-Stack Developer in Egypt';

const description =
	"I'm Mohamed Roshdy, a full-stack developer and AI student in Egypt. Explore my web development skills, cybersecurity interests and freelance services.";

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
