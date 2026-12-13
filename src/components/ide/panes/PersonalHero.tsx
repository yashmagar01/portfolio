import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { Check, Copy, Mail } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useTabs } from '@/lib/ide/tabs-context';

interface HeroProjectPreview {
  slug: string;
  title: string;
  subtitle: string;
  image: string;
  featured?: boolean;
}

const HERO_PREVIEWS: HeroProjectPreview[] = [
  {
    slug: 'telegram-drive',
    title: 'Telegram Drive',
    subtitle: 'Desktop cloud storage',
    image: '/images/projects/telegram-drive.png',
  },
  {
    slug: 'irys-stateful-swarms',
    title: 'IRYS Stateful Swarms',
    subtitle: 'Multi-agent document analysis',
    image: '/images/projects/irys-stateful-swarms.png',
    featured: true,
  },
  {
    slug: 'portfolio',
    title: 'magar.xyz',
    subtitle: 'VS Code-inspired portfolio',
    image: '/images/projects/portfolio.png',
  },
];

const EMAIL = 'yashajaymagar10@gmail.com';

export function PersonalHero() {
  const [copied, setCopied] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const { open } = useTabs();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: ignore if clipboard is unavailable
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
      <div className="relative h-[340px] w-full overflow-hidden sm:h-[400px] md:h-[460px]">
        {/* Ambient lighting layer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 20% 35%, rgba(45, 212, 191, 0.14), transparent 48%), radial-gradient(circle at 75% 32%, rgba(245, 158, 11, 0.16), transparent 45%)',
          }}
        />

        {/* Portrait artwork layer — crisp face, centered framing */}
        <img
          src="/images/yash-anime-portrait.webp"
          alt="Illustrated anime-style portrait of Yash Magar in a warmly lit home office"
          className="h-full w-full object-cover object-[center_12%]"
        />

        {/* Subtle top darkening */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#0b0d12]/60 to-transparent"
        />

        {/* Stronger bottom gradient blending into the lower content area */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#0b0d12] via-[#0b0d12]/80 to-transparent sm:h-52"
        />
      </div>

      {/* Centered Introduction & Contact */}
      <motion.div
        {...motionProps}
        className="relative z-10 -mt-6 px-4 pb-8 text-center sm:-mt-8 sm:px-8 sm:pb-10"
      >
        <h1 className="mx-auto max-w-2xl text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl">
          Hello, I&apos;m Yash Magar.
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-base">
          Building software, exploring AI, and documenting what I learn.
        </p>

        {/* Email / Copy Interaction */}
        <div className="mt-6 flex justify-center">
          <div className="inline-flex max-w-full flex-wrap items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-3 py-1.5 backdrop-blur-sm">
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex items-center gap-2 truncate text-xs font-medium text-zinc-200 transition-colors hover:text-white sm:text-sm"
            >
              <Mail className="h-3.5 w-3.5 shrink-0 text-zinc-400" aria-hidden="true" />
              <span className="truncate">{EMAIL}</span>
            </a>
            <span className="h-3.5 w-px bg-white/15" aria-hidden="true" />
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label={copied ? 'Email copied to clipboard' : 'Copy email address'}
              className="inline-flex items-center gap-1 rounded px-2 py-0.5 text-xs font-medium text-zinc-300 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/40"
            >
              {copied ? (
                <>
                  <Check className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                  <span className="text-emerald-300">Copied</span>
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
          {copied ? 'Email address copied to clipboard.' : ''}
        </span>

        {/* Featured Project Previews */}
        <div className="mx-auto mt-8 grid max-w-5xl grid-cols-1 gap-4 sm:mt-10 md:grid-cols-[0.85fr_1.35fr_0.85fr] md:items-end md:gap-5">
          {HERO_PREVIEWS.map((item) => (
            <Link
              key={item.slug}
              to="/projects/$slug"
              params={{ slug: item.slug }}
              aria-label={`${item.title} — ${item.subtitle}`}
              onClick={() =>
                open({
                  id: `projects/${item.slug}`,
                  label: `${item.slug}.tsx`,
                  path: `projects/${item.slug}`,
                  kind: 'file',
                })
              }
              className={`group block overflow-hidden rounded-[8px] border border-white/12 bg-zinc-950 transition-colors hover:border-white/25 ${
                item.featured ? 'md:-translate-y-1' : ''
              }`}
            >
              <div
                className={`overflow-hidden ${
                  item.featured ? 'aspect-[16/10]' : 'aspect-[16/10] md:aspect-[4/3]'
                }`}
              >
                <img
                  src={item.image}
                  alt={`${item.title} preview`}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>
            </Link>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
