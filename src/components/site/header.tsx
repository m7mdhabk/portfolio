import { Link, useLocation } from '@tanstack/react-router';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';

import type { SectionId } from '@/content/site';
import { sectionIds } from '@/content/site';
import { useSite } from '@/lib/site-context';
import { clsx as cn } from "clsx";

import { BrandMark } from './icons';

function useActiveSection(enabled: boolean): SectionId | null {
	const [active, setActive] = useState<SectionId | null>(null);
	useEffect(() => {
		if (!enabled) {
			setActive(null);
			return;
		}
		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					const id = entry.target.id as SectionId;
					if (entry.isIntersecting) setActive(id);
					else setActive((current) => (current === id ? null : current));
				}
			},
			{ rootMargin: '-45% 0px -50% 0px' },
		);
		for (const id of sectionIds) {
			const el = document.getElementById(id);
			if (el) observer.observe(el);
		}
		return () => observer.disconnect();
	}, [enabled]);
	return active;
}

export function Header() {
	const { t, locale, setLocale, theme, toggleTheme } = useSite();
	const pathname = useLocation({ select: (location) => location.pathname });
	const onPrivacy = pathname.replace(/\/$/, '') === '/privacy' || pathname.replace(/\/$/, '') === '/ar/privacy';
	const onHome = pathname === '/' || pathname === '/ar' || pathname === '/ar/';
	const activeSection = useActiveSection(onHome);
	const active: SectionId | null = onHome
		? activeSection
		: pathname.startsWith('/projects')
			? 'projects'
			: null;

	const [open, setOpen] = useState(false);
	const [scrolled, setScrolled] = useState(false);
	const linkRefs = useRef<Partial<Record<SectionId, HTMLAnchorElement | null>>>({});
	const [indicator, setIndicator] = useState<{ left: number; width: number } | null>(null);

	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 8);
		onScroll();
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	}, []);

	useLayoutEffect(() => {
		const el = active ? linkRefs.current[active] : null;
		setIndicator(el ? { left: el.offsetLeft, width: el.offsetWidth } : null);
	}, [active, locale]);

	useEffect(() => setOpen(false), [pathname]);

	return (
		<header
			className={cn(
				'sticky top-0 z-50 border-b transition-colors duration-300',
				scrolled || open
					? 'border-border bg-background/85 backdrop-blur-md'
					: 'border-transparent bg-transparent',
			)}>
			<div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
				<Link
					to={locale === 'ar' ? '/ar' : '/'}
					className="flex min-w-0 items-center gap-2.5 font-display text-sm font-semibold tracking-tight">
					<BrandMark className="size-9 shrink-0 object-contain transition-transform duration-300 hover:scale-110 sm:size-10" />
					<span className="truncate">{t.name}</span>
				</Link>

				<nav
					aria-label={t.footer.navTitle}
					className="relative hidden lg:block">
					<ul className="flex items-center">
						{sectionIds.map((id) => (
							<li key={id}>
								<Link
									to={locale === 'ar' ? '/ar' : '/'}
									hash={id}
									ref={(el) => {
										linkRefs.current[id] = el;
									}}
									aria-current={active === id ? 'true' : undefined}
									className={cn(
										'block px-3 py-2 text-sm transition-colors',
										id === 'contact' && 'rounded-md bg-primary font-semibold !text-primary-foreground hover:opacity-90',
										active === id
											? 'text-foreground'
											: 'text-muted-foreground hover:text-foreground',
									)}>
									{id === 'contact' ? t.contact.hire : t.nav[id]}
								</Link>
							</li>
						))}
					</ul>
					<span
						aria-hidden="true"
						className="absolute -bottom-[13px] h-px bg-primary transition-all duration-300 ease-out"
						style={{
							left: indicator ? indicator.left + 12 : 0,
							width: indicator ? indicator.width - 24 : 0,
							opacity: indicator ? 1 : 0,
						}}
					/>
				</nav>

				<div className="flex shrink-0 items-center gap-1">
					{onHome || onPrivacy ? (
						<Link
							to={onPrivacy ? (locale === 'en' ? '/ar/privacy' : '/privacy') : (locale === 'en' ? '/ar' : '/')}
							hash={true}
							lang={locale === 'en' ? 'ar' : 'en'}
							className="rounded-md px-2.5 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground">
							{t.ui.switchLanguage}
						</Link>
					) : (
					<button
						type="button"
						onClick={() => setLocale(locale === 'en' ? 'ar' : 'en')}
						lang={locale === 'en' ? 'ar' : 'en'}
						className="rounded-md px-2.5 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground">
						{t.ui.switchLanguage}
					</button>
					)}
					<button
						type="button"
						onClick={toggleTheme}
						aria-label={theme === 'dark' ? t.ui.toLight : t.ui.toDark}
						className="grid size-9 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground">
						{theme === 'dark' ? <Sun className="size-4" /> : <Moon className="size-4" />}
					</button>
					<button
						type="button"
						onClick={() => setOpen((value) => !value)}
						aria-expanded={open}
						aria-controls="mobile-nav"
						aria-label={open ? t.ui.close : t.ui.menu}
						className="grid size-9 place-items-center rounded-md text-foreground transition-colors hover:bg-accent lg:hidden">
						{open ? <X className="size-4" /> : <Menu className="size-4" />}
					</button>
				</div>
			</div>

			{open && (
				<nav
					id="mobile-nav"
					aria-label={t.ui.menu}
					className="border-t border-border lg:hidden">
					<ul className="mx-auto max-w-6xl px-5 py-3 sm:px-8">
						{sectionIds.map((id, i) => (
							<li key={id}>
								<Link
									to={locale === 'ar' ? '/ar' : '/'}
									hash={id}
									onClick={() => setOpen(false)}
									className={cn(
										'flex items-baseline gap-4 border-b border-border py-3.5 text-base last:border-b-0',
									id === 'contact' && 'font-semibold !text-primary',
										active === id ? 'text-primary' : 'text-foreground',
									)}>
									<span className="label-mono text-muted-foreground">
										{String(i + 1).padStart(2, '0')}
									</span>
									{id === 'contact' ? t.contact.hire : t.nav[id]}
								</Link>
							</li>
						))}
					</ul>
				</nav>
			)}
		</header>
	);
}
