import { createFileRoute } from '@tanstack/react-router';
import { ResumePane } from '@/components/ide/panes/ResumePane';
import { seo } from '@/lib/seo';

export const Route = createFileRoute('/about/resume')({
  head: () =>
    seo({
      title: 'Resume — Yash Ajay Magar',
      description: 'Resume summary for Yash Ajay Magar — developer and AI builder in Pune.',
      path: '/about/resume',
      type: 'profile',
    }),
  component: ResumePane,
});
