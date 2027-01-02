// Details that are the same in every language. A null value means the owner has not
// supplied it yet: the site shows a clearly marked placeholder instead of inventing one.
export const site = {
	email: 'contact@mhmdroshdy.tech',
	github: 'https://github.com/m7mdhabk',
	linkedin: 'https://www.linkedin.com/in/m7mdhabk/',
	whatsapp: 'https://wa.me/@m7mdhabk',
	cvUrl: null as string | null,
};

export const projectSlugs = ['aural'] as const;
export type ProjectSlug = (typeof projectSlugs)[number];

export const aural = {
	slug: projectSlugs[0],
	demoUrl: 'https://aurel-six-indol.vercel.app/',
	repoUrl: 'https://github.com/m7mdhabk/Aural',
	cover: '/projects/aural-details.webp',
	comparison: '/projects/aural-compare.webp',
} as const;

export const sectionIds = [
	'about',
	'skills',
	'projects',
	'experience',
	'services',
	'approach',
	'contact',
] as const;
export type SectionId = (typeof sectionIds)[number];

export type TimelineKind =
	'professional' | 'freelance' | 'academic' | 'training' | 'education' | 'certification';

export const workKinds: readonly TimelineKind[] = ['professional', 'freelance'];
