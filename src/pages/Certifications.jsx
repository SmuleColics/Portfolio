import { Award, BadgeCheck, ExternalLink } from 'lucide-react';
import { awards, certifications } from '../data.js';
import { btnOutlineSm, PageHeader, useDocumentTitle } from '../components/ui.jsx';

export default function Certifications() {
  useDocumentTitle('Certifications & Awards');
  return (
    <div className="flex flex-col gap-8">
      <PageHeader title="Certifications & Awards" />
      <section aria-labelledby="certs-heading" className="flex flex-col gap-4">
        <h2 id="certs-heading" className="text-lg font-semibold text-foreground">Certifications</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {certifications.map((c) => (
            <article key={c.title} className="flex flex-col rounded-xl border border-border bg-card p-5 shadow-sm">
              <span className="inline-flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <BadgeCheck className="size-5" />
              </span>
              <h3 className="mt-3 font-medium text-foreground">{c.title}</h3>
              <p className="mt-0.5 text-sm text-muted-foreground">{c.issuer}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {c.date}
                {c.detail && ` · ${c.detail}`}
              </p>
              <div className="mt-auto pt-4">
                <a className={btnOutlineSm} href={c.url} target="_blank" rel="noopener noreferrer">
                  View Certificate
                  <ExternalLink className="size-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section aria-labelledby="awards-heading" className="flex flex-col gap-4">
        <h2 id="awards-heading" className="text-lg font-semibold text-foreground">Awards</h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {awards.map((a) => (
            <li key={a.title} className="flex items-start gap-3 rounded-xl border border-border bg-card p-4 shadow-sm">
              <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Award className="size-4.5" />
              </span>
              <div>
                <h3 className="text-sm font-medium text-foreground">{a.title}</h3>
                <p className="text-xs text-muted-foreground">{a.place}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
