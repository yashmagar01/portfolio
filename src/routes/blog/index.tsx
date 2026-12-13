import { createFileRoute } from '@tanstack/react-router';
import { BlogIndexPane } from '@/components/ide/panes/ContentPanes';
import { posts } from '@/data/blog';
import { seo } from '@/lib/seo';

export const Route = createFileRoute('/blog/')({
  head: () => {
    const base = seo({
      title: 'Writing — Yash Magar',
      description:
        'Essays, opinions, and technical notes by Yash Magar — a developer and AI builder shipping software from Pune, India.',
      path: '/blog',
    });
    return {
      ...base,
      scripts: [
        {
          type: 'application/ld+json',
          children: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Blog',
            name: 'Writing by Yash Magar',
            url: 'https://magar.xyz/blog',
            author: { '@type': 'Person', name: 'Yash Ajay Magar', url: 'https://magar.xyz' },
            blogPost: posts.map((p) => ({
              '@type': 'BlogPosting',
              headline: p.title,
              url: `https://magar.xyz/blog/${p.slug}`,
              datePublished: p.date,
              description: p.excerpt,
            })),
          }),
        },
      ],
    };
  },
  component: BlogIndexPane,
});
