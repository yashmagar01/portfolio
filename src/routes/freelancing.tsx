import { createFileRoute } from '@tanstack/react-router';
import { FreelancingPane } from '@/components/ide/panes/FreelancingPane';
import { seo } from '@/lib/seo';

export const Route = createFileRoute('/freelancing')({
  head: () =>
    seo({
      title: 'Freelancing & Client Work — Yash Ajay Magar',
      description:
        'Client work by Yash Ajay Magar, published only after written owner permission. Pending records remain private.',
      path: '/freelancing',
      type: 'profile',
    }),
  component: FreelancingPane,
});
