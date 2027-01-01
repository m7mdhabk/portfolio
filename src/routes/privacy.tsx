import { createFileRoute } from '@tanstack/react-router';
import { PrivacyPage, privacyHead } from '@/components/site/privacy-page';

export const Route = createFileRoute('/privacy')({
  head: () => privacyHead('en'),
  component: PrivacyPage,
});
