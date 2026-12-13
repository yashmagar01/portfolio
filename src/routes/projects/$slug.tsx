import { createFileRoute, notFound } from '@tanstack/react-router';
import { ProjectPane } from '@/components/ide/panes/ProjectPanes';
import { publishedProjects } from '@/data/publication';
import { seo } from '@/lib/seo';

export const Route = createFileRoute('/projects/$slug')({
  loader: ({ params }) => {
    const project = publishedProjects.find((p) => p.slug === params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const { project } = loaderData;
    return seo({
      title: `${project.title} — Yash Ajay Magar`,
      description: project.tagline,
      path: `/projects/${project.slug}`,
      image: project.bannerImage ?? project.screenshots?.[0] ?? '/og-image.svg',
    });
  },
  component: ProjectDetail,
});

function ProjectDetail() {
  const { project } = Route.useLoaderData();
  return <ProjectPane slug={project.slug} />;
}
