import { createFileRoute, notFound } from '@tanstack/react-router';
import { PostPane } from '@/components/ide/panes/ContentPanes';
import { posts } from '@/data/blog';
import { seo } from '@/lib/seo';

export const Route = createFileRoute('/blog/$slug')({
  loader: ({ params }) => {
    const post = posts.find((p) => p.slug === params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const { post } = loaderData;
    const url = `https://magar.xyz/blog/${post.slug}`;
    return {
      ...seo({
        title: `${post.title} — Yash Magar`,
        description: post.description || post.excerpt,
        path: `/blog/${post.slug}`,
        type: 'article',
        image: post.coverImage || '/og-image.svg',
        publishedTime: post.date,
        modifiedTime: post.updatedDate,
        tags: post.tags,
      }),
      links: [
        { rel: 'canonical', href: post.canonical || url },
        ...(post.github ? [{ rel: 'alternate', href: post.github, type: 'text/html' }] : []),
      ],
      scripts: [
        {
          type: 'application/ld+json',
          children: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: post.title,
            description: post.description || post.excerpt,
            url,
            datePublished: post.date,
            ...(post.updatedDate ? { dateModified: post.updatedDate } : {}),
            keywords: post.tags.join(', '),
            wordCount: post.wordCount,
            author: {
              '@type': 'Person',
              name: 'Yash Ajay Magar',
              url: 'https://magar.xyz',
              sameAs: [
                'https://github.com/yashmagar01',
                'https://www.linkedin.com/in/yash-magar/',
                'https://x.com/yashmag50534849',
              ],
            },
            publisher: { '@type': 'Person', name: 'Yash Ajay Magar', url: 'https://magar.xyz' },
          }),
        },
      ],
    };
  },
  component: PostDetail,
});

function PostDetail() {
  const { post } = Route.useLoaderData();
  return <PostPane slug={post.slug} />;
}
