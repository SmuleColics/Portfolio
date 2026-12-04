import { CalendarDays } from 'lucide-react';
import { experience } from '../data.js';
import { PageHeader, useDocumentTitle } from '../components/ui.jsx';

export default function Experience() {
  useDocumentTitle('Experience & Education');
  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Experience & Education" intro="My work history and studies, from technical high school through hands-on field work today." />
      <ol className="ml-1 flex flex-col gap-8 border-l border-border pl-6">
        {experience.map((e) => (
          <li key={e.title} className="relative">
            <span className="absolute top-2 -left-[31px] size-2.5 rounded-full bg-primary ring-4 ring-primary/15" />
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
              <span
                className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${
                  e.kind === 'Experience' ? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground'
                }`}
              >
                {e.kind}
              </span>
              <h2 className="mt-2 text-base font-medium text-foreground">{e.title}</h2>
              <p className="text-sm text-muted-foreground">{e.place}</p>
              <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                <CalendarDays className="size-3.5" />
                {e.period}
              </p>
              {e.points.length > 0 && (
                <ul className="mt-3 flex flex-col gap-2">
                  {e.points.map((pt) => (
                    <li key={pt} className="flex gap-2 text-sm text-foreground">
                      <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
