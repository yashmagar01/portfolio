import { Link } from '@tanstack/react-router';
import { ArrowRight, ArrowUpRight, ImageIcon, ShieldCheck } from 'lucide-react';
import { publishedCaseStudies } from '@/data/publication';
import { CommentCaption, EditorContainer, Item, KeywordLabel } from './editor-shell';

export function FreelancingPane() {
  return (
    <EditorContainer>
      <Item>
        <KeywordLabel># freelancing/README.md</KeywordLabel>
      </Item>
      <Item className="mt-3">
        <h1 className="text-3xl font-semibold tracking-tight">
          Small teams, real constraints, working software.
        </h1>
      </Item>
      <Item className="mt-2">
        <CommentCaption>
          focused builds for small businesses — a booking flow, a counter app, a storefront.
        </CommentCaption>
      </Item>

      <Item className="mt-6 flex items-start gap-3 rounded-lg border border-amber-500/30 bg-amber-500/5 p-3 text-[13px] leading-relaxed text-muted-foreground">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
        <p>
          Client names, screenshots and confidential details are published only after written
          permission. Pending work is kept private and is not described here. Nothing on this page
          is a testimonial or a projected result.
        </p>
      </Item>

      {publishedCaseStudies.length === 0 ? (
        <Item className="mt-8 rounded-lg border border-border bg-muted/20 p-5">
          <p className="text-sm leading-relaxed text-muted-foreground">
            Client case studies are private while written approval is pending. The internal records
            are preserved and will be published only after each owner confirms.
          </p>
        </Item>
      ) : (
        <div className="mt-8 space-y-10">
          {publishedCaseStudies.map((study, index) => (
            <Item key={study.slug}>
              <article id={study.slug} className="scroll-mt-6">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-2 border-b border-border pb-3">
                  <span className="font-mono text-[11px] text-primary">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h2 className="text-xl font-semibold tracking-tight">{study.client}</h2>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    {study.industry} · {study.year}
                  </span>
                  <span
                    className={`ml-auto rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                      study.status === 'live'
                        ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                        : 'border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300'
                    }`}
                  >
                    {study.status === 'live' ? 'live' : 'in progress'}
                  </span>
                </div>

                <p className="mt-4 text-[15px] leading-relaxed text-foreground/90">
                  {study.summary}
                </p>

                <div className="mt-5 grid gap-5 md:grid-cols-2">
                  <div>
                    <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary">
                      The problem
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {study.problem}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary">
                      The solution
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {study.solution}
                    </p>
                  </div>
                </div>

                <div className="mt-5 grid gap-5 md:grid-cols-[1.2fr_1fr]">
                  <div>
                    <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary">
                      Work performed
                    </h3>
                    <ul className="mt-2 space-y-1.5">
                      {study.work.map((item) => (
                        <li key={item} className="flex gap-2.5 text-sm leading-relaxed">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {study.tech.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-border px-2.5 py-0.5 font-mono text-[10px] text-muted-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary">
                      Verified outcomes
                    </h3>
                    <ul className="mt-2 space-y-1.5">
                      {study.outcomes.map((item) => (
                        <li key={item} className="flex gap-2.5 text-sm leading-relaxed">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-3 flex flex-wrap gap-4 font-mono text-[11px] uppercase tracking-wider">
                      {study.liveUrl && (
                        <a
                          href={study.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-primary hover:underline"
                        >
                          Live site <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                      {study.repoUrl && (
                        <a
                          href={study.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground"
                        >
                          Repository <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                {study.screenshots.length > 0 ? (
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {study.screenshots.map((src) => (
                      <img
                        key={src}
                        src={src}
                        alt={`${study.client} interface`}
                        className="w-full rounded-lg border border-border"
                        loading="lazy"
                      />
                    ))}
                  </div>
                ) : (
                  <div className="mt-5 flex min-h-24 items-center justify-center gap-3 rounded-lg border border-dashed border-border bg-muted/20 p-4 text-center font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    <ImageIcon className="h-4 w-4" />
                    Screenshot pending owner approval
                  </div>
                )}

                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  <span>
                    Client identity: {study.anonymised ? 'anonymised on request' : 'published'}
                  </span>
                  <span>
                    Publishing permission: {study.permission === 'public' ? 'confirmed' : 'pending'}
                  </span>
                </div>
              </article>
            </Item>
          ))}
        </div>
      )}

      <Item className="mt-12 border-t border-border pt-6">
        <p className="text-xl font-semibold tracking-tight">Need something similar?</p>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
          Tell me the problem and the constraint you are working inside. I'll reply with whether I
          can help, a rough scope, and what I would need from you.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            Start a conversation <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 rounded-md border border-border px-4 py-2 text-sm font-medium transition-colors hover:bg-hover"
          >
            See personal projects
          </Link>
        </div>
      </Item>
    </EditorContainer>
  );
}
