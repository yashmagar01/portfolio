import { createFileRoute } from '@tanstack/react-router';
import { EducationPane } from '@/components/ide/panes/AboutPanes';
import { seo } from '@/lib/seo';

export const Route = createFileRoute('/about/education')({
  head: () =>
    seo({
      title: 'Education — Yash Ajay Magar',
      description: 'Education and coursework of Yash Ajay Magar.',
      path: '/about/education',
      type: 'profile',
    }),
  component: EducationPane,
});
