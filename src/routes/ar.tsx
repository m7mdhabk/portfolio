import { createFileRoute } from '@tanstack/react-router';
import { HomePage, homeHead } from '@/components/site/home-page';

export const Route = createFileRoute('/ar')({
	head: () => homeHead('ar'),
	component: HomePage,
});
