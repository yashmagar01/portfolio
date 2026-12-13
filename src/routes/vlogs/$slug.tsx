import { createFileRoute, notFound } from '@tanstack/react-router';
import { VlogPane } from '@/components/ide/panes/ContentPanes';
import { vlogs } from '@/data/vlogs';
import { seo } from '@/lib/seo';

export const Route = createFileRoute('/vlogs/$slug')({
  loader: ({ params }) => {
    const vlog = vlogs.find((v) => v.slug === params.slug);
    if (!vlog) throw notFound();
    return { vlog };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    return seo({
      title: `${loaderData.vlog.title} — Yash Ajay Magar`,
      description: loaderData.vlog.description,
      path: `/vlogs/${loaderData.vlog.slug}`,
    });
  },
  component: VlogDetail,
});

function VlogDetail() {
  const { vlog } = Route.useLoaderData();
  return <VlogPane slug={vlog.slug} />;
}
