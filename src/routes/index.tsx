import { createFileRoute } from '@tanstack/react-router';
import { ReadmePane } from '@/components/ide/panes/ReadmePane';
import { seo } from '@/lib/seo';

export const Route = createFileRoute('/')({
  head: () =>
    seo({
      title: 'Yash Ajay Magar — AI Builder · Developer · Diploma Student',
      description:
        'Portfolio of Yash Ajay Magar — AI enthusiast, full-stack developer, and diploma student building AI-driven web products, developer tools, and open-source projects from Pune, India.',
      path: '/',
    }),
  component: Index,
});

function Index() {
  return <ReadmePane />;
}
