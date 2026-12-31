// Details that are the same in every language. A null value means the owner has not
// supplied it yet: the site shows a clearly marked placeholder instead of inventing one.
export const site = {
	email: 'contact@mhmdroshdy.tech',
	github: 'https://github.com/m7mdhabk',
	linkedin: 'https://www.linkedin.com/in/m7mdhabk/',
	whatsapp: 'https://wa.me/@m7mdhabk',
	cvUrl: null as string | null,
};

export const projectSlugs = ['project-one', 'project-two', 'project-three'] as const;
export type ProjectSlug = (typeof projectSlugs)[number];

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
