import { writeFileSync } from 'node:fs';
import { caseStudies, isCaseStudyPublic } from '../src/data/freelancing.ts';
import { isProjectPublished, projects } from '../src/data/projects.ts';
import { posts } from '../src/data/blog.ts';
import { vlogs } from '../src/data/vlogs.ts';

const SITE = 'https://magar.xyz';
const publicCaseStudySlugs = new Set(
  caseStudies.filter(isCaseStudyPublic).map((study) => study.slug)
);
const publicProjects = projects.filter((project) =>
  isProjectPublished(project, publicCaseStudySlugs)
);

const entries = [
  { loc: '/', changefreq: 'monthly', priority: '1.0' },
  { loc: '/about', changefreq: 'monthly', priority: '0.8' },
  { loc: '/about/skills', changefreq: 'monthly', priority: '0.6' },
  { loc: '/about/education', changefreq: 'monthly', priority: '0.6' },
  { loc: '/about/resume', changefreq: 'monthly', priority: '0.7' },
  { loc: '/projects', changefreq: 'monthly', priority: '0.9' },
  ...publicProjects.map((p) => ({
    loc: `/projects/${p.slug}`,
    changefreq: 'monthly',
    priority: '0.7',
  })),
  { loc: '/freelancing', changefreq: 'monthly', priority: '0.8' },
  { loc: '/blog', changefreq: 'weekly', priority: '0.8' },
  ...posts
    .filter((p) => !p.draft)
    .map((p) => ({
      loc: `/blog/${p.slug}`,
      lastmod: p.updatedDate ?? p.date,
      changefreq: 'monthly',
      priority: '0.7',
    })),
  { loc: '/vlogs', changefreq: 'monthly', priority: '0.5' },
  ...vlogs.map((v) => ({
    loc: `/vlogs/${v.slug}`,
    lastmod: v.date,
    changefreq: 'monthly',
    priority: '0.5',
  })),
  { loc: '/contact', changefreq: 'yearly', priority: '0.6' },
];

const body = entries
  .map(({ loc, lastmod, changefreq, priority }) => {
    const lines = [`    <loc>${SITE}${loc}</loc>`];
    if (lastmod) lines.push(`    <lastmod>${lastmod}</lastmod>`);
    lines.push(`    <changefreq>${changefreq}</changefreq>`);
    lines.push(`    <priority>${priority}</priority>`);
    return `  <url>\n${lines.join('\n')}\n  </url>`;
  })
  .join('\n');

writeFileSync(
  new URL('../public/sitemap.xml', import.meta.url),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`
);

console.log(`Wrote ${entries.length} URLs to public/sitemap.xml`);
