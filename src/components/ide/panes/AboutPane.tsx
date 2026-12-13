import { Link } from '@tanstack/react-router';
import { ArrowRight, GraduationCap, MapPin } from 'lucide-react';
import { education, profile, skills } from '@/data/portfolio';
import { CommentCaption, EditorContainer, Item, KeywordLabel } from './editor-shell';

const principles = [
  'Interfaces should feel obvious before they feel impressive.',
  'Code should stay kind to the person who reads it next.',
  'Ship small things quickly instead of describing big things for years.',
  'Learn in public — notes, repos and writing are part of the work.',
];

export function AboutPane() {
  const categories = Array.from(new Set(skills.map((s) => s.category)));

  return (
    <EditorContainer>
      <Item>
        <KeywordLabel># about/README.md</KeywordLabel>
      </Item>
      <Item className="mt-3">
        <h1 className="text-3xl font-semibold tracking-tight">
          I'm Yash. I build software, then write about what it taught me.
        </h1>
      </Item>
      <Item className="mt-2">
        <CommentCaption>{profile.role}</CommentCaption>
      </Item>
      <Item className="mt-3 flex flex-wrap items-center gap-4 font-mono text-[11px] text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <MapPin className="h-3.5 w-3.5" /> {profile.location}
        </span>
        <span>Diploma in Computer Engineering</span>
        <span>{profile.branch}</span>
      </Item>

      <Item className="mt-8">
        <h2 className="text-xl font-semibold tracking-tight">The story so far</h2>
      </Item>
      <Item>
        <div className="prose-editor mt-2">
          {profile.bio.split('\n\n').map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
      </Item>

      <Item className="mt-10">
        <h2 className="text-xl font-semibold tracking-tight">Education</h2>
      </Item>
      <Item className="mt-3 space-y-2">
        {education.map((item) => (
          <div
            key={item.school}
            className="rounded-lg border border-border bg-card p-4 transition-colors hover:border-primary/30"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-semibold">{item.school}</h3>
              <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                <GraduationCap className="h-3.5 w-3.5" />
                {item.period}
              </span>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">{item.program}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.detail}</p>
          </div>
        ))}
      </Item>

      <Item className="mt-10">
        <h2 className="text-xl font-semibold tracking-tight">Tools I reach for</h2>
      </Item>
      <Item className="mt-3 grid gap-6 sm:grid-cols-2">
        {categories.map((category) => (
          <div key={category}>
            <h3 className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-primary">
              {category}
            </h3>
            <ul className="space-y-2">
              {skills
                .filter((s) => s.category === category)
                .map((skill) => (
                  <li key={skill.name} className="flex items-baseline gap-3">
                    <span className="text-sm">{skill.name}</span>
                    <span className="flex-1 border-b border-dotted border-border" />
                    <span
                      className="flex gap-1"
                      role="img"
                      aria-label={`${skill.name}: ${skill.level} out of 5`}
                    >
                      {[1, 2, 3, 4, 5].map((n) => (
                        <span
                          key={n}
                          className={`h-1.5 w-1.5 rounded-full ${
                            n <= skill.level ? 'bg-primary' : 'bg-border'
                          }`}
                        />
                      ))}
                    </span>
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </Item>

      <Item className="mt-10">
        <h2 className="text-xl font-semibold tracking-tight">What I optimise for</h2>
      </Item>
      <Item className="mt-3">
        <ol className="space-y-3">
          {principles.map((principle, i) => (
            <li key={principle} className="flex gap-4 border-b border-border/70 pb-3">
              <span className="font-mono text-[11px] text-primary">0{i + 1}</span>
              <p className="text-[15px] leading-relaxed">{principle}</p>
            </li>
          ))}
        </ol>
      </Item>

      <Item className="mt-8 flex flex-wrap gap-2 font-mono text-[11px]">
        <Link
          to="/about/skills"
          className="inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-1.5 transition-colors hover:border-primary/40 hover:bg-hover"
        >
          skills.json <ArrowRight className="h-3 w-3" />
        </Link>
        <Link
          to="/about/resume"
          className="inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-1.5 transition-colors hover:border-primary/40 hover:bg-hover"
        >
          resume.md <ArrowRight className="h-3 w-3" />
        </Link>
        <Link
          to="/freelancing"
          className="inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-1.5 transition-colors hover:border-primary/40 hover:bg-hover"
        >
          client work <ArrowRight className="h-3 w-3" />
        </Link>
      </Item>
    </EditorContainer>
  );
}
