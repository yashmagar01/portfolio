import { createFileRoute } from '@tanstack/react-router';
import { VlogsIndexPane } from '@/components/ide/panes/ContentPanes';
import { seo } from '@/lib/seo';

export const Route = createFileRoute('/vlogs/')({
  head: () =>
    seo({
      title: 'Vlogs — Yash Ajay Magar',
      description:
        'Short videos about building software, learning in public and shipping from a college hostel room. No episodes published yet — the first batch is in progress.',
      path: '/vlogs',
    }),
  component: VlogsIndexPane,
});
