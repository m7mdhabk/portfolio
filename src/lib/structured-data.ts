import { site } from '@/content/site';

const siteUrl = 'https://www.mhmdroshdy.tech/';
const siteName = 'Mohamed Roshdy';

export const structuredData = (locale: 'en' | 'ar', title: string) => {
	const pageUrl = locale === 'ar' ? siteUrl + 'ar' : siteUrl;
	return {
		'@context': 'https://schema.org',

		'@graph': [
			// Personal Identity
			{
				'@type': 'Person',
				'@id': `${siteUrl}#person`,

				name: siteName,

				alternateName: ['محمد رشدي', 'm7mdhabk'],

				url: siteUrl,

				jobTitle: 'Full-Stack Developer',

				description:
					'Full-Stack Developer and Artificial Intelligence student at Horus University in Egypt, interested in cybersecurity and modern web development.',

				sameAs: [site.github, site.linkedin].filter(Boolean),

				affiliation: {
					'@type': 'CollegeOrUniversity',
					name: 'Horus University',
				},

				knowsAbout: [
					'Full-Stack Web Development',
					'Frontend Development',
					'Backend Development',
					'JavaScript',
					'TypeScript',
					'React',
					'Node.js',
					'Python',
					'Artificial Intelligence',
					'Cybersecurity',
					'Database Management',
				],

				knowsLanguage: ['Arabic', 'English'],
			},

			// Website Identity
			{
				'@type': 'WebSite',
				'@id': `${siteUrl}#website`,

				url: siteUrl,
				name: siteName,

				alternateName: ['محمد رشدي', 'M7'],

				publisher: {
					'@id': `${siteUrl}#person`,
				},
			},

			// Personal Profile Page
			{
				'@type': 'ProfilePage',
				'@id': `${pageUrl}#profile`,

				url: pageUrl,

				name: title,

				inLanguage: locale,

				isPartOf: {
					'@id': `${siteUrl}#website`,
				},

				mainEntity: {
					'@id': `${siteUrl}#person`,
				},
			},
		],
	};
};
