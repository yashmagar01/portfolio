import type { OpenTab } from './tabs-context';
import { publishedProjects } from '@/data/publication';
import { posts } from '@/data/blog';
import { vlogs } from '@/data/vlogs';

/** The single place that knows which virtual file maps to which URL. */
export const HOME_FILE_ID = 'README.md';

const STATIC_FILES: Record<string, { route: string; label?: string; path?: string }> = {
  'README.md': { route: '/', label: 'README.md', path: 'README.md' },
  'about/README.md': { route: '/about', label: 'about/README.md', path: 'about/README.md' },
  'about/skills.json': { route: '/about/skills', label: 'skills.json', path: 'about/skills.json' },
  'about/education.md': {
    route: '/about/education',
    label: 'education.md',
    path: 'about/education.md',
  },
  'about/resume.md': { route: '/about/resume', label: 'resume.md', path: 'about/resume.md' },
  'projects/README.md': {
    route: '/projects',
    label: 'projects/README.md',
    path: 'projects/README.md',
  },
  'freelancing/README.md': {
    route: '/freelancing',
    label: 'freelancing/README.md',
    path: 'freelancing/README.md',
  },
  'blog/README.md': { route: '/blog', label: 'blog/README.md', path: 'blog/README.md' },
  'vlogs/README.md': { route: '/vlogs', label: 'vlogs/README.md', path: 'vlogs/README.md' },
  'contact.json': { route: '/contact', label: 'contact.json', path: 'contact.json' },
};

const STATIC_ROUTES: Record<string, string> = {
  '/': 'README.md',
  '/about': 'about/README.md',
  '/about/skills': 'about/skills.json',
  '/about/education': 'about/education.md',
  '/about/resume': 'about/resume.md',
  '/projects': 'projects/README.md',
  '/freelancing': 'freelancing/README.md',
  '/blog': 'blog/README.md',
  '/vlogs': 'vlogs/README.md',
  '/contact': 'contact.json',
};

/** "projects/anicafe" → "/projects/anicafe" */
export function pathForFileId(id: string): string {
  const known = STATIC_FILES[id];
  if (known) return known.route;
  const [folder, ...rest] = id.split('/');
  const slug = rest.join('/');
  if (slug && (folder === 'projects' || folder === 'blog' || folder === 'vlogs')) {
    return `/${folder}/${slug}`;
  }
  return '/';
}

export function fileIdForPath(pathname: string): string {
  const clean = pathname !== '/' ? pathname.replace(/\/+$/, '') : '/';
  const known = STATIC_ROUTES[clean];
  if (known) return known;
  const match = clean.match(/^\/(projects|blog|vlogs)\/([^/]+)$/);
  if (match) {
    const [, folder, slug] = match;
    if (folder === 'projects' && !publishedProjects.some((p) => p.slug === slug)) {
      return HOME_FILE_ID;
    }
    return `${folder}/${slug}`;
  }
  return HOME_FILE_ID;
}

export function tabForFileId(id: string): OpenTab {
  const known = STATIC_FILES[id];
  const [folder, ...rest] = id.split('/');
  const slug = rest.join('/');
  if (slug && folder === 'projects') {
    const project = publishedProjects.find((p) => p.slug === slug);
    if (project) return { id, label: project.file, path: `projects/${project.file}`, kind: 'file' };
  }
  if (slug && folder === 'blog') {
    const post = posts.find((p) => p.slug === slug);
    if (post) return { id, label: post.file, path: `blog/${post.file}`, kind: 'file' };
  }
  if (slug && folder === 'vlogs') {
    const vlog = vlogs.find((v) => v.slug === slug);
    if (vlog) return { id, label: vlog.file, path: `vlogs/${vlog.file}`, kind: 'file' };
  }
  const fallback = id.split('/').pop() || 'README.md';
  return {
    id,
    label: known?.label ?? fallback,
    path: known?.path ?? (rest.length ? id : `${folder}/${fallback}`),
    kind: 'file',
  };
}
