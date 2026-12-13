import { createFileRoute } from '@tanstack/react-router';
import { AboutPane } from '@/components/ide/panes/AboutPane';
import { seo } from '@/lib/seo';

export const Route = createFileRoute('/about/')({
  head: () =>
    seo({
      title: 'About — Yash Ajay Magar',
      description:
        'The longer story: Yash Ajay Magar is a computer engineering student in Pune building AI products, client software and developer tools in public.',
      path: '/about',
      type: 'profile',
    }),
  component: AboutIndex,
});

function AboutIndex() {
  return <AboutPane />;
}
