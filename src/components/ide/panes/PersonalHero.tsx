import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { AlertCircle, ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { publishedProjects } from '@/data/publication';
import { profile } from '@/data/portfolio';
import { useTabs } from '@/lib/ide/tabs-context';

const SELECTED_SLUGS = ['college-sahayak', 'the-future-you', 'portfolio'] as const;

export function PersonalHero() {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  const shouldReduceMotion = useReducedMotion();
  const { open } = useTabs();

  const selectedProjects = SELECTED_SLUGS.map((slug) =>
    publishedProjects.find((p) => p.slug === slug)
  ).filter((p): p is NonNullable<typeof p> => Boolean(p && p.screenshots?.[0]));

  const handleCopyEmail = async () => {
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error('Clipboard unavailable');
      }
      await navigator.clipboard.writeText(profile.email);
      setCopyStatus('copied');
      window.setTimeout(() => setCopyStatus('idle'), 2000);
    } catch {
      setCopyStatus('error');
      window.setTimeout(() => setCopyStatus('idle'), 3000);
    }
  };

  const motionProps = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 10 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
      };

  return (
    <section
      aria-label="Personal introduction"
      className="relative overflow-hidden rounded-[10px] border border-white/15 bg-[#0b0d12] text-white"
    >
      {/* Background & Artwork Stage */}
      <div className="relative h-[270px] w-full overflow-hidden sm:h-[330px] lg:h-[385px]">
        {/* Ambient lighting layer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 20% 35%, rgba(45, 212, 191, 0.14), transparent 48%), radial-gradient(circle at 75% 32%, rgba(245, 158, 11, 0.16), transparent 45%)',
          }}
        />

        {/* Portrait artwork layer — above-the-fold, eager, explicit dimensions */}
        <img
          src="/images/yash-anime-portrait.webp"
          alt="Illustrated anime-style portrait of Yash Magar in a warmly lit home office"
          width={1024}
          height={682}
          decoding="async"
          fetchPriority="high"
          className="h-full w-full object-cover object-[center_14%]"
        />

        {/* Subtle top darkening */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#0b0d12]/60 to-transparent"
        />

        {/* Stronger bottom gradient blending into the lower content area */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0b0d12] via-[#0b0d12]/75 to-transparent sm:h-36"
        />
      </div>

      {/* Centered Introduction & Contact */}
      <motion.div
        {...motionProps}
        className="relative z-10 -mt-5 px-4 pb-8 text-center sm:-mt-6 sm:px-8 sm:pb-10"
      >
        <h1 className="mx-auto max-w-2xl text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
          Hello, I&apos;m Yash Magar.
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-base">
          Building software, exploring AI, and documenting what I learn.
        </p>

        {/* Email / Copy Interaction */}
        <div className="mt-5 flex justify-center">
          <div className="inline-flex max-w-full flex-wrap items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-3 py-1.5 backdrop-blur-sm">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 truncate text-xs font-medium text-zinc-200 transition-colors hover:text-white sm:text-sm"
            >
              <Mail className="h-3.5 w-3.5 shrink-0 text-zinc-400" aria-hidden="true" />
              <span className="truncate">{profile.email}</span>
            </a>
            <span className="h-3.5 w-px bg-white/15" aria-hidden="true" />
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label={
                copyStatus === 'copied'
                  ? 'Email copied to clipboard'
                  : copyStatus === 'error'
                    ? 'Could not copy email'
                    : 'Copy email address'
              }
              className="inline-flex items-center gap-1 rounded px-2 py-0.5 text-xs font-medium text-zinc-300 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/40"
            >
              {copyStatus === 'copied' ? (
                <>
                  <Check className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                  <span className="text-emerald-300">Copied</span>
                </>
              ) : copyStatus === 'error' ? (
                <>
                  <AlertCircle className="h-3 w-3 text-amber-400" aria-hidden="true" />
                  <span className="text-amber-300">Copy failed</span>
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" aria-hidden="true" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </div>
        <span className="sr-only" aria-live="polite">
          {copyStatus === 'copied'
            ? 'Email address copied to clipboard.'
            : copyStatus === 'error'
              ? 'Unable to copy email address. Use the mail link instead.'
              : ''}
        </span>

        {/* Selected Work Header */}
        <div className="mx-auto mt-9 flex max-w-5xl items-center justify-between gap-4 text-left sm:mt-11">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-400">
            Selected Work
          </span>
          <Link
            to="/projects"
            onClick={() =>
              open({
                id: 'projects/README.md',
                label: 'projects/README.md',
                path: 'projects/README.md',
                kind: 'file',
              })
            }
            className="inline-flex items-center gap-1 text-xs font-medium text-zinc-300 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/40"
          >
            View all projects
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* Featured Project Previews: horizontal scroll-snap on mobile, 3-column on desktop */}
        <div
          role="region"
          aria-label="Selected projects"
          className="ide-scrollbar mx-auto mt-3 flex max-w-5xl snap-x snap-mandatory gap-3.5 overflow-x-auto pb-2 md:grid md:grid-cols-[0.88fr_1.24fr_0.88fr] md:items-end md:gap-5 md:overflow-visible md:pb-0"
        >
          {selectedProjects.map((project, idx) => {
            const isCenter = idx === 1;
            const screenshot = project.screenshots![0];
            return (
              <Link
                key={project.slug}
                to="/projects/$slug"
                params={{ slug: project.slug }}
                onClick={() =>
                  open({
                    id: `projects/${project.slug}`,
                    label: project.file,
                    path: `projects/${project.file}`,
                    kind: 'file',
                  })
                }
                className={`group block w-[86%] shrink-0 snap-center overflow-hidden rounded-[8px] border border-white/12 bg-white/[0.03] text-left transition-colors hover:border-white/25 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/40 md:w-auto ${
                  isCenter ? 'md:-translate-y-1' : ''
                }`}
              >
                <div
                  className={`overflow-hidden bg-zinc-950 ${
                    isCenter ? 'aspect-[16/10]' : 'aspect-[16/10] md:aspect-[4/3]'
                  }`}
                >
                  <img
                    src={screenshot}
                    alt={`${project.title} preview`}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="border-t border-white/10 px-3.5 py-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-xs font-medium text-zinc-100 group-hover:text-white">
                      {project.title}
                    </span>
                    <span className="shrink-0 rounded border border-white/10 bg-white/[0.04] px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-300">
                      {project.status}
                    </span>
                  </div>
                  <p className="mt-1 line-clamp-1 text-[11.5px] text-zinc-400">{project.tagline}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
