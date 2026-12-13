import { createFileRoute } from '@tanstack/react-router';
import { SkillsPane } from '@/components/ide/panes/AboutPanes';
import { seo } from '@/lib/seo';

export const Route = createFileRoute('/about/skills')({
  head: () =>
    seo({
      title: 'Skills — Yash Ajay Magar',
      description: 'Tools and technologies Yash Ajay Magar works with, rated honestly.',
      path: '/about/skills',
      type: 'profile',
    }),
  component: SkillsPane,
});
