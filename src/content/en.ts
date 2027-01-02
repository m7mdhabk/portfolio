import { aural } from './site';
import type { Content, Project } from './types';

const projects: Project[] = [
	{
		...aural,
		name: "AUREL | Luxury car marketplace",
		summary: "A front-end prototype for comparing up to three luxury cars and trying out purchase and rental requests. Built with my team during NTI Creativa’s Web Design program.",
		tech: [
			"HTML",
			"CSS",
			"JavaScript",
			"localStorage"
		],
		role: "I worked on vehicle listings, detail pages and the side-by-side comparison.",
		coverAlt: "Aston Martin DB12 gallery, price and engine specifications in AUREL",
		comparisonAlt: "AUREL compares the DB12, Ferrari Roma and Lamborghini Huracán EVO by price, fuel economy and performance.",
		features: [
			"Browse photos and inspect engine and performance data.",
			"Compare three models and see which leads on each metric.",
			"Send a demo request as a buyer and review it as the owner."
		],
		challenge: "How could we show both sides of a rental request without a backend?",
		solution: "We kept requests in the browser and linked each one to its buyer and owner. Switching demo accounts reveals the same request from the other side.",
		overview: "A driver choosing between a lower price and faster acceleration needs more than a gallery. Our comparison view explains which model wins each category so the driver can decide what matters most.",
		architecture: [
			"Vehicle catalogue",
			"JavaScript comparison logic",
			"Browser storage"
		],
		decisions: [
			{
				title: "Compare like for like",
				body: "We compare each value separately. A lower price wins on cost while higher horsepower wins on power."
			},
			{
				title: "Keep the demo local",
				body: "localStorage preserves selections after a refresh. Other devices cannot see them, and no real payments are processed."
			}
		],
		implementation: "The catalogue supplies vehicle data. The comparison module stores selected IDs and looks up each car when rendering the table. The detail view combines the gallery, price and specifications."
	},
];

export const en: Content = {
	name: 'Mohamed Roshdy',
	title: 'Full-Stack Developer | Cybersecurity Enthusiast',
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
		greeting: "Hello, I'm",
		headline: 'Mohamed Roshdy',
		headlineAccent: 'Full-Stack Developer',
		intro:
			"I'm an Artificial Intelligence student at Horus University in Egypt. I build modern web applications with a focus on performance, usability, and security.",
		ctaWork: 'Explore My Work',
		ctaCv: 'Download My CV',
		facts: [
			{ label: 'Who', value: 'Full-Stack Developer and Cybersecurity Enthusiast' },
			{ label: 'What', value: 'Web applications, from interface to database' },
			{ label: 'Why', value: 'Careful work, clear communication, secure defaults' },
		],
		visualLabel:
			'Diagram of three stacked layers, interface, server and data, enclosed by a shield outline',
	},
	about: {
		title: 'About me',
		quote: 'I started with a simple question: what happens after I click Send?',
		blocks: [
			{
				heading: 'From UI to API',
				body: 'I started with web design, then followed the data from the browser to the server and database. Today I use React and TypeScript for interfaces and Node.js to build APIs.',
			},
			{
				heading: 'How I work',
				body: 'I study artificial intelligence at Horus University in Egypt. My interest in cybersecurity shapes the questions I ask early on. Who can access this data? What should the server validate? What if a connection drops mid-request?',
			},
			{
				heading: 'What’s next',
				body: 'I’m going deeper into backend development and data engineering. I’d like to work with a team that reviews code together and cares about how people use the web in both Arabic and English.',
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
		intro: 'My studies and hands-on training in web development.',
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
				kind: "training",
				period: "2026 – 2027",
				title: "Web Design",
				org: "NTI Creativa",
				body: "Built AUREL with a team, applying responsive layouts and JavaScript to a car marketplace prototype."
			},
			{
				kind: "education",
				period: "2024 – 2028 (expected)",
				title: "Artificial Intelligence · Intelligent Cyber Security",
				org: "Horus University in Egypt",
				body: "I study algorithms, database systems and computer networks and use Python for image processing."
			}
		],
	},
	services: {
		title: "Services",
		intro: "Choose a service to start a conversation. You can change it in the form.",
		valueLabel: "You receive",
		request: "Request service",
		field: "Service requested",
		other: "Other or undecided",
		items: [
			{
				id: "full-stack",
				title: "Full-stack applications",
				body: "Manage orders, users or bookings from one dashboard.",
				value: "A working app, database schema and setup guide.",
				tech: "React · Node.js · SQL",
			},
			{
				id: "landing",
				title: "Landing pages",
				body: "Give visitors one clear next step, from requesting a quote to signing up.",
				value: "A responsive page with a contact form and social sharing previews.",
				tech: "HTML · CSS · TypeScript",
			},
			{
				id: "frontend",
				title: "Frontend development",
				body: "Turn a design into a web interface people can navigate on any screen.",
				value: "Reusable components with loading, empty and error states.",
				tech: "React · TypeScript · Tailwind",
			},
			{
				id: "backend",
				title: "Backend development",
				body: "Connect your interface to a database and define who can access each action.",
				value: "A REST API with input checks, access rules and sample requests.",
				tech: "Node.js · Express · SQL",
			},
			{
				id: "responsive",
				title: "Mobile and RTL layouts",
				body: "Fix clipped menus, awkward forms and alignment issues in Arabic and English.",
				value: "Updated layouts and screenshots at agreed screen sizes.",
				tech: "CSS Grid · Flexbox",
			},
			{
				id: "performance",
				title: "Performance tuning",
				body: "Find what delays the first render and slows down interaction.",
				value: "Targeted fixes and a before-and-after performance report.",
				tech: "Lighthouse · DevTools",
			},
			{
				id: "maintenance",
				title: "Website maintenance",
				body: "Resolve a recurring bug or update an existing feature.",
				value: "A tested fix, a change summary and deployment notes.",
				tech: "Git · Vitest · Vercel",
			},
			{
				id: "security",
				title: "Basic security review",
				body: "Review access checks, form validation and configuration in your own code.",
				value: "Prioritized findings and practical fixes for the agreed scope.",
				tech: "OWASP · Code review",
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
		availability: "Available for freelance work and internships",
		channels: 'Other ways to reach me',
		email: 'Email',
		hire: "Hire me",
		topic: "What’s this about?",
		general: "General question",
		freelance: "Freelance work",
		role: "Job opportunity",
		internship: "Internship",
		budget: "Estimated budget (optional)",
		budgetHint: "e.g. USD 500 or flexible",
		privacy: "I store your name, email and message to reply to your inquiry and receive a copy by email. Please leave out sensitive information.",
		limit: "Message limit reached. Try again in ten minutes or email me directly.",
		copy: "Copy email",
		copied: "Copied",
		copyError: "Copy the address manually",
		form: {
			name: 'Name',
			email: 'Email',
			message: 'Message',
			namePlaceholder: 'Your name',
			emailPlaceholder: 'you@example.com',
			messagePlaceholder: 'What would you like to talk about?',
			send: 'Send message',
			sending: 'Sending…',
			success: "Message received. Thanks for getting in touch!",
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
