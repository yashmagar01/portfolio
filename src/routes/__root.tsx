import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import {
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from '@tanstack/react-router';
import { type ReactNode } from 'react';

import appCss from '../styles.css?url';
import { TabsProvider } from '@/lib/ide/tabs-context';
import { Workspace } from '@/components/ide/Workspace';
import { EditorContainer, Item, KeywordLabel } from '@/components/ide/panes/editor-shell';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Yash Ajay Magar',
  alternateName: ['Yash Magar', 'yashmagar01'],
  givenName: 'Yash',
  familyName: 'Magar',
  jobTitle: 'AI Builder · Developer · Diploma Student',
  description:
    'Portfolio of Yash Ajay Magar — AI enthusiast, full-stack developer, and open-source contributor.',
  url: 'https://magar.xyz',
  email: 'yashajaymagar10@gmail.com',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Pune',
    addressCountry: 'IN',
  },
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'Government Polytechnic Awasari',
  },
  knowsAbout: [
    'Web development',
    'Artificial intelligence',
    'React',
    'TypeScript',
    'Full-stack development',
  ],
  sameAs: [
    'https://github.com/yashmagar01',
    'https://www.linkedin.com/in/yash-magar/',
    'https://x.com/yashmag50534849',
  ],
};

const notFoundLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/freelancing', label: 'Freelancing' },
  { to: '/blog', label: 'Writing' },
  { to: '/vlogs', label: 'Vlogs' },
  { to: '/contact', label: 'Contact' },
] as const;

function NotFoundComponent() {
  return (
    <EditorContainer>
      <Item>
        <KeywordLabel># 404</KeywordLabel>
      </Item>
      <Item className="mt-3">
        <h1 className="text-3xl font-semibold tracking-tight">Cannot resolve file</h1>
      </Item>
      <Item className="mt-2">
        <p className="font-mono text-sm text-muted-foreground">
          This URL isn't in the workspace. Open one of these files instead:
        </p>
      </Item>
      <Item className="mt-6">
        <nav aria-label="Workspace files" className="grid gap-1">
          {notFoundLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="group flex items-center justify-between rounded-md border border-border px-3 py-2 transition-colors hover:border-primary/40 hover:bg-hover"
            >
              <span className="text-sm">{link.label}</span>
              <span aria-hidden className="font-mono text-[11px] text-muted-foreground">
                {link.to}
              </span>
            </Link>
          ))}
        </nav>
      </Item>
    </EditorContainer>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      {
        title: 'Yash Ajay Magar — AI Builder · Developer · Diploma Student',
      },
      {
        name: 'description',
        content:
          'Portfolio of Yash Ajay Magar — AI enthusiast, full-stack developer, and diploma student building AI-driven web products, developer tools, and open-source projects from Pune, India.',
      },
      { name: 'author', content: 'Yash Ajay Magar' },
      {
        name: 'keywords',
        content:
          'Yash Ajay Magar, Yash Magar, full-stack developer, AI enthusiast, portfolio, React, TypeScript, Pune, India, diploma student, web developer, open source',
      },
      { name: 'robots', content: 'index, follow' },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: 'magar.xyz' },
      { property: 'og:locale', content: 'en_IN' },
      {
        property: 'og:title',
        content: 'Yash Ajay Magar — AI Builder · Developer · Diploma Student',
      },
      {
        property: 'og:description',
        content:
          'Portfolio of Yash Ajay Magar — AI enthusiast, full-stack developer, and diploma student building AI-driven web products, developer tools, and open-source projects from Pune, India.',
      },
      { property: 'og:image', content: 'https://magar.xyz/og-image.svg' },
      { property: 'og:image:alt', content: 'Yash Ajay Magar — portfolio' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:site', content: '@yashmag50534849' },
      {
        name: 'twitter:title',
        content: 'Yash Ajay Magar — AI Builder · Developer · Diploma Student',
      },
      {
        name: 'twitter:description',
        content:
          'Portfolio of Yash Ajay Magar — AI enthusiast, full-stack developer, and diploma student building AI-driven web products, developer tools, and open-source projects from Pune, India.',
      },
      { name: 'twitter:image', content: 'https://magar.xyz/og-image.svg' },
      { name: 'twitter:creator', content: '@yashmag50534849' },
    ],
    links: [
      { rel: 'stylesheet', href: appCss },
      { rel: 'icon', href: '/favicon.ico', type: 'image/x-icon' },
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap',
      },
    ],
    scripts: [
      {
        type: 'application/ld+json',
        children: JSON.stringify(jsonLd),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <TabsProvider>
        <Workspace />
      </TabsProvider>
    </QueryClientProvider>
  );
}
