import { createFileRoute } from '@tanstack/react-router';
import { privacyHead } from '@/components/site/privacy-head';
import { PrivacyPage } from '@/components/site/privacy-page';

export const Route = createFileRoute('/ar_/privacy')({
  head: () => privacyHead('ar'),
  component: PrivacyPage,
});
