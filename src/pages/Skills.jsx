import { Cctv, CodeXml, Database, Server, Wrench } from 'lucide-react';
import { skills } from '../data.js';
import { Chip, PageHeader, useDocumentTitle } from '../components/ui.jsx';

const icons = { code: CodeXml, server: Server, database: Database, wrench: Wrench, cctv: Cctv };

export default function Skills() {
  useDocumentTitle('Skills');
  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Skills" intro="Technologies I use for development, plus the hands-on technical work I do in the field." />
      <div className="grid gap-4 md:grid-cols-2">
        {skills.map((s) => {
          const Icon = icons[s.icon];
          return (
            <section key={s.group} aria-labelledby={`skills-${s.group}`} className="rounded-xl border border-border bg-card p-5 shadow-sm">
              <h2 id={`skills-${s.group}`} className="flex items-center gap-2 text-base font-medium text-foreground">
                <span className="inline-flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="size-4" />
                </span>
                {s.group}
              </h2>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {s.items.map((i) => <Chip key={i} as="li">{i}</Chip>)}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
