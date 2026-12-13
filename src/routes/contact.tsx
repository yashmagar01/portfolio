import { createFileRoute } from '@tanstack/react-router';
import { ContactPane } from '@/components/ide/panes/ContactPane';
import { seo } from '@/lib/seo';

export const Route = createFileRoute('/contact')({
  head: () =>
    seo({
      title: 'Contact — Yash Ajay Magar',
      description:
        'Get in touch with Yash Ajay Magar about client work, collaborations, internships or a question about something he built.',
      path: '/contact',
      type: 'profile',
    }),
  component: ContactPane,
});
