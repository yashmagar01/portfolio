import { Link } from '@tanstack/react-router';
import {
  ArrowUpRight,
  BookOpen,
  Briefcase,
  ExternalLink,
  FileText,
  FolderGit2,
  GitFork,
  GitMerge,
  GitPullRequestClosed,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  PenLine,
  Sparkles,
  User,
  Video,
} from 'lucide-react';
import { posts } from '@/data/blog';
import { education, profile, skills, type Skill } from '@/data/portfolio';
import { classifyProject } from '@/data/projects';
import { publishedProjects } from '@/data/publication';
import { vlogs } from '@/data/vlogs';
import { useTabs } from '@/lib/ide/tabs-context';

const SKILL_GROUPS: { category: Skill['category']; label: string }[] = [
  { category: 'Language', label: 'Languages' },
  { category: 'Framework', label: 'Frameworks' },
  { category: 'Tool', label: 'Tools' },
  { category: 'Design', label: 'Design' },
];

function formatPostDate(dateStr: string) {
  return new Date(`${dateStr}T00:00:00`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

function SectionEyebrow({ children }: { children: string }) {
  return (
    <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-muted-foreground">
      {children}
    </p>
  );
}

export function EditorialFrontPage() {
  const { open } = useTabs();

  const openTab = (id: string, label: string, path: string) => {
    open({ id, label, path, kind: 'file' });
  };

  // Phase 3: Curated featured builds from publishedProjects (respecting featured + featuredOrder)
  const featuredProjects = publishedProjects
    .filter((p) => p.featured)
    .sort(
      (a, b) =>
        (a.featuredOrder ?? Number.MAX_SAFE_INTEGER) - (b.featuredOrder ?? Number.MAX_SAFE_INTEGER)
    );

  const focusProject =
    featuredProjects.find((p) => Boolean(p.screenshots?.[0] ?? p.bannerImage)) ??
    featuredProjects[0];
  const remainingWorkbench = featuredProjects.filter((p) => p.slug !== focusProject?.slug);

  // Phase 4: Blog posts sorted by date descending (July 2025)
  const sortedPosts = [...posts].sort((a, b) => b.date.localeCompare(a.date));

  // Phase 5: Open-source records from publishedProjects
  const openSourceRecords = publishedProjects.filter((p) => classifyProject(p) === 'open-source');

  // Phase 7: Learning archive records from publishedProjects
  const learningRecords = publishedProjects.filter(
    (p) => classifyProject(p) === 'learning-archive'
  );

  // Phase 8: Directory entries
  const directoryLinks = [
    {
      to: '/about' as const,
      id: 'about/README.md',
      file: 'about/README.md',
      label: 'About',
      note: 'Background, diploma education, and tools.',
      Icon: User,
    },
    {
      to: '/projects' as const,
      id: 'projects/README.md',
      file: 'projects/README.md',
      label: 'Projects',
      note: `${publishedProjects.length} published products, experiments, and archives.`,
      Icon: FolderGit2,
    },
    {
      to: '/freelancing' as const,
      id: 'freelancing/README.md',
      file: 'freelancing/README.md',
      label: 'Freelancing',
      note: 'Client records currently withheld pending written permission.',
      Icon: Briefcase,
    },
    {
      to: '/blog' as const,
      id: 'blog/README.md',
      file: 'blog/README.md',
      label: 'Writing',
      note: `${posts.length} essays from July 2025 on AI and building software.`,
      Icon: PenLine,
    },
    {
      to: '/vlogs' as const,
      id: 'vlogs/README.md',
      file: 'vlogs/README.md',
      label: 'Vlogs',
      note: vlogs.length > 0 ? `${vlogs.length} videos` : 'No published video logs yet.',
      Icon: Video,
    },
    {
      to: '/contact' as const,
      id: 'contact.json',
      file: 'contact.json',
      label: 'Contact',
      note: 'Direct message form, email, and social links.',
      Icon: FileText,
    },
  ];

  const primaryEducation = education[0];
  const secondaryEducation = education[1];

  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-8 sm:px-8 sm:py-10">
      {/* Phase 1: Newspaper Masthead */}
      <header className="border-t-2 border-foreground/80 pt-1">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1.5 border-t border-b border-border py-2.5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted-foreground">
          <span>MAGAR.XYZ · DEVELOPER DISPATCH</span>
          <span>
            {profile.location} · {primaryEducation?.program ?? 'Computer Engineering'}
          </span>
          <span>{profile.branch}</span>
        </div>
      </header>

      {/* Phase 2: Cover Story — The person behind the code */}
      <section
        aria-labelledby="cover-story-heading"
        className="border-b border-border py-8 sm:py-10"
      >
        <SectionEyebrow>Cover Story · The Person Behind the Code</SectionEyebrow>
        <h2
          id="cover-story-heading"
          className="mt-2.5 max-w-4xl text-2xl font-semibold tracking-tight text-foreground sm:text-4xl sm:leading-[1.15]"
        >
          Building things. Breaking things. Learning how the world works.
        </h2>
        <p className="mt-3 font-mono text-[11px] text-muted-foreground">
          By {profile.name} · {profile.role} · {profile.location}
        </p>

        <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] lg:gap-10">
          <div className="space-y-4 text-[15px] leading-[1.75] text-foreground/90">
            <p>
              My introduction to programming started at an Infosys-organised event during secondary
              school at {secondaryEducation?.school ?? 'New English School Maan'} (
              {secondaryEducation?.period ?? '2023-2024'}). Since then, I have been pursuing a{' '}
              {primaryEducation?.program ?? 'Diploma in Computer Engineering'} at{' '}
              {primaryEducation?.school ?? 'Government Polytechnic Awasari'} (
              {primaryEducation?.period ?? '2023 — Present'}), focusing on data structures,
              algorithms, AI systems, and open-source software.
            </p>
            <p>
              Outside the classroom, I build independently from Pune across the full stack — React
              and TypeScript on the frontend, Node.js, Python, and Supabase on the backend, and
              Flutter when a problem fits best on a phone. Rather than treating ideas as abstract
              exercises, I prefer testing how systems behave by shipping software for people around
              me: classmates hunting for notices, students revising history, or individuals wanting
              private AI feedback without cloud lock-in.
            </p>
            <p>
              Most of what I know comes from taking tools apart, watching experiments fail, and
              writing down what actually held up. Every essay, repository, and prototype is a public
              notebook of figuring out how software works in practice.
            </p>
            <div className="pt-1">
              <Link
                to="/about"
                onClick={() => openTab('about/README.md', 'about/README.md', 'about/README.md')}
                className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-primary hover:underline"
              >
                Read the full profile in about/README.md
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <aside className="flex flex-col justify-between gap-6 border-t border-border pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <blockquote className="border-l-2 border-primary pl-4 text-base italic leading-relaxed text-foreground/85">
              “Interfaces that feel obvious, code that stays kind to future me, and shipping small
              things quickly instead of talking about big things for years.”
            </blockquote>

            <dl className="divide-y divide-border rounded-lg border border-border bg-card text-xs">
              <div className="flex items-center justify-between gap-4 px-3.5 py-2.5">
                <dt className="font-mono uppercase tracking-wider text-muted-foreground">
                  Based in
                </dt>
                <dd className="font-medium text-foreground">{profile.location}</dd>
              </div>
              <div className="flex items-center justify-between gap-4 px-3.5 py-2.5">
                <dt className="font-mono uppercase tracking-wider text-muted-foreground">
                  Program
                </dt>
                <dd className="text-right font-medium text-foreground">
                  {primaryEducation?.program}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 px-3.5 py-2.5">
                <dt className="font-mono uppercase tracking-wider text-muted-foreground">Focus</dt>
                <dd className="text-right font-medium text-foreground">
                  DSA, AI systems &amp; open source
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 px-3.5 py-2.5">
                <dt className="font-mono uppercase tracking-wider text-muted-foreground">
                  Public index
                </dt>
                <dd className="font-mono font-medium text-foreground">
                  {publishedProjects.length} projects · {posts.length} essays
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>

      {/* Phase 3: The Workbench — Selected projects */}
      <section aria-labelledby="workbench-heading" className="border-b border-border py-8 sm:py-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <SectionEyebrow>The Workbench · Featured Builds</SectionEyebrow>
            <h2
              id="workbench-heading"
              className="mt-2 text-2xl font-semibold tracking-tight text-foreground"
            >
              Problems worth building around
            </h2>
          </div>
          <Link
            to="/projects"
            onClick={() =>
              openTab('projects/README.md', 'projects/README.md', 'projects/README.md')
            }
            className="inline-flex items-center gap-1 font-mono text-xs text-primary hover:underline"
          >
            Browse all {publishedProjects.length} published records
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* Project in Focus */}
        {focusProject && (
          <article className="mt-6 grid gap-6 rounded-xl border border-border bg-card p-5 sm:p-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1.25fr)] lg:items-center">
            {(focusProject.screenshots?.[0] ?? focusProject.bannerImage) && (
              <Link
                to="/projects/$slug"
                params={{ slug: focusProject.slug }}
                onClick={() =>
                  openTab(
                    `projects/${focusProject.slug}`,
                    focusProject.file,
                    `projects/${focusProject.file}`
                  )
                }
                className="block overflow-hidden rounded-lg border border-border bg-muted/30"
              >
                <img
                  src={focusProject.screenshots?.[0] ?? focusProject.bannerImage}
                  alt={`${focusProject.title} architecture and preview`}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/10] w-full object-cover object-top transition-transform duration-300 hover:scale-[1.015]"
                />
              </Link>
            )}

            <div className="min-w-0 space-y-3">
              <div className="flex flex-wrap items-center gap-2 font-mono text-[10.5px] uppercase tracking-wider">
                <span className="text-primary">Project in focus</span>
                <span className="text-muted-foreground">·</span>
                <span className="text-muted-foreground">{focusProject.category}</span>
                <span className="rounded border border-border bg-muted/50 px-1.5 py-0.5 text-foreground">
                  {focusProject.status}
                </span>
                <span className="text-muted-foreground">{focusProject.year}</span>
              </div>
              <h3 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                {focusProject.title}
              </h3>
              <p className="text-sm leading-relaxed text-foreground/90">{focusProject.tagline}</p>
              <div className="space-y-1.5 border-l-2 border-border pl-3.5 text-[13.5px] leading-relaxed text-muted-foreground">
                <p>
                  <strong className="font-medium text-foreground">The problem:</strong>{' '}
                  {focusProject.problem}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                {focusProject.tech.slice(0, 5).map((item) => (
                  <span
                    key={item}
                    className="rounded bg-muted px-2 py-0.5 font-mono text-[11px] text-syntax-var"
                  >
                    {item}
                  </span>
                ))}
              </div>
              <div className="pt-1">
                <Link
                  to="/projects/$slug"
                  params={{ slug: focusProject.slug }}
                  onClick={() =>
                    openTab(
                      `projects/${focusProject.slug}`,
                      focusProject.file,
                      `projects/${focusProject.file}`
                    )
                  }
                  className="inline-flex items-center gap-1 font-mono text-xs font-medium text-primary hover:underline"
                >
                  Open {focusProject.file}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>
        )}

        {/* Remaining Featured Workbench Dispatches */}
        {remainingWorkbench.length > 0 && (
          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {remainingWorkbench.map((project) => (
              <article
                key={project.slug}
                className="flex flex-col justify-between rounded-lg border border-border bg-card p-4 transition-colors hover:border-primary/40"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[10.5px] uppercase tracking-wider text-muted-foreground">
                    <span>
                      {project.category} · {project.year}
                    </span>
                    <span className="rounded border border-border bg-muted/50 px-1.5 py-0.5 text-foreground">
                      {project.status}
                    </span>
                  </div>
                  <h3 className="mt-2 text-base font-semibold tracking-tight text-foreground">
                    <Link
                      to="/projects/$slug"
                      params={{ slug: project.slug }}
                      onClick={() =>
                        openTab(
                          `projects/${project.slug}`,
                          project.file,
                          `projects/${project.file}`
                        )
                      }
                      className="hover:text-primary"
                    >
                      {project.title}
                    </Link>
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-foreground/85">
                    {project.tagline}
                  </p>
                  <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-muted-foreground">
                    <span className="font-medium text-foreground/80">Problem:</span>{' '}
                    {project.problem}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 border-t border-border pt-3">
                  <span className="truncate font-mono text-[11px] text-muted-foreground">
                    {project.tech.slice(0, 3).join(' · ')}
                  </span>
                  <Link
                    to="/projects/$slug"
                    params={{ slug: project.slug }}
                    onClick={() =>
                      openTab(`projects/${project.slug}`, project.file, `projects/${project.file}`)
                    }
                    className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] font-medium text-primary hover:underline"
                  >
                    Read case
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Phase 4 & 5: Two-Column Editorial Spread — The Notebook + Open-Source Desk */}
      <div className="grid gap-8 border-b border-border py-8 sm:py-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-10">
        {/* Phase 4: From the Notebook */}
        <section aria-labelledby="notebook-heading">
          <div className="flex items-end justify-between gap-3">
            <div>
              <SectionEyebrow>From the Notebook · Essays</SectionEyebrow>
              <h2
                id="notebook-heading"
                className="mt-2 text-2xl font-semibold tracking-tight text-foreground"
              >
                Selected Reading
              </h2>
            </div>
            <Link
              to="/blog"
              onClick={() => openTab('blog/README.md', 'blog/README.md', 'blog/README.md')}
              className="inline-flex items-center gap-1 font-mono text-xs text-primary hover:underline"
            >
              All essays
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-5 divide-y divide-border border-t border-border">
            {sortedPosts.map((post) => (
              <article key={post.slug} className="py-5 first:pt-4 last:pb-0">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  <span className="text-primary">{post.category}</span>
                  <span>·</span>
                  <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                  <span>·</span>
                  <span>{post.readingMinutes} min read</span>
                </div>
                <h3 className="mt-1.5 text-lg font-semibold leading-snug tracking-tight text-foreground">
                  <Link
                    to="/blog/$slug"
                    params={{ slug: post.slug }}
                    onClick={() => openTab(`blog/${post.slug}`, post.file, `blog/${post.file}`)}
                    className="hover:text-primary"
                  >
                    {post.title}
                  </Link>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
                <div className="mt-3">
                  <Link
                    to="/blog/$slug"
                    params={{ slug: post.slug }}
                    onClick={() => openTab(`blog/${post.slug}`, post.file, `blog/${post.file}`)}
                    className="inline-flex items-center gap-1 font-mono text-xs font-medium text-primary hover:underline"
                  >
                    Read {post.file}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Phase 5: Open-Source Desk */}
        <section
          aria-labelledby="opensource-heading"
          className="border-t border-border pt-8 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0"
        >
          <SectionEyebrow>Open-Source Desk · Public Record</SectionEyebrow>
          <h2
            id="opensource-heading"
            className="mt-2 text-2xl font-semibold tracking-tight text-foreground"
          >
            Upstream &amp; fork ledger
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
            Distinguishing merged upstream pull requests, closed unmerged proposals, and changes
            kept in personal forks.
          </p>

          <div className="mt-5 space-y-4">
            {openSourceRecords.map((repo) => {
              const prs = repo.pullRequests ?? [];
              const mergedCount = prs.filter((pr) => pr.status === 'merged').length;
              const closedCount = prs.filter((pr) => pr.status === 'closed').length;

              return (
                <article
                  key={repo.slug}
                  className="rounded-lg border border-border bg-card p-4 text-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-semibold text-foreground">
                      <Link
                        to="/projects/$slug"
                        params={{ slug: repo.slug }}
                        onClick={() =>
                          openTab(`projects/${repo.slug}`, repo.file, `projects/${repo.file}`)
                        }
                        className="hover:text-primary"
                      >
                        {repo.title}
                      </Link>
                    </h3>
                    {mergedCount > 0 ? (
                      <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] text-emerald-700 dark:text-emerald-300">
                        <GitMerge className="h-3 w-3" aria-hidden="true" />
                        {mergedCount} merged upstream
                      </span>
                    ) : closedCount > 0 ? (
                      <span className="inline-flex items-center gap-1 rounded-full border border-muted-foreground/30 bg-muted px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
                        <GitPullRequestClosed className="h-3 w-3" aria-hidden="true" />
                        {closedCount} closed unmerged
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full border border-border bg-muted/50 px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
                        <GitFork className="h-3 w-3" aria-hidden="true" />
                        personal fork only
                      </span>
                    )}
                  </div>

                  {repo.forkOf && (
                    <p className="mt-1 font-mono text-[11px] text-muted-foreground">
                      Fork of {repo.forkOf.name}
                    </p>
                  )}

                  {repo.contribution && (
                    <p className="mt-2 text-xs leading-relaxed text-foreground/85">
                      {repo.contribution}
                    </p>
                  )}

                  {prs.length > 0 && (
                    <ul className="mt-2.5 flex flex-wrap gap-1.5">
                      {prs.map((pr) => (
                        <li key={pr.number}>
                          <a
                            href={pr.url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 rounded border border-border bg-muted/40 px-2 py-0.5 font-mono text-[10.5px] text-foreground hover:border-primary/40 hover:text-primary"
                          >
                            #{pr.number} ({pr.status})
                            <ExternalLink className="h-2.5 w-2.5" aria-hidden="true" />
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      </div>

      {/* Phase 6 & 7: Two-Column Spread — The Toolbox + Student's Corner */}
      <div className="grid gap-8 border-b border-border py-8 sm:py-10 lg:grid-cols-2 lg:gap-10">
        {/* Phase 6: The Toolbox */}
        <section aria-labelledby="toolbox-heading">
          <SectionEyebrow>The Toolbox · Technology Index</SectionEyebrow>
          <h2
            id="toolbox-heading"
            className="mt-2 text-2xl font-semibold tracking-tight text-foreground"
          >
            Stacks &amp; tools I build with
          </h2>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {SKILL_GROUPS.map(({ category, label }) => {
              const items = skills.filter((s) => s.category === category);
              return (
                <div key={category} className="rounded-lg border border-border bg-card p-4">
                  <h3 className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-primary">
                    {label}
                  </h3>
                  <ul className="mt-2.5 flex flex-wrap gap-1.5">
                    {items.map((skill) => (
                      <li
                        key={skill.name}
                        className="rounded border border-border bg-muted/40 px-2 py-0.5 font-mono text-xs text-foreground"
                      >
                        {skill.name}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>

        {/* Phase 7: Student's Corner */}
        <section
          aria-labelledby="student-heading"
          className="border-t border-border pt-8 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0"
        >
          <div className="flex items-end justify-between gap-3">
            <div>
              <SectionEyebrow>Student&apos;s Corner · Education &amp; Study</SectionEyebrow>
              <h2
                id="student-heading"
                className="mt-2 text-2xl font-semibold tracking-tight text-foreground"
              >
                Diploma &amp; learning log
              </h2>
            </div>
            <Link
              to="/about"
              onClick={() => openTab('about/README.md', 'about/README.md', 'about/README.md')}
              className="inline-flex items-center gap-1 font-mono text-xs text-primary hover:underline"
            >
              About &amp; education
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-5 space-y-3">
            {education.map((edu) => (
              <div key={edu.school} className="rounded-lg border border-border bg-card p-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-semibold text-foreground">{edu.school}</h3>
                  <span className="inline-flex items-center gap-1 font-mono text-[10.5px] text-muted-foreground">
                    <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                    {edu.period}
                  </span>
                </div>
                <p className="mt-0.5 text-xs font-medium text-primary">{edu.program}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{edu.detail}</p>
              </div>
            ))}
          </div>

          {learningRecords.length > 0 && (
            <div className="mt-4 rounded-lg border border-border bg-muted/30 p-4">
              <div className="flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-wider text-muted-foreground">
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Documented coursework &amp; study archives ({learningRecords.length})</span>
              </div>
              <ul className="mt-2.5 flex flex-wrap gap-1.5">
                {learningRecords.map((item) => (
                  <li key={item.slug}>
                    <Link
                      to="/projects/$slug"
                      params={{ slug: item.slug }}
                      onClick={() =>
                        openTab(`projects/${item.slug}`, item.file, `projects/${item.file}`)
                      }
                      className="inline-block rounded border border-border bg-card px-2 py-0.5 font-mono text-[11px] text-foreground transition-colors hover:border-primary/40 hover:text-primary"
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      </div>

      {/* Phase 8: In this issue — Navigation Directory */}
      <section aria-labelledby="directory-heading" className="border-b border-border py-8 sm:py-10">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <SectionEyebrow>In This Issue · Workspace Directory</SectionEyebrow>
            <h2
              id="directory-heading"
              className="mt-2 text-2xl font-semibold tracking-tight text-foreground"
            >
              Navigate the workspace
            </h2>
          </div>
          <span className="font-mono text-[11px] text-muted-foreground">
            {directoryLinks.length} sections · all synced with editor tabs
          </span>
        </div>

        <nav aria-label="Portfolio pages" className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {directoryLinks.map(({ to, id, file, label, note, Icon }) => (
            <Link
              key={to}
              to={to}
              onClick={() => openTab(id, file, file)}
              className="group flex items-start gap-3 rounded-lg border border-border bg-card p-4 transition-colors hover:border-primary/40 hover:bg-hover"
            >
              <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-md bg-primary/10 text-primary">
                <Icon className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-foreground">{label}</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                    aria-hidden="true"
                  />
                </span>
                <span className="mt-0.5 block font-mono text-[10.5px] text-syntax-fn">{file}</span>
                <span className="mt-1 block text-xs leading-snug text-muted-foreground">
                  {note}
                </span>
              </span>
            </Link>
          ))}
        </nav>

        <div className="mt-5 flex items-start gap-3 rounded-lg border border-border bg-muted/35 p-4">
          <div className="grid h-8 w-8 shrink-0 place-items-center rounded-md bg-primary/10 text-primary">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
          </div>
          <div>
            <p className="font-mono text-xs text-syntax-comment">
              // press{' '}
              <kbd className="rounded border border-border bg-background px-1.5 py-0.5">⌘K</kbd> (or
              Ctrl+K) to open the command palette
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Jump straight to any project, essay, or workspace pane from the keyboard.
            </p>
          </div>
        </div>
      </section>

      {/* Phase 9: Closing Correspondence */}
      <footer aria-labelledby="correspondence-heading" className="pt-8 sm:pt-10">
        <SectionEyebrow>Correspondence · Closing Note</SectionEyebrow>
        <div className="mt-2 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2
              id="correspondence-heading"
              className="text-2xl font-semibold tracking-tight text-foreground"
            >
              Always happy to talk software, AI, or interesting problems.
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              If you want to collaborate on a build, compare notes on an essay, or discuss an idea,
              send a note by email or use the workspace contact form.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-1.5 rounded-md border border-border bg-card px-3 py-2 font-mono text-xs font-medium text-foreground transition-colors hover:border-primary/40 hover:text-primary"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              Email
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-border bg-card px-3 py-2 font-mono text-xs font-medium text-foreground transition-colors hover:border-primary/40 hover:text-primary"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-border bg-card px-3 py-2 font-mono text-xs font-medium text-foreground transition-colors hover:border-primary/40 hover:text-primary"
            >
              <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
              LinkedIn
            </a>
            <Link
              to="/contact"
              onClick={() => openTab('contact.json', 'contact.json', 'contact.json')}
              className="inline-flex items-center gap-1.5 rounded-md bg-primary px-3.5 py-2 font-mono text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Open contact.json
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
