export const SITE_URL = 'https://magar.xyz';
export const SITE_NAME = 'Yash Ajay Magar';
export const DEFAULT_OG_IMAGE = '/og-image.svg';

type SeoInput = {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article' | 'profile';
  image?: string;
  publishedTime?: string;
  modifiedTime?: string;
  tags?: string[];
  noIndex?: boolean;
};

/** Shared head metadata so every route emits the same canonical, OG and Twitter shape. */
export function seo({
  title,
  description,
  path,
  type = 'website',
  image = DEFAULT_OG_IMAGE,
  publishedTime,
  modifiedTime,
  tags,
  noIndex,
}: SeoInput) {
  const url = `${SITE_URL}${path === '/' ? '/' : path.replace(/\/$/, '')}`;
  const absoluteImage = image.startsWith('http') ? image : `${SITE_URL}${image}`;

  return {
    meta: [
      { title },
      { name: 'description', content: description },
      { name: 'author', content: SITE_NAME },
      { name: 'robots', content: noIndex ? 'noindex, nofollow' : 'index, follow' },
      { property: 'og:type', content: type },
      { property: 'og:site_name', content: 'magar.xyz' },
      { property: 'og:locale', content: 'en_IN' },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:url', content: url },
      { property: 'og:image', content: absoluteImage },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: absoluteImage },
      { name: 'twitter:creator', content: '@yashmag50534849' },
      ...(publishedTime ? [{ property: 'article:published_time', content: publishedTime }] : []),
      ...(modifiedTime ? [{ property: 'article:modified_time', content: modifiedTime }] : []),
      ...(tags ?? []).map((tag) => ({ property: 'article:tag', content: tag })),
    ],
    links: [{ rel: 'canonical', href: url }],
  };
}
