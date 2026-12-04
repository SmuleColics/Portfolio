import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Award, BadgeCheck, CalendarDays, Download, FolderKanban, MapPin, Sparkles, Wrench } from 'lucide-react';
import { awards, certifications, profile, projects, skills, timeline } from '../data.js';
import { btnOutline, btnPrimary, Chip, ProjectCard, ProjectModal, SocialIconLinks, useDocumentTitle } from '../components/ui.jsx';

function monthsSince(start) {
  const now = new Date();
  return Math.max(0, (now.getFullYear() - start.getFullYear()) * 12 + now.getMonth() - start.getMonth());
}

export default function Dashboard() {
  useDocumentTitle('Dashboard');
  const navigate = useNavigate();
  const [open, setOpen] = useState(null);

  const stats = [
    { icon: FolderKanban, value: projects.length, label: 'Projects' },
    { icon: BadgeCheck, value: certifications.length, label: 'Certifications' },
    { icon: Award, value: awards.length, label: 'Awards' },
    { icon: Wrench, value: monthsSince(profile.workStart), label: 'Months of Work Experience' },
  ];

  return (
    <div className="flex flex-col gap-6">
      <h1 className="sr-only">Dashboard</h1>
      <section aria-labelledby="welcome-heading" className="rounded-xl border border-border bg-card p-6 shadow-sm">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
          <img
            src={profile.photo}
            alt={profile.name}
            width="96"
            height="96"
            style={{ width: 96, height: 96 }}
            className="shrink-0 rounded-full object-cover ring-2 ring-primary ring-offset-2 ring-offset-card"
          />
          <div className="min-w-0 flex-1">
            <h2 id="welcome-heading" className="text-2xl font-semibold text-foreground">{profile.name}</h2>
            <p className="mt-1 text-sm font-medium text-primary">{profile.role}</p>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
              <MapPin className="size-4" />
              {profile.location}
            </p>
            <p className="mt-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                <span className="size-1.5 animate-pulse rounded-full bg-primary" />
                Open to opportunities
              </span>
            </p>
            <div className="mt-4">
              <SocialIconLinks />
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <a className={btnPrimary} href={profile.resumeUrl} download>
                <Download className="size-4" />
                Download Resume
              </a>
              <button type="button" className={btnOutline} onClick={() => navigate('/contact')}>
                Contact Me
              </button>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Statistics" className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map(({ icon: Icon, value, label }) => (
          <div key={label} className="rounded-xl border border-border bg-card p-5 shadow-sm">
            <span className="inline-flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Icon className="size-4.5" />
            </span>
            <p className="mt-3 text-3xl font-semibold text-foreground">{value}</p>
            <p className="mt-1 text-sm text-muted-foreground">{label}</p>
          </div>
        ))}
      </section>

      <section aria-labelledby="featured-heading" className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-3">
          <h2 id="featured-heading" className="text-lg font-semibold text-foreground">Featured Projects</h2>
          <Link
            to="/projects"
            aria-label="View all projects"
            className="group inline-flex items-center gap-1 rounded-md px-2 py-1 text-sm font-medium text-primary transition-colors duration-150 hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            View all
            <ArrowRight className="size-4 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {projects.slice(0, 3).map((p) => (
            <ProjectCard key={p.title} project={p} onOpen={setOpen} featured />
          ))}
        </div>
      </section>

      <section aria-labelledby="skills-heading" className="rounded-xl border border-border bg-card p-6 shadow-sm">
        <h2 id="skills-heading" className="flex items-center gap-2 text-lg font-semibold text-foreground">
          <Sparkles className="size-4.5 text-primary" />
          Skills Snapshot
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {skills.map((s) => (
            <div key={s.group}>
              <h3 className="text-sm font-medium text-foreground">{s.group}</h3>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {s.items.map((i) => <Chip key={i}>{i}</Chip>)}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="timeline-heading" className="rounded-xl border border-border bg-card p-6 shadow-sm">
        <h2 id="timeline-heading" className="text-lg font-semibold text-foreground">Timeline</h2>
        <ol className="mt-4 flex flex-col gap-5 border-l border-border pl-5 ml-1">
          {timeline.map((t) => (
            <li key={t.title} className="relative">
              <span className="absolute top-1.5 -left-[25px] size-2.5 rounded-full bg-primary ring-4 ring-primary/15" />
              <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <CalendarDays className="size-3.5" />
                {t.date}
              </p>
              <h3 className="mt-0.5 text-sm font-medium text-foreground">{t.title}</h3>
              <p className="text-sm text-muted-foreground">{t.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {open && <ProjectModal project={open} onClose={() => setOpen(null)} />}
    </div>
  );
}
