import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { AlertCircle, ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { publishedProjects } from '@/data/publication';
import { profile } from '@/data/portfolio';
import { useTabs } from '@/lib/ide/tabs-context';

const CATEGORY_GRADIENTS: Record<string, string> = {
  web: 'linear-gradient(135deg, oklch(0.45 0.14 240) 0%, oklch(0.32 0.16 260) 60%, oklch(0.24 0.12 280) 100%)',
  mobile:
    'linear-gradient(135deg, oklch(0.48 0.13 165) 0%, oklch(0.38 0.15 185) 60%, oklch(0.28 0.12 200) 100%)',
  tool: 'linear-gradient(135deg, oklch(0.52 0.15 75) 0%, oklch(0.42 0.18 55) 60%, oklch(0.32 0.15 35) 100%)',
  ai: 'linear-gradient(135deg, oklch(0.45 0.17 305) 0%, oklch(0.35 0.2 290) 60%, oklch(0.26 0.16 270) 100%)',
  learning:
    'linear-gradient(135deg, oklch(0.42 0.05 250) 0%, oklch(0.32 0.06 230) 60%, oklch(0.24 0.05 210) 100%)',
};

export function PersonalHero() {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  const shouldReduceMotion = useReducedMotion();
  const { open } = useTabs();

  const selectedProjects = publishedProjects
    .filter((p) => p.featured)
    .sort(
      (a, b) =>
        (a.featuredOrder ?? Number.MAX_SAFE_INTEGER) - (b.featuredOrder ?? Number.MAX_SAFE_INTEGER)
    )
    .slice(0, 3);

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
      <div className="relative h-[250px] w-full overflow-hidden sm:h-[300px] lg:h-[340px]">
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
          height={576}
          decoding="async"
          fetchPriority="high"
          className="h-full w-full object-cover object-[center_18%]"
        />

        {/* Subtle top darkening */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#0b0d12]/60 to-transparent"
        />

        {/* Stronger bottom gradient blending into the lower content area */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0b0d12] via-[#0b0d12]/70 to-transparent sm:h-24"
        />
      </div>

      {/* Centered Introduction & Contact */}
      <motion.div
        {...motionProps}
        className="relative z-10 mt-1 px-4 pb-6 text-center sm:mt-2 sm:px-6 sm:pb-7"
      >
        <h1 className="mx-auto max-w-2xl text-2xl font-semibold tracking-tight text-white sm:text-3xl lg:text-4xl">
          Hello, I&apos;m Yash Magar.
        </h1>
        <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-zinc-300">
          Building software, exploring AI, and documenting what I learn.
        </p>

        {/* Email / Copy Interaction */}
        <div className="mt-3.5 flex justify-center">
          <div className="inline-flex max-w-full flex-wrap items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-3 py-1 backdrop-blur-sm">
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
        <div className="mx-auto mt-5 flex max-w-5xl items-center justify-between gap-4 text-left sm:mt-6">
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

        {/* Featured Project Previews: horizontal scroll-snap on mobile/tablet, 3-column on desktop */}
        <div
          role="region"
          aria-label="Selected projects"
          className="ide-scrollbar mx-auto mt-2.5 flex max-w-5xl snap-x snap-mandatory gap-3.5 overflow-x-auto pb-2 lg:grid lg:grid-cols-3 lg:items-stretch lg:gap-4 lg:overflow-visible lg:pb-0"
        >
          {selectedProjects.map((project) => {
            const previewImage = project.screenshots?.[0] ?? project.bannerImage;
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
                className="group flex w-[86%] shrink-0 snap-center flex-col overflow-hidden rounded-[8px] border border-white/12 bg-white/[0.03] text-left transition-colors hover:border-white/25 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/40 lg:w-auto"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-zinc-950">
                  {previewImage ? (
                    <img
                      src={previewImage}
                      alt={`${project.title} preview`}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  ) : (
                    <div
                      className="flex h-full w-full flex-col justify-between p-3.5"
                      style={{
                        background: CATEGORY_GRADIENTS[project.category] ?? CATEGORY_GRADIENTS.web,
                      }}
                    >
                      <span className="self-start rounded border border-white/20 bg-black/25 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-white/90">
                        {project.category}
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-white">{project.title}</p>
                        <div className="mt-1.5 flex flex-wrap gap-1">
                          {project.tech.slice(0, 3).map((t) => (
                            <span
                              key={t}
                              className="rounded bg-black/25 px-1.5 py-0.5 font-mono text-[10px] text-white/80"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
                <div className="flex flex-1 flex-col justify-between border-t border-white/10 px-3 py-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-xs font-medium text-zinc-100 group-hover:text-white">
                      {project.title}
                    </span>
                    <div className="flex shrink-0 items-center gap-1.5">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                        {project.category}
                      </span>
                      <span className="rounded border border-white/10 bg-white/[0.04] px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-300">
                        {project.status}
                      </span>
                    </div>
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
