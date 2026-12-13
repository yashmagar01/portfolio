import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { profile } from '@/data/portfolio';
import { CommentCaption, EditorContainer, Item, KeywordLabel } from './editor-shell';
import { PersonalHero } from './PersonalHero';
import { Button } from '@/components/ui/button';
import {
  ArrowUpRight,
  Briefcase,
  FileText,
  FolderGit2,
  Github,
  PenLine,
  Sparkles,
  User,
  Video,
} from 'lucide-react';
import { motion } from 'motion/react';

function TypedHeadline({ text }: { text: string }) {
  const [done, setDone] = useState(false);
  const words = text.split(' ');
  return (
    <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.05]">
      <motion.span
        initial="hidden"
        animate="show"
        onAnimationComplete={() => setDone(true)}
        className="inline-block align-bottom"
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.03, delayChildren: 0.04 } },
        }}
      >
        {words.map((word, wi) => (
          <span key={wi}>
            <span className="inline-block whitespace-nowrap">
              {word.split('').map((char, i) => (
                <motion.span
                  key={i}
                  className="inline-block"
                  variants={{
                    hidden: { opacity: 0, x: -3 },
                    show: {
                      opacity: 1,
                      x: 0,
                      transition: { type: 'spring', stiffness: 500, damping: 35, mass: 0.6 },
                    },
                  }}
                >
                  {char}
                </motion.span>
              ))}
            </span>
            {wi < words.length - 1 ? ' ' : null}
          </span>
        ))}
      </motion.span>
      <span
        className={`ml-0.5 hidden h-[0.9em] w-[3px] translate-y-1 bg-primary align-baseline sm:inline-block ${done ? 'caret-blink' : ''}`}
        aria-hidden
      />
    </h1>
  );
}

const siteLinks = [
  {
    to: '/about',
    label: 'Meet Yash',
    description: 'The story, education and the tools I reach for.',
    Icon: User,
  },
  {
    to: '/projects',
    label: 'Explore my work',
    description: 'Products, experiments and learning archives.',
    Icon: FolderGit2,
  },
  {
    to: '/freelancing',
    label: 'Client work',
    description: 'Case studies with problems, work and outcomes.',
    Icon: Briefcase,
  },
  {
    to: '/blog',
    label: 'Read my thoughts',
    description: 'Essays and technical notes on building software.',
    Icon: PenLine,
  },
  {
    to: '/vlogs',
    label: 'Watch videos',
    description: 'Short videos about the process, not just the result.',
    Icon: Video,
  },
  {
    to: '/contact',
    label: 'Contact me',
    description: 'A message form and direct links — pick either.',
    Icon: FileText,
  },
] as const;

export function ReadmePane() {
  return (
    <>
      <div className="w-full">
        <PersonalHero />
      </div>

      <EditorContainer>
        <div
          className={`grid gap-8 ${
            profile.portrait ? 'sm:grid-cols-[minmax(0,1fr)_150px] sm:items-start' : ''
          }`}
        >
          <div>
            <Item>
              <TypedHeadline text={`Hi, I'm ${profile.name}.`} />
            </Item>
            <Item className="mt-4">
              <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
                {profile.role}. Based in {profile.location} —{' '}
                <span className="text-foreground">{profile.tagline}</span>.
              </p>
            </Item>
          </div>

          {profile.portrait && (
            <Item className="sm:pt-1">
              <img
                src={profile.portrait}
                alt={`Portrait of ${profile.name}`}
                className="aspect-[4/5] w-full max-w-[150px] rounded-lg border border-border object-cover"
              />
            </Item>
          )}
        </div>

        <Item className="mt-8">
          <CommentCaption>the short version</CommentCaption>
        </Item>
        <Item>
          <div className="prose-editor mt-2">
            {profile.bio.split('\n\n').map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </Item>

        <Item className="mt-12">
          <div className="flex items-baseline gap-3">
            <h2 className="text-xl font-semibold tracking-tight">Start here</h2>
            <span className="h-px flex-1 bg-border" />
            <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              6 pages
            </span>
          </div>
        </Item>
        <Item className="mt-4">
          <nav aria-label="Portfolio pages" className="grid gap-2 sm:grid-cols-2">
            {siteLinks.map(({ to, label, description, Icon }) => (
              <Link
                key={to}
                to={to}
                className="group flex items-start gap-3 rounded-lg border border-border bg-card p-3.5 transition-colors hover:border-primary/40 hover:bg-hover"
              >
                <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-md bg-primary/10 text-primary">
                  <Icon className="h-4 w-4" strokeWidth={1.6} />
                </span>
                <span className="min-w-0">
                  <span className="flex items-center gap-1 text-sm font-medium">
                    {label}
                    <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                  </span>
                  <span className="mt-0.5 block text-[12px] leading-snug text-muted-foreground">
                    {description}
                  </span>
                </span>
              </Link>
            ))}
          </nav>
        </Item>

        <Item className="mt-10 flex flex-wrap gap-3">
          <Button variant="ghost" asChild>
            <a href={profile.github} target="_blank" rel="noreferrer">
              <Github className="h-4 w-4" />
              @yashmagar01 on GitHub
            </a>
          </Button>
        </Item>

        <Item className="mt-14 rounded-xl border border-border bg-muted/40 p-5">
          <div className="flex items-start gap-3">
            <div className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-primary/10 text-primary">
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <p className="font-mono text-[12px] text-syntax-comment">
                // press{' '}
                <kbd className="rounded border border-border bg-background px-1.5 py-0.5">⌘K</kbd>{' '}
                (or Ctrl+K) to open the command palette
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Everything on this site — projects, posts, sections — is one keystroke away. Try{' '}
                <span className="font-mono text-syntax-string">"anicafe"</span> or{' '}
                <span className="font-mono text-syntax-string">"blog"</span>.
              </p>
            </div>
          </div>
        </Item>
      </EditorContainer>
    </>
  );
}
