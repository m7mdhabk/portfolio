import { useEffect, useState } from 'react';
import { Link } from '@tanstack/react-router';

import { sectionIds } from '@/content/site';
import { useSite } from '@/lib/site-context';

import { BrandMark } from './icons';
import { SocialLinks } from './social';

const launchYear = 2026;

function CopyrightYears() {
	// Keep the server and first client render identical, even across New Year.
	const [year, setYear] = useState(launchYear);
	useEffect(() => {
		setYear(new Date().getUTCFullYear());
	}, []);
	return year > launchYear ? `${launchYear}–${year}` : String(launchYear);
}

export function Footer() {
	const { t, locale } = useSite();
	return (
		<footer className="border-t border-border bg-surface">
			<div className="mx-auto grid max-w-6xl gap-12 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_auto]">
				<div>
					<div className="flex items-center gap-2.5 font-display text-base font-semibold">
						<BrandMark className="size-10 shrink-0 object-contain" />
						{t.name}
					</div>
					<p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
						{t.footer.tagline}
					</p>
				</div>
				<nav aria-label={t.footer.navTitle}>
					<h2 className="label-mono text-muted-foreground">{t.footer.navTitle}</h2>
					<ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
						{sectionIds.map((id) => (
							<li key={id}>
								<Link
									to={locale === 'ar' ? '/ar' : '/'}
									hash={id}
									className="text-muted-foreground transition-colors hover:text-foreground">
									{t.nav[id]}
								</Link>
							</li>
						))}
					</ul>
				</nav>
				<div>
					<h2 className="label-mono text-muted-foreground">{t.footer.socialTitle}</h2>
					<SocialLinks className="mt-4" />
				</div>
			</div>
			<div className="border-t border-border">
				<p className="mx-auto max-w-6xl px-5 py-5 text-xs text-muted-foreground sm:px-8">
					© <CopyrightYears /> {t.name}. {t.footer.rights}{' '}
					<Link to={locale === 'ar' ? '/ar/privacy' : '/privacy'}
						className="ms-2 inline-block py-2 underline underline-offset-4 hover:text-foreground">
						{locale === 'ar' ? 'سياسة الخصوصية' : 'Privacy policy'}
					</Link>
				</p>
			</div>
		</footer>
	);
}
