import { createFileRoute } from '@tanstack/react-router';
import { FreelancingPane } from '@/components/ide/panes/FreelancingPane';
import { seo } from '@/lib/seo';

export const Route = createFileRoute('/freelancing')({
  head: () =>
    seo({
      title: 'Freelancing & Client Work — Yash Ajay Magar',
      description:
        'Selected client work by Yash Ajay Magar: booking platforms, offline-first billing and brand storefronts, with the problem, work performed and verified outcomes.',
      path: '/freelancing',
      type: 'profile',
    }),
  component: FreelancingPane,
});
