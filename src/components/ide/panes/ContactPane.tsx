import { profile } from '@/data/portfolio';
import { CommentCaption, EditorContainer, Item, KeywordLabel } from './editor-shell';
import { ContactForm } from '@/components/site/ContactForm';
import { Mail, Github, Linkedin, Twitter } from 'lucide-react';

export function ContactPane() {
  return (
    <EditorContainer>
      <Item>
        <KeywordLabel># contact.json</KeywordLabel>
      </Item>
      <Item className="mt-3">
        <h1 className="text-3xl font-semibold tracking-tight">Get in touch</h1>
      </Item>
      <Item className="mt-2">
        <CommentCaption>
          fill in the object below — it lands in my inbox. or use one of the links.
        </CommentCaption>
      </Item>

      <Item className="mt-6">
        <ContactForm />
      </Item>

      <Item className="mt-8 grid gap-3 sm:grid-cols-2">
        <ContactLink
          Icon={Mail}
          label="email"
          value={profile.email}
          href={`mailto:${profile.email}`}
        />
        <ContactLink Icon={Github} label="github" value="@yashmagar01" href={profile.github} />
        <ContactLink
          Icon={Linkedin}
          label="linkedin"
          value="in/yash-magar"
          href={profile.linkedin}
        />
        <ContactLink
          Icon={Twitter}
          label="twitter"
          value="@yashmag50534849"
          href={profile.twitter}
        />
      </Item>
    </EditorContainer>
  );
}

function ContactLink({
  Icon,
  label,
  value,
  href,
}: {
  Icon: typeof Mail;
  label: string;
  value: string;
  href: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group flex items-center gap-3 rounded-lg border border-border bg-card p-4 transition-all hover:border-primary/40 hover:shadow-panel"
    >
      <div className="grid h-10 w-10 place-items-center rounded-md bg-muted text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
        <Icon className="h-4 w-4" strokeWidth={1.6} />
      </div>
      <div className="min-w-0">
        <div className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
          {label}
        </div>
        <div className="truncate font-mono text-[13px] text-foreground group-hover:text-primary">
          {value}
        </div>
      </div>
    </a>
  );
}
