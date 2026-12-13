import { createFileRoute } from '@tanstack/react-router';
import { ProjectsIndexPane } from '@/components/ide/panes/ProjectPanes';
import { seo } from '@/lib/seo';

export const Route = createFileRoute('/projects/')({
  head: () =>
    seo({
      title: 'Projects — Yash Ajay Magar',
      description:
        'Selected products, client builds, experiments and learning archives by Yash Ajay Magar — from AI tools and SaaS-style apps to developer utilities.',
      path: '/projects',
    }),
  component: ProjectsIndexPane,
});
