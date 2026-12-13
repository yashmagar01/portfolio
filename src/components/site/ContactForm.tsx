import { useState } from 'react';
import { z } from 'zod';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Send } from 'lucide-react';

const schema = z.object({
  name: z.string().trim().min(1, 'name required').max(80),
  email: z.string().trim().email('valid email required').max(200),
  message: z.string().trim().min(4, 'at least a few words').max(1500),
});

const FORMSPREE_URL = 'https://formspree.io/f/xkodjwrb';

/** JSON-styled message form shared by the IDE contact pane and /contact. */
export function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse({ name, email, message });
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        fieldErrors[issue.path[0] as string] = issue.message;
      }
      setErrors(fieldErrors);
      return;
    }
    setErrors({});
    setSending(true);

    try {
      const res = await fetch(FORMSPREE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name, email, message }),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.error || `Formspree returned ${res.status}`);
      }

      toast.success("Message delivered — I'll get back within a day or two.");
      setName('');
      setEmail('');
      setMessage('');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to send message');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="overflow-hidden rounded-lg border border-border bg-card">
      <div className="border-b border-border bg-muted/40 px-4 py-2 font-mono text-[11px] text-muted-foreground">
        contact.json — editing
      </div>
      <form onSubmit={submit} className="p-4 font-mono text-[13px] sm:p-5">
        <div className="grid grid-cols-[auto_1fr] gap-x-2 gap-y-1 leading-relaxed">
          <span className="select-none text-line-number">1</span>
          <span>{'{'}</span>

          <span className="select-none text-line-number">2</span>
          <JsonField
            label="name"
            value={name}
            onChange={setName}
            placeholder="your name"
            error={errors.name}
          />

          <span className="select-none text-line-number">3</span>
          <JsonField
            label="email"
            value={email}
            onChange={setEmail}
            placeholder="you@example.com"
            type="email"
            error={errors.email}
          />

          <span className="select-none text-line-number">4</span>
          <JsonTextarea
            label="message"
            value={message}
            onChange={setMessage}
            placeholder="what are you working on?"
            error={errors.message}
          />

          <span className="select-none text-line-number">5</span>
          <span>{'}'}</span>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <p className="text-[11px] text-syntax-comment">// usually reply within 24–48h · IST</p>
          <Button type="submit" disabled={sending}>
            <Send className="h-3.5 w-3.5" />
            {sending ? 'sending…' : 'send message'}
          </Button>
        </div>
      </form>
    </div>
  );
}

function JsonField({
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
  error,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  error?: string;
}) {
  return (
    <div className="flex flex-wrap items-baseline gap-x-1.5 pl-4">
      <span className="text-syntax-var">"{label}"</span>
      <span className="text-muted-foreground">:</span>
      <span className="text-syntax-string">"</span>
      <Input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="h-6 w-auto min-w-[200px] flex-1 rounded-none border-0 border-b border-dashed border-border bg-transparent px-0 font-mono text-[13px] text-syntax-string shadow-none placeholder:text-syntax-string/40 focus-visible:border-primary focus-visible:ring-0"
      />
      <span className="text-syntax-string">",</span>
      {error && <span className="ml-1 text-[11px] text-destructive">// {error}</span>}
    </div>
  );
}

function JsonTextarea({
  label,
  value,
  onChange,
  placeholder,
  error,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  error?: string;
}) {
  return (
    <div className="flex flex-col gap-1 pl-4">
      <div className="flex items-baseline gap-1.5">
        <span className="text-syntax-var">"{label}"</span>
        <span className="text-muted-foreground">:</span>
        <span className="text-syntax-string">"</span>
        {error && <span className="ml-1 text-[11px] text-destructive">// {error}</span>}
      </div>
      <Textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={4}
        className="rounded-md border border-dashed border-border bg-background font-mono text-[13px] text-syntax-string placeholder:text-syntax-string/40 focus-visible:border-primary focus-visible:ring-1 focus-visible:ring-primary/30"
      />
      <span className="text-syntax-string">"</span>
    </div>
  );
}
