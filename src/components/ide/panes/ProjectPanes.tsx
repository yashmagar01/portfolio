import { useMemo, useRef, useState, type ReactNode } from 'react';
import { motion } from 'motion/react';
import {
  Archive,
  Calendar,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  GitFork,
  Github,
  LayoutGrid,
  List,
  Pin,
  Sparkles,
  Tag,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { publishedProjects } from '@/data/publication';
import {
  classifyProject,
  isProjectActive,
  projects,
  projectOwnership,
  type Project,
  type ProjectClassification,
  type ProjectLifecycle,
} from '@/data/projects';
import { useTabs, type OpenTab } from '@/lib/ide/tabs-context';
import { CommentCaption, EditorContainer, Item, KeywordLabel } from './editor-shell';

const CATEGORY_LABEL: Record<string, string> = {
  web: 'web',
  mobile: 'mobile',
  tool: 'tool',
  ai: 'ai',
  learning: 'learning',
};

const LIFECYCLE_META: Record<ProjectLifecycle, { label: string; className: string }> = {
  shipped: {
    label: 'shipped',
    className: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
  },
  maintained: {
    label: 'maintained',
    className: 'border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-300',
  },
  beta: {
    label: 'beta',
    className: 'border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300',
  },
  paused: {
    label: 'paused',
    className: 'border-orange-500/30 bg-orange-500/10 text-orange-700 dark:text-orange-300',
  },
  archived: {
    label: 'archived',
    className: 'border-muted-foreground/30 bg-muted/70 text-muted-foreground',
  },
};

const categoryGradients: Record<string, string> = {
  web: 'linear-gradient(135deg, oklch(0.55 0.17 240) 0%, oklch(0.4 0.2 260) 50%, oklch(0.35 0.15 280) 100%)',
  mobile:
    'linear-gradient(135deg, oklch(0.6 0.15 165) 0%, oklch(0.5 0.18 185) 50%, oklch(0.4 0.15 200) 100%)',
  tool: 'linear-gradient(135deg, oklch(0.65 0.18 75) 0%, oklch(0.55 0.22 55) 50%, oklch(0.45 0.2 35) 100%)',
  ai: 'linear-gradient(135deg, oklch(0.55 0.2 305) 0%, oklch(0.45 0.25 290) 50%, oklch(0.4 0.2 270) 100%)',
  learning:
    'linear-gradient(135deg, oklch(0.5 0.05 250) 0%, oklch(0.4 0.06 230) 50%, oklch(0.32 0.05 210) 100%)',
};

function lifecycleMeta(status: ProjectLifecycle) {
  return LIFECYCLE_META[status] ?? LIFECYCLE_META.archived;
}

const CLASSIFICATION_META: Record<ProjectClassification, { label: string; note: string }> = {
  featured: { label: 'featured', note: 'portfolio picks' },
  'development-hell': { label: 'development hell', note: 'unfinished builds' },
  'learning-archive': { label: 'learning archive', note: 'coursework and first steps' },
  'open-source': { label: 'open-source', note: 'upstream contributions' },
  record: { label: 'record', note: 'other catalogue entries' },
};

function classificationLabel(project: Project) {
  return CLASSIFICATION_META[classifyProject(project)].label;
}

export function ProjectsIndexPane() {
  const { open } = useTabs();
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [filter, setFilter] = useState<string | null>(null);

  const tags = useMemo(() => Array.from(new Set(publishedProjects.map((p) => p.category))), []);
  const shown = filter ? publishedProjects.filter((p) => p.category === filter) : publishedProjects;
  const featured = shown.filter((p) => classifyProject(p) === 'featured');
  const openSource = shown.filter((p) => classifyProject(p) === 'open-source');
  const learning = shown.filter((p) => classifyProject(p) === 'learning-archive');
  const developmentHell = shown.filter((p) => classifyProject(p) === 'development-hell');
  const records = shown.filter((p) => classifyProject(p) === 'record');
  const activeCount = publishedProjects.filter(isProjectActive).length;
  const archivedCount = publishedProjects.filter((p) => p.status === 'archived').length;
  const withheldCount = projects.length - publishedProjects.length;

  return (
    <EditorContainer>
      <Item>
        <KeywordLabel># projects/</KeywordLabel>
      </Item>
      <Item className="mt-3 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Projects</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {publishedProjects.length} portfolio records · {activeCount} active · {archivedCount}{' '}
            archived · {projects.length - publishedProjects.length} withheld
          </p>
        </div>
        <div className="flex items-center gap-1 rounded-md border border-border p-0.5">
          <button
            onClick={() => setView('grid')}
            className={cn(
              'grid h-7 w-7 place-items-center rounded',
              view === 'grid' ? 'bg-selection text-primary' : 'text-muted-foreground hover:bg-hover'
            )}
            aria-label="Grid view"
          >
            <LayoutGrid className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={() => setView('list')}
            className={cn(
              'grid h-7 w-7 place-items-center rounded',
              view === 'list' ? 'bg-selection text-primary' : 'text-muted-foreground hover:bg-hover'
            )}
            aria-label="List view"
          >
            <List className="h-3.5 w-3.5" />
          </button>
        </div>
      </Item>

      <Item className="mt-2">
        <CommentCaption>
          portfolio records, not a GitHub repository count · {withheldCount} client records withheld
          pending written permission · inventory reconciliation ongoing
        </CommentCaption>
      </Item>

      <Item className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <SummaryCard
          label="published"
          value={String(publishedProjects.length)}
          note="public portfolio records"
        />
        <SummaryCard
          label="featured"
          value={String(publishedProjects.filter((p) => classifyProject(p) === 'featured').length)}
          note="portfolio picks"
        />
        <SummaryCard
          label="open-source"
          value={String(
            publishedProjects.filter((p) => classifyProject(p) === 'open-source').length
          )}
          note="upstream contributions"
        />
        <SummaryCard
          label="learning"
          value={String(
            publishedProjects.filter((p) => classifyProject(p) === 'learning-archive').length
          )}
          note="coursework and first steps"
        />
      </Item>

      <Item className="mt-3 flex items-center gap-2 text-[12px] text-muted-foreground">
        <span className="font-mono">{projects.length}</span>
        <span>total catalogue entries</span>
        <span className="mx-1">·</span>
        <span className="font-mono">{projects.length - publishedProjects.length}</span>
        <span>withheld (pending client consent)</span>
        <span className="mx-1">·</span>
        <span>inventory reconciliation ongoing</span>
      </Item>

      <Item className="mt-4 flex flex-wrap gap-1.5">
        <FilterChip label="all" active={filter === null} onClick={() => setFilter(null)} />
        {tags.map((t) => (
          <FilterChip
            key={t}
            label={CATEGORY_LABEL[t] ?? t}
            active={filter === t}
            onClick={() => setFilter(t)}
          />
        ))}
      </Item>

      {featured.length > 0 && (
        <Item className="mt-6">
          <SectionHeader Icon={Pin} label="featured" />
          <div
            className={cn(
              'mt-3',
              view === 'grid' ? 'grid gap-4 sm:grid-cols-2' : 'flex flex-col gap-2'
            )}
          >
            {featured.map((p) =>
              view === 'grid' ? (
                <ProjectCard key={p.slug} project={p} onOpen={open} />
              ) : (
                <ProjectRow key={p.slug} project={p} onOpen={open} />
              )
            )}
          </div>
        </Item>
      )}

      {[
        {
          key: 'open-source',
          label: 'open-source contributions',
          items: openSource,
          Icon: GitFork,
        },
        { key: 'learning-archive', label: 'learning archive', items: learning, Icon: Archive },
        {
          key: 'development-hell',
          label: 'development hell',
          items: developmentHell,
          Icon: Sparkles,
        },
        { key: 'record', label: 'other records', items: records, Icon: List },
      ].map(({ key, label, items, Icon }) =>
        items.length > 0 ? (
          <Item key={key} className="mt-10">
            <SectionHeader Icon={Icon} label={label} />
            <div className="mt-3 flex flex-col gap-1.5">
              {items.map((p) => (
                <ProjectRow key={p.slug} project={p} onOpen={open} />
              ))}
            </div>
          </Item>
        ) : null
      )}
    </EditorContainer>
  );
}

function SummaryCard({ label, value, note }: { label: string; value: string; note: string }) {
  return (
    <div className="rounded-xl border border-border bg-card p-4 shadow-panel">
      <p className="font-mono text-[11px] uppercase tracking-wider text-syntax-keyword">{label}</p>
      <p className="mt-2 text-2xl font-semibold tracking-tight">{value}</p>
      <p className="mt-1 text-[12px] leading-relaxed text-muted-foreground">{note}</p>
    </div>
  );
}

function SectionHeader({ Icon, label }: { Icon: typeof Pin; label: string }) {
  return (
    <div className="flex items-center gap-2">
      <Icon className="h-3.5 w-3.5 text-muted-foreground" />
      <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
        {label}
      </span>
      <span className="h-px flex-1 bg-border" />
    </div>
  );
}

function FilterChip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'rounded-full border px-3 py-1 font-mono text-[11px] transition-colors',
        active
          ? 'border-primary bg-primary/10 text-primary'
          : 'border-border text-muted-foreground hover:border-primary/40 hover:text-foreground'
      )}
    >
      {label}
    </button>
  );
}

function ProjectCard({ project, onOpen }: { project: Project; onOpen: (t: OpenTab) => void }) {
  const status = lifecycleMeta(project.status);

  return (
    <motion.button
      whileHover={{ y: -4, scale: 1.015 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      onClick={() =>
        onOpen({
          id: `projects/${project.slug}`,
          label: project.file,
          path: `projects/${project.file}`,
          kind: 'file',
        })
      }
      className="group flex flex-col rounded-2xl border border-border bg-card p-4 text-left transition-all hover:border-primary/40 hover:shadow-float"
    >
      <div className="flex items-start gap-3">
        <div
          className="h-12 w-12 shrink-0 rounded-xl shadow-inner"
          style={{
            background: categoryGradients[project.category] ?? categoryGradients.web,
          }}
        />
        <div className="min-w-0 flex-1">
          <div className="flex items-start gap-2">
            <span className="min-w-0 flex-1 truncate font-mono text-[12px] text-syntax-fn group-hover:text-primary">
              {project.file}
            </span>
            <span className="font-mono text-[10px] text-muted-foreground">{project.year}</span>
          </div>
          <h3 className="mt-1 text-lg font-semibold leading-tight">{project.title}</h3>
          <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted-foreground line-clamp-2">
            {project.tagline}
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5">
        <span
          className={cn('rounded-full border px-2 py-0.5 font-mono text-[10px]', status.className)}
        >
          {status.label}
        </span>
        <span className="rounded-full border border-border bg-muted/40 px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
          {classificationLabel(project)}
        </span>
        {project.forkOf && (
          <span className="inline-flex items-center gap-1 rounded-full border border-border bg-muted/40 px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
            <GitFork className="h-2.5 w-2.5" />
            fork
          </span>
        )}
      </div>

      <p className="mt-3 text-[12.5px] leading-relaxed text-muted-foreground line-clamp-2">
        {project.proof[0] ?? project.statusNote}
      </p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.tech.slice(0, 4).map((t) => (
          <span
            key={t}
            className="rounded bg-muted px-1.5 py-0.5 font-mono text-[10.5px] text-syntax-var"
          >
            {t}
          </span>
        ))}
      </div>
    </motion.button>
  );
}

function ProjectRow({
  project,
  onOpen,
  muted,
}: {
  project: Project;
  onOpen: (t: OpenTab) => void;
  muted?: boolean;
}) {
  const status = lifecycleMeta(project.status);

  return (
    <button
      onClick={() =>
        onOpen({
          id: `projects/${project.slug}`,
          label: project.file,
          path: `projects/${project.file}`,
          kind: 'file',
        })
      }
      className={cn(
        'group flex items-center gap-3 rounded-md border border-transparent px-3 py-2 text-left transition-colors hover:border-primary/30 hover:bg-hover',
        muted && 'opacity-80'
      )}
    >
      <span className="font-mono text-[12.5px] text-syntax-fn group-hover:text-primary min-w-0 truncate">
        {project.file}
      </span>
      <span className="min-w-0 flex-1 truncate text-[13px] text-muted-foreground">
        {project.tagline}
      </span>
      <div className="ml-auto flex shrink-0 items-center gap-1.5">
        <span
          className={cn(
            'hidden sm:inline rounded-full border px-2 py-0.5 font-mono text-[10px]',
            status.className
          )}
        >
          {status.label}
        </span>
        <span className="hidden sm:inline rounded bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
          {classificationLabel(project)}
        </span>
        {project.forkOf && (
          <span className="hidden items-center gap-1 rounded bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground sm:inline-flex">
            <GitFork className="h-2.5 w-2.5" />
            fork
          </span>
        )}
        {project.tech.slice(0, 2).map((t) => (
          <span
            key={t}
            className="hidden md:inline rounded bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground"
          >
            {t}
          </span>
        ))}
        <span className="font-mono text-[10.5px] text-muted-foreground">{project.year}</span>
      </div>
    </button>
  );
}

function statusText(status: ProjectLifecycle) {
  return lifecycleMeta(status).label;
}

function HeroBanner({ project }: { project: Project }) {
  const bannerBg = project.bannerImage
    ? `url(${project.bannerImage})`
    : (categoryGradients[project.category] ?? categoryGradients.web);
  const status = lifecycleMeta(project.status);

  return (
    <div
      className="relative flex min-h-[360px] w-full flex-col justify-end overflow-hidden"
      style={{
        background: bannerBg,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.12),transparent_30%)]" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-6 pt-20 sm:px-10 sm:pt-24">
        <div className="max-w-3xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-white/70">
            # projects/
            {classifyProject(project) === 'featured' ? '' : `${classifyProject(project)}/`}
            {project.file}
          </p>

          <h1 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            {project.title}
          </h1>

          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-white/80 sm:text-xl">
            {project.tagline}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[12px] font-medium text-white backdrop-blur-sm">
              <Tag className="h-3 w-3" />
              {CATEGORY_LABEL[project.category] ?? project.category}
            </span>
            {project.forkOf && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[12px] font-medium text-white backdrop-blur-sm">
                <GitFork className="h-3 w-3" />
                fork
              </span>
            )}
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[12px] font-medium text-white backdrop-blur-sm">
              <Calendar className="h-3 w-3" />
              {project.year}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[12px] font-medium text-white backdrop-blur-sm">
              <CheckCircle2 className="h-3 w-3" />
              {statusText(project.status)}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[12px] font-medium text-white backdrop-blur-sm">
              <Sparkles className="h-3 w-3" />
              {classificationLabel(project)}
            </span>
          </div>

          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-white/72">{project.audience}</p>
        </div>
      </div>
    </div>
  );
}

function CTARow({ project }: { project: Project }) {
  return (
    <div className="-mt-px flex flex-wrap items-center gap-3 border-b border-border bg-background px-6 py-4 sm:px-10">
      {project.liveUrl && (
        <Button asChild size="lg" className="gap-2">
          <a href={project.liveUrl} target="_blank" rel="noreferrer">
            <ExternalLink className="h-4 w-4" />
            Live Demo
          </a>
        </Button>
      )}
      {project.repoUrl && (
        <Button asChild variant="outline" size="lg" className="gap-2">
          <a href={project.repoUrl} target="_blank" rel="noreferrer">
            <Github className="h-4 w-4" />
            View Source
          </a>
        </Button>
      )}
      {project.forkOf && (
        <Button asChild variant="outline" size="lg" className="gap-2">
          <a href={project.forkOf.url} target="_blank" rel="noreferrer">
            <GitFork className="h-4 w-4" />
            Upstream
          </a>
        </Button>
      )}
      <span className="font-mono text-[11px] text-muted-foreground">{project.statusNote}</span>
    </div>
  );
}

function ScreenshotCarousel({ project }: { project: Project }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const shots = project.screenshots && project.screenshots.length > 0 ? project.screenshots : null;

  const placeholders = [
    { title: 'hero banner', note: 'first impression and positioning', accent: 1 },
    { title: 'core flow', note: 'the main user journey', accent: 2 },
    { title: 'proof / results', note: 'what makes it worth showing', accent: 3 },
  ];

  return (
    <div className="border-b border-border">
      <div className="mx-auto w-full max-w-6xl px-6 py-6 sm:px-10">
        <CommentCaption>
          {shots ? 'screenshots / previews' : 'banner / workflow / proof'}
        </CommentCaption>

        {shots ? (
          <div
            ref={scrollRef}
            className="ide-scrollbar -mx-6 mt-3 flex gap-4 overflow-x-auto px-6 pb-2 sm:-mx-10 sm:px-10"
          >
            {shots.map((src, i) => (
              <div
                key={i}
                className="shrink-0 overflow-hidden rounded-xl border border-border shadow-panel"
              >
                <img
                  src={src}
                  alt={`${project.title} screenshot ${i + 1}`}
                  className="h-[200px] w-[356px] object-cover md:h-[240px] md:w-[427px]"
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-3 grid gap-4 lg:grid-cols-3">
            {placeholders.map((shot, i) => (
              <div
                key={shot.title}
                className="overflow-hidden rounded-xl border border-border bg-card shadow-panel"
              >
                <div
                  className="relative flex h-[220px] items-end overflow-hidden p-4 text-white"
                  style={{
                    background:
                      i === 0
                        ? (categoryGradients[project.category] ?? categoryGradients.web)
                        : 'linear-gradient(135deg, oklch(0.2 0.03 260) 0%, oklch(0.15 0.02 260) 100%)',
                  }}
                >
                  <div className="absolute inset-0 bg-black/15" />
                  <div className="relative z-10 max-w-[220px]">
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/70">
                      screenshot {i + 1}
                    </p>
                    <h3 className="mt-2 text-lg font-semibold">{shot.title}</h3>
                    <p className="mt-1 text-sm text-white/78">{shot.note}</p>
                  </div>
                  <div className="absolute right-4 top-4 rounded-full bg-white/15 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-white/80 backdrop-blur-sm">
                    preview
                  </div>
                </div>
                <div className="flex items-center justify-between gap-3 border-t border-border px-4 py-3">
                  <span className="font-mono text-[11px] text-muted-foreground">{shot.title}</span>
                  <span className="font-mono text-[10px] text-muted-foreground">
                    placeholder {shot.accent}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function SectionBlock({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="space-y-3">
      <CommentCaption>{eyebrow}</CommentCaption>
      <h3 className="text-xl font-semibold">{title}</h3>
      <div className="space-y-3 text-[15px] leading-relaxed text-foreground/85">{children}</div>
    </section>
  );
}

function AboutSection({ project }: { project: Project }) {
  return (
    <div className="min-w-0 space-y-8">
      <div>
        <div className="mb-1">
          <KeywordLabel># about</KeywordLabel>
        </div>

        <h2 className="text-2xl font-semibold tracking-tight">About this project</h2>
        <p className="mt-3 text-[15px] leading-relaxed text-foreground/85">{project.description}</p>
      </div>

      <SectionBlock eyebrow="what this project solves" title="Problem">
        <p>{project.problem}</p>
      </SectionBlock>

      <SectionBlock eyebrow="how it is built" title="Approach">
        <p>{project.approach}</p>
      </SectionBlock>

      {project.highlights.length > 0 && (
        <SectionBlock eyebrow="what actually matters here" title="Highlights">
          <ul className="space-y-2">
            {project.highlights.map((h, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </SectionBlock>
      )}

      <SectionBlock eyebrow="where it is right now" title="Current status">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={cn(
              'rounded-full border px-2.5 py-0.5 font-mono text-[10px]',
              lifecycleMeta(project.status).className
            )}
          >
            {project.status}
          </span>
          <span className="rounded-full border border-border bg-muted/40 px-2.5 py-0.5 font-mono text-[10px] text-muted-foreground">
            {classificationLabel(project)}
          </span>
        </div>
        <p>{project.statusNote}</p>
        <p className="text-sm text-muted-foreground">{project.audience}</p>
      </SectionBlock>

      {project.roadmap.length > 0 && (
        <SectionBlock eyebrow="what I would improve next" title="Roadmap">
          <ul className="space-y-2">
            {project.roadmap.map((item, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/70" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </SectionBlock>
      )}

      <SectionBlock eyebrow="how it could make money" title="Monetization">
        <p>{project.monetization}</p>
      </SectionBlock>
    </div>
  );
}

function TechStackCard({ tech }: { tech: string[] }) {
  return (
    <div className="rounded-xl border border-border bg-card shadow-panel">
      <div className="border-b border-border px-4 py-3">
        <span className="font-mono text-[11px] uppercase tracking-wider text-syntax-keyword">
          tech stack
        </span>
      </div>
      <div className="flex flex-wrap gap-1.5 p-4">
        {tech.map((t) => (
          <span
            key={t}
            className="rounded-md border border-border bg-muted/50 px-2.5 py-1 font-mono text-[12px] text-syntax-var"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

function DetailsCard({ project }: { project: Project }) {
  const rows: { label: string; value: string }[] = [
    { label: 'Category', value: CATEGORY_LABEL[project.category] ?? project.category },
    { label: 'Collection', value: classificationLabel(project) },
    { label: 'Ownership', value: projectOwnership(project) },
    { label: 'Lifecycle', value: statusText(project.status) },
    { label: 'Year', value: String(project.year) },
    { label: 'Audience', value: project.audience },
  ];

  return (
    <div className="rounded-xl border border-border bg-card shadow-panel">
      <div className="border-b border-border px-4 py-3">
        <span className="font-mono text-[11px] uppercase tracking-wider text-syntax-keyword">
          details
        </span>
      </div>
      <div className="divide-y divide-border">
        {rows.map((row) => (
          <div key={row.label} className="flex items-start justify-between gap-4 px-4 py-2.5">
            <span className="font-mono text-[11px] text-muted-foreground">{row.label}</span>
            <span className="text-right font-mono text-[12px] leading-relaxed text-syntax-string">
              {row.value}
            </span>
          </div>
        ))}
        {project.forkOf && (
          <div className="flex items-start justify-between gap-4 px-4 py-2.5">
            <span className="font-mono text-[11px] text-muted-foreground">Upstream</span>
            <a
              href={project.forkOf.url}
              target="_blank"
              rel="noreferrer"
              className="text-right font-mono text-[12px] leading-relaxed text-primary hover:underline"
            >
              {project.forkOf.name}
            </a>
          </div>
        )}
      </div>
      {project.contribution && (
        <div className="border-t border-border px-4 py-3">
          <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
            contribution
          </p>
          <p className="mt-1.5 text-[13px] leading-relaxed text-foreground/85">
            {project.contribution}
          </p>
        </div>
      )}
      {project.pullRequests && project.pullRequests.length > 0 && (
        <div className="border-t border-border px-4 py-3">
          <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
            upstream pull requests
          </p>
          <ul className="mt-2 space-y-2">
            {project.pullRequests.map((pr) => (
              <li key={pr.number} className="text-[12.5px] leading-relaxed">
                <a
                  href={pr.url}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-primary hover:underline"
                >
                  #{pr.number}
                </a>{' '}
                <span className="text-foreground/85">{pr.title}</span>{' '}
                <span
                  className={cn(
                    'rounded-full border px-1.5 py-0.5 font-mono text-[10px]',
                    pr.status === 'merged'
                      ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                      : 'border-muted-foreground/30 bg-muted/60 text-muted-foreground'
                  )}
                >
                  {pr.status}
                </span>
                <p className="mt-0.5 text-muted-foreground">{pr.work}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
      {project.inventoryNote && (
        <div className="border-t border-border px-4 py-3">
          <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
            inventory note
          </p>
          <p className="mt-1.5 text-[13px] leading-relaxed text-foreground/85">
            {project.inventoryNote}
          </p>
        </div>
      )}
    </div>
  );
}

function ProofCard({ project }: { project: Project }) {
  return (
    <div className="rounded-xl border border-border bg-card shadow-panel">
      <div className="border-b border-border px-4 py-3">
        <span className="font-mono text-[11px] uppercase tracking-wider text-syntax-keyword">
          proof
        </span>
      </div>
      <div className="space-y-2 px-4 py-4">
        {project.proof.map((item) => (
          <div key={item} className="flex items-start gap-2 text-[13px] leading-relaxed">
            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
            <span>{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function MoreProjectsCard({
  current,
  onOpen,
}: {
  current: Project;
  onOpen: (tab: OpenTab) => void;
}) {
  const others = publishedProjects
    .filter((p) => p.slug !== current.slug)
    .sort((a, b) => {
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      return b.year - a.year;
    })
    .slice(0, 4);

  return (
    <div className="rounded-xl border border-border bg-card shadow-panel">
      <div className="border-b border-border px-4 py-3">
        <span className="font-mono text-[11px] uppercase tracking-wider text-syntax-keyword">
          similar projects
        </span>
      </div>
      <div className="divide-y divide-border">
        {others.map((p) => (
          <button
            key={p.slug}
            onClick={() =>
              onOpen({
                id: `projects/${p.slug}`,
                label: p.file,
                path: `projects/${p.file}`,
                kind: 'file',
              })
            }
            className="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-hover"
          >
            <div
              className="h-10 w-10 shrink-0 rounded-md"
              style={{
                background: categoryGradients[p.category] ?? categoryGradients.web,
                backgroundSize: 'cover',
              }}
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[13px] font-medium">{p.title}</p>
              <p className="truncate font-mono text-[11px] text-muted-foreground">{p.file}</p>
            </div>
            <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
          </button>
        ))}
      </div>
    </div>
  );
}

function RightRail({ project, onOpen }: { project: Project; onOpen: (tab: OpenTab) => void }) {
  return (
    <aside className="flex flex-col gap-4">
      <TechStackCard tech={project.tech} />
      <DetailsCard project={project} />
      <ProofCard project={project} />
      <MoreProjectsCard current={project} onOpen={onOpen} />
    </aside>
  );
}

export function ProjectPane({ slug }: { slug: string }) {
  const project = publishedProjects.find((p) => p.slug === slug);
  const { open } = useTabs();
  if (!project) return <NotFoundPane path={`projects/${slug}`} />;

  return (
    <div className="min-h-full">
      <HeroBanner project={project} />
      <CTARow project={project} />
      <ScreenshotCarousel project={project} />

      <div className="mx-auto w-full max-w-6xl px-6 pb-16 pt-8 sm:px-10">
        <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
          <AboutSection project={project} />
          <RightRail project={project} onOpen={open} />
        </div>
      </div>
    </div>
  );
}

export function NotFoundPane({ path }: { path: string }) {
  return (
    <EditorContainer>
      <Item>
        <KeywordLabel># 404</KeywordLabel>
      </Item>
      <Item className="mt-3">
        <h1 className="text-3xl font-semibold">Cannot resolve file</h1>
      </Item>
      <Item className="mt-2">
        <p className="font-mono text-sm text-muted-foreground">
          <span className="text-syntax-string">"{path}"</span> was not found in this workspace.
        </p>
      </Item>
    </EditorContainer>
  );
}
