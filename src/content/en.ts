import { projectSlugs } from './site';
import type { Content, Project } from './types';

const ordinals = ['One', 'Two', 'Three'];

const projects: Project[] = projectSlugs.map((slug, i) => ({
	slug,
	name: `Project ${ordinals[i] ?? i + 1}`,
	summary:
		'A one or two sentence description of what this project does, who it is for and the problem it solves.',
	tech: ['Technology', 'Technology', 'Technology'],
	role: 'Your role on this project and the parts you were responsible for.',
	features: [
		'A key feature and what it lets people do.',
		'A second feature worth pointing out.',
		'A third feature, ideally one that shows technical depth.',
	],
	challenge: 'The hardest problem you ran into while building this project.',
	solution: 'How you solved it, and what you would do differently next time.',
	demoUrl: null,
	repoUrl: null,
	overview:
		'The background of the project: why it was built, who uses it and what a successful result looks like.',
	architecture: ['Interface', 'Server', 'Database'],
	decisions: [
		{
			title: 'First technical decision',
			body: 'What you chose, the alternatives you considered and why this option fitted the project.',
		},
		{
			title: 'Second technical decision',
			body: 'A second choice that shaped the project, for example how sign-in or data storage works.',
		},
	],
	implementation:
		'Notes on how the project was built: structure, important modules, testing and how it is deployed.',
}));

export const en: Content = {
	name: 'Mohamed Roshdy',
	title: 'Full-Stack Engineer | Cybersecurity Enthusiast',
	nav: {
		about: 'About',
		skills: 'Skills',
		projects: 'Projects',
		experience: 'Experience',
		services: 'Services',
		approach: 'Approach',
		contact: 'Contact',
	},
	ui: {
		placeholder: 'Placeholder',
		placeholderNote:
			'This is placeholder content. It will be replaced with the real project details.',
		notAdded: 'Not added yet',
		soon: 'Soon',
		menu: 'Menu',
		close: 'Close',
		switchLanguage: 'العربية',
		toLight: 'Switch to light mode',
		toDark: 'Switch to dark mode',
		liveDemo: 'Live Demo',
		repository: 'GitHub Repository',
		caseStudy: 'View Case Study',
		allProjects: 'All projects',
		backHome: 'Back to home',
		backToProjects: 'All projects',
		nextProject: 'Next project',
		role: 'Role',
		stack: 'Technologies',
		features: 'Key features',
		challenge: 'Challenge',
		solution: 'Solution',
		links: 'Links',
		preview: 'Preview',
		notFoundTitle: 'Page not found',
		notFoundBody: 'The page you are looking for does not exist or has been moved.',
	},
	hero: {
		greeting: "Hello, I'm Mohamed Roshdy",
		headline: 'Full-stack engineering,',
		headlineAccent: 'with security in mind.',
		intro:
			"I build web applications across the interface, the server and the data behind them. I'm also studying cybersecurity, so I think about how an application could be misused while I'm still building it.",
		ctaWork: 'Explore My Work',
		ctaCv: 'Download My CV',
		facts: [
			{ label: 'Who', value: 'Full-Stack Engineer and Cybersecurity Enthusiast' },
			{ label: 'What', value: 'Web applications, from interface to database' },
			{ label: 'Why', value: 'Careful work, clear communication, secure defaults' },
		],
		visualLabel:
			'Diagram of three stacked layers, interface, server and data, enclosed by a shield outline',
	},
	about: {
		title: 'About me',
		quote: 'I like understanding how something is built, and then how it could break.',
		blocks: [
			{
				heading: 'Background',
				body: "I'm a full-stack engineer. My work covers both sides of a web application: what people see and use, and the server and data that make it work.",
			},
			{
				heading: 'How I got here',
				body: 'I came to software engineering by building things. Each project taught me something the previous one could not, and that is still how I learn best.',
			},
			{
				heading: 'Modern web applications',
				body: 'I enjoy building web applications that are fast, work on every screen size and are easy to use. I care about clear structure in the code as much as the result on screen.',
			},
			{
				heading: 'Security',
				body: "I'm interested in cybersecurity and secure development. I'm learning how web applications are attacked so that I can make better decisions about sign-in, input handling and data access while building.",
			},
			{
				heading: 'Problem-solving and learning',
				body: "I start by understanding the problem before choosing tools. When I don't know something, I say so, read, test and come back with an answer.",
			},
		],
	},
	skills: {
		title: 'Technical skills',
		intro:
			"The tools and topics I work with, grouped by area. No percentages: a number can't describe how well someone knows a tool.",
		groups: [
			{
				name: 'Frontend Development',
				note: 'What people see and use',
				items: [
					'HTML5',
					'CSS3',
					'JavaScript',
					'TypeScript',
					'React.js',
					'Responsive Web Design',
					'UI/UX Principles',
				],
			},
			{
				name: 'Backend Development',
				note: 'The logic behind the interface',
				items: [
					'Node.js',
					'Express.js',
					'REST APIs',
					'Authentication & Authorization',
					'Server-side Development',
				],
			},
			{
				name: 'Databases & Tools',
				note: 'Storing data and working day to day',
				items: ['SQL / Database Fundamentals', 'Git & GitHub', 'Linux', 'VS Code'],
			},
			{
				name: 'Cybersecurity',
				note: 'Understanding and reducing risk',
				items: [
					'Cybersecurity Fundamentals',
					'Network Security Fundamentals',
					'Web Application Security',
					'Secure Coding Practices',
					'Linux Security',
				],
			},
		],
	},
	projects: {
		title: 'Featured projects',
		intro: 'A selection of work, each with a case study covering the decisions behind it.',
		pageTitle: 'Projects',
		pageIntro: 'Every project, with its technologies, my role and a link to the full case study.',
		items: projects,
	},
	caseStudy: {
		label: 'Case study',
		overview: 'Overview',
		screenshots: 'Screenshots',
		screenshot: 'Screenshot',
		architecture: 'Architecture',
		architectureNote: 'How the main parts of the project connect.',
		decisions: 'Technical decisions',
		challenges: 'Challenges and solutions',
		implementation: 'Implementation details',
	},
	experience: {
		title: 'Experience & education',
		intro: 'Paid work and learning are listed separately, so it is clear which is which.',
		workGroup: 'Work',
		learningGroup: 'Learning',
		kinds: {
			professional: 'Professional',
			freelance: 'Freelance',
			academic: 'Academic project',
			training: 'Training',
			education: 'Education',
			certification: 'Certification',
		},
		items: [
			{
				kind: 'professional',
				period: 'Year – Year',
				title: 'Job title',
				org: 'Company name',
				body: 'What you were responsible for and what you delivered in this role.',
			},
			{
				kind: 'freelance',
				period: 'Year – Year',
				title: 'Freelance project',
				org: 'Client or type of client',
				body: 'What you built for the client and the result of the work.',
			},
			{
				kind: 'academic',
				period: 'Year',
				title: 'Academic project',
				org: 'Course or institution',
				body: 'What the project was, your part in it and what you learned.',
			},
			{
				kind: 'training',
				period: 'Year',
				title: 'Training program or workshop',
				org: 'Provider',
				body: 'The topics covered and the practical work involved.',
			},
			{
				kind: 'education',
				period: 'Year – Year',
				title: 'Degree or field of study',
				org: 'University or school',
				body: 'Relevant subjects and any notable work.',
			},
			{
				kind: 'certification',
				period: 'Year',
				title: 'Certification name',
				org: 'Issuing organisation',
				body: 'What the certification covers.',
			},
		],
	},
	services: {
		title: 'Services',
		intro: 'What I can help with, and what you get from each.',
		valueLabel: 'What you get',
		items: [
			{
				title: 'Full-Stack Web Development',
				body: 'A complete web application: interface, server logic and data storage, built to work together.',
				value: 'One person responsible for the whole product, start to finish.',
			},
			{
				title: 'Frontend Development',
				body: 'Interfaces built with React and TypeScript from a design or from a rough idea.',
				value: 'A clean interface that is consistent and pleasant to use.',
			},
			{
				title: 'Backend Development',
				body: 'REST APIs, sign-in and permissions, and server-side logic with Node.js and Express.',
				value: 'A reliable foundation your interface can depend on.',
			},
			{
				title: 'Responsive Website Development',
				body: 'Websites that adapt properly to phones, tablets and desktops.',
				value: 'The same quality for every visitor, whatever they browse on.',
			},
			{
				title: 'Website Optimization',
				body: 'Finding what slows a site down and fixing it: assets, loading order and code.',
				value: 'Pages that load faster and feel lighter.',
			},
			{
				title: 'Basic Web Security Review',
				body: 'A review of a web application for common weaknesses, with clear notes on what to fix.',
				value: 'A plain list of risks and practical next steps.',
			},
		],
	},
	approach: {
		title: 'My approach',
		intro: 'Six steps I follow on every project. Select a step to see what happens in it.',
		stepLabel: 'Step',
		outcomeLabel: 'Outcome',
		steps: [
			{
				title: 'Understanding the Problem',
				body: 'I ask who the product is for, what they need to do and what is getting in the way today.',
				outcome: 'A short, agreed description of the problem.',
			},
			{
				title: 'Research & Planning',
				body: 'I look at existing solutions, choose the tools and break the work into small, ordered pieces.',
				outcome: 'A plan with scope, priorities and technology choices.',
			},
			{
				title: 'UI/UX Design',
				body: 'I lay out the screens and flows first, so structure and wording are settled before code.',
				outcome: 'Layouts for the key screens.',
			},
			{
				title: 'Development',
				body: 'I build in small steps, share progress early and keep the code organised and readable.',
				outcome: 'Working features you can try as they are finished.',
			},
			{
				title: 'Testing & Security',
				body: 'I test the main flows, check input handling and access rules, and fix what I find.',
				outcome: 'A tested build with known issues written down.',
			},
			{
				title: 'Deployment & Improvement',
				body: 'I put the project online, watch how it behaves and improve it based on real use.',
				outcome: 'A live product and a list of next improvements.',
			},
		],
	},
	contact: {
		title: "Let's work together",
		intro: "Have a project, a role or a question? Send a message and I'll reply by email.",
		availabilityLabel: 'Availability',
		availability: 'Open to freelance projects, collaborations & new opportunities',
		channels: 'Other ways to reach me',
		email: 'Email',
		form: {
			name: 'Name',
			email: 'Email',
			message: 'Message',
			namePlaceholder: 'Your name',
			emailPlaceholder: 'you@example.com',
			messagePlaceholder: 'What would you like to talk about?',
			send: 'Send message',
			sending: 'Sending…',
			success: 'Thank you. Your message has been sent.',
			failure: 'The message could not be sent. Please try again or use email.',
			errors: {
				required: 'This field is required.',
				invalidEmail: 'Enter a valid email address.',
				tooLong: 'This is too long.',
			},
		},
	},
	footer: {
		tagline: 'Building web applications, and learning how to protect them.',
		navTitle: 'Navigate',
		socialTitle: 'Connect',
		rights: 'All rights reserved.',
	},
};
