import { Footer } from '@/components/site/footer';
import { Header } from '@/components/site/header';
import { SiteProvider, prePaintScript, useHomeLocale } from '@/lib/site-context';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import {
	HeadContent,
	Link,
	Outlet,
	Scripts,
	createRootRouteWithContext,
	useRouter,
	type ErrorComponentProps,
} from '@tanstack/react-router';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { useEffect, type ReactNode } from 'react';
import { reportLovableError } from '../lib/lovable-error-reporting';
import '../styles.css';

function NotFoundComponent() {
	return (
		<div className="flex min-h-screen items-center justify-center bg-background px-4">
			<div className="max-w-md text-center">
				<h1 className="text-7xl font-bold text-foreground">404</h1>
				<h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
				<p className="mt-2 text-sm text-muted-foreground">
					The page you're looking for doesn't exist or has been moved.
				</p>
				<div className="mt-6">
					<Link
						to="/"
						className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90">
						Go home
					</Link>
				</div>
			</div>
		</div>
	);
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
	console.error(error);
	const router = useRouter();
	useEffect(() => {
		reportLovableError(error, { boundary: 'tanstack_root_error_component' });
	}, [error]);

	return (
		<div className="flex min-h-screen items-center justify-center bg-background px-4">
			<div className="max-w-md text-center">
				<h1 className="text-xl font-semibold tracking-tight text-foreground">
					This page didn't load
				</h1>
				<p className="mt-2 text-sm text-muted-foreground">
					Something went wrong on our end. You can try refreshing or head back home.
				</p>
				<div className="mt-6 flex flex-wrap justify-center gap-2">
					<button
						onClick={() => {
							router.invalidate();
							reset();
						}}
						className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90">
						Try again
					</button>
					<a
						href="/"
						className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent">
						Go home
					</a>
				</div>
			</div>
		</div>
	);
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
	head: () => ({
		// Replace these placeholders with the app's name and description when first building the app.
		// Each content route, / included, must still set its own head(). Never add og:image or
		// twitter:image here: every page without its own would inherit the root's preview image.
		meta: [
			{ charSet: 'utf-8' },
			{ name: 'viewport', content: 'width=device-width, initial-scale=1' },
			{ title: 'Mohamed Roshdy — Full-Stack Developer' },
			{
				name: 'description',
				content: 'Portfolio of Mohamed Roshdy, full-stack developer and cybersecurity enthusiast.',
			},
			{ name: 'author', content: 'Mohamed Roshdy' },
			{ property: 'og:title', content: 'Mohamed Roshdy — Full-Stack Developer' },
			{
				property: 'og:description',
				content: 'Portfolio of Mohamed Roshdy, full-stack developer and cybersecurity enthusiast.',
			},
			{ property: 'og:type', content: 'website' },
			{ name: 'twitter:card', content: 'summary_large_image' },
		],
		links: [
			// M7 Personal Brand Favicon
			{
				rel: 'icon',
				href: '/favicon.png',
				type: 'image/png',
				sizes: '96x96',
			},
			{
				rel: 'icon',
				href: '/favicon.svg',
				type: 'image/svg+xml',
				sizes: 'any',
			},
		],
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
	const lang = useHomeLocale() ?? "en";
	return (
		<html
			lang={lang}
			dir={lang === 'ar' ? 'rtl' : 'ltr'}
			className="dark"
			suppressHydrationWarning>
			<head>
				<link
					rel="preload"
					as="font"
					type="font/woff2"
					crossOrigin="anonymous"
					href={lang === 'ar'
						? '/fonts/ibm-plex-sans-arabic-arabic-600-normal.woff2'
						: '/fonts/sora-latin-wght-normal.woff2'}
				/>
				<link
					rel="preload"
					media="(max-width: 47.999rem)"
					as="font"
					type="font/woff2"
					crossOrigin="anonymous"
					href={lang === 'ar'
						? '/fonts/ibm-plex-sans-arabic-arabic-400-normal.woff2'
						: '/fonts/inter-latin-wght-normal.woff2'}
				/>
				<link rel="preload" as="font" type="font/woff2" crossOrigin="anonymous" href="/fonts/jetbrains-mono-latin-wght-normal.woff2" />
				<HeadContent />
				<script dangerouslySetInnerHTML={{ __html: prePaintScript }} />
			</head>

			<body>
				{children}
				<Analytics />
				<SpeedInsights />
				<Scripts />
			</body>
		</html>
	);
}

function RootComponent() {
	const { queryClient } = Route.useRouteContext();

	return (
		<QueryClientProvider client={queryClient}>
			{/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
			<SiteProvider>
				<div className="flex min-h-screen flex-col">
					<Header />
					<main className="flex-1">
						<Outlet />
					</main>
					<Footer />
				</div>
			</SiteProvider>
		</QueryClientProvider>
	);
}
