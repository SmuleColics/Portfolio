import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Award,
  BadgeCheck,
  Camera,
  CodeXml,
  FileText,
  FolderKanban,
  GraduationCap,
  Mail,
  Search as SearchIcon,
  X,
} from 'lucide-react';
import { awards, certifications, experience, gallery, profile, projects, skills, socials } from '../data.js';
import { navItems } from './nav.js';
import { Tooltip } from './ui.jsx';

const normalize = (s) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '');

/* Everything a visitor can search for, each pointing at the page that shows it. */
function buildIndex() {
  const items = [];
  const add = (kind, icon, title, subtitle, to, extra = '') =>
    items.push({ kind, icon, title, subtitle, to, haystack: normalize(`${title} ${subtitle} ${extra} ${kind}`) });

  navItems.forEach((n) => add('Page', n.icon, n.label, 'Go to page', n.to));
  projects.forEach((p) => add('Project', FolderKanban, p.title, p.tags.slice(0, 4).join(', '), `/projects?project=${p.slug}`, `${p.description} ${p.tags.join(' ')} ${p.highlights.join(' ')}`));
  certifications.forEach((c) => add('Certificate', BadgeCheck, c.title, `${c.issuer}, ${c.date}`, '/certifications', c.detail ?? ''));
  awards.forEach((a) => add('Award', Award, a.title, a.place, '/certifications'));
  skills.forEach((s) => add('Skills', CodeXml, s.group, s.items.join(', '), '/skills'));
  experience.forEach((e) => add(e.kind, GraduationCap, e.title, `${e.place}, ${e.period}`, '/experience', e.points.join(' ')));
  gallery.forEach((g) => add('Field Work', Camera, g.caption, 'Field work photo', '/field-work', g.alt ?? ''));
  add('Contact', Mail, 'Email', `${profile.email}, opens Gmail`, profile.gmailCompose, 'contact message gmail');
  add('Contact', Mail, 'Phone', profile.phone, '/contact', 'contact call mobile number 09924699535');
  socials.filter((s) => s.url).forEach((s) => add('Contact', Mail, s.label, 'Find me online', s.url, s.url));
  add('Resume', FileText, 'Download Resume', 'PDF', profile.resumeUrl, 'cv curriculum vitae');
  return items;
}

function search(index, query) {
  const q = normalize(query.trim());
  if (!q) return [];
  const words = q.split(/\s+/);
  return index
    .filter((item) => words.every((w) => item.haystack.includes(w)))
    .map((item) => {
      const t = normalize(item.title);
      const score = t.startsWith(q) ? 3 : t.includes(q) ? 2 : 1;
      return { item, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 8)
    .map((r) => r.item);
}

function Results({ id, query, results, active, setActive, onPick }) {
  if (!query.trim()) return null;
  return (
    <div className="max-h-[60vh] overflow-y-auto p-1.5">
      {results.length === 0 ? (
        <p className="px-3 py-6 text-center text-sm text-muted-foreground">No results for “{query.trim()}”</p>
      ) : (
        <ul id={id} role="listbox" aria-label="Search results" className="flex flex-col gap-0.5">
          {results.map((r, i) => {
            const Icon = r.icon;
            return (
              <li key={`${r.kind}-${r.title}-${r.to}`} id={`${id}-${i}`} role="option" aria-selected={i === active}>
                <button
                  type="button"
                  tabIndex={-1}
                  onMouseDown={(e) => e.preventDefault()}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => onPick(r)}
                  className={`flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-left transition-colors duration-150 ${
                    i === active ? 'bg-accent text-accent-foreground' : 'text-foreground'
                  }`}
                >
                  <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="size-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium">{r.title}</span>
                    <span className="block truncate text-xs text-muted-foreground">{r.subtitle}</span>
                  </span>
                  <span className="shrink-0 text-xs text-muted-foreground">{r.kind}</span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

function useSearch(onDone) {
  const navigate = useNavigate();
  const index = useMemo(buildIndex, []);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const results = useMemo(() => search(index, query), [index, query]);

  useEffect(() => setActive(0), [query]);

  const pick = (r) => {
    // Outside links (Gmail, social profiles) and the resume PDF open in a new tab.
    if (r.kind === 'Resume' || /^https?:\/\//.test(r.to)) {
      window.open(r.to, '_blank', 'noopener');
    } else {
      navigate(r.to);
    }
    setQuery('');
    onDone?.();
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter' && results[active]) {
      e.preventDefault();
      pick(results[active]);
    }
  };

  return { query, setQuery, active, setActive, results, pick, onKeyDown };
}

/* Header search box (tablet and desktop). Press "/" or Ctrl+K to jump to it. */
export function HeaderSearch() {
  const id = useId();
  const inputRef = useRef(null);
  const [open, setOpen] = useState(false);
  const s = useSearch(() => {
    setOpen(false);
    inputRef.current?.blur();
  });

  useEffect(() => {
    const onKey = (e) => {
      const typing = ['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName);
      if ((e.key === '/' && !typing) || (e.key.toLowerCase() === 'k' && (e.ctrlKey || e.metaKey))) {
        if (!inputRef.current?.offsetParent) return; // hidden on phones
        e.preventDefault();
        inputRef.current.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const showPanel = open && s.query.trim() !== '';

  return (
    <div className="relative hidden md:block">
      <SearchIcon className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
      <input
        ref={inputRef}
        type="search"
        placeholder="Search…"
        aria-label="Search the portfolio"
        role="combobox"
        aria-expanded={showPanel}
        aria-controls={id}
        aria-activedescendant={showPanel && s.results.length ? `${id}-${s.active}` : undefined}
        autoComplete="off"
        value={s.query}
        onChange={(e) => {
          s.setQuery(e.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onKeyDown={(e) => {
          if (e.key === 'Escape') {
            s.setQuery('');
            e.currentTarget.blur();
            return;
          }
          s.onKeyDown(e);
        }}
        className="h-9 w-52 rounded-lg border border-border bg-card pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/40 lg:w-60"
      />
      {showPanel && (
        <div className="absolute right-0 top-11 z-50 w-[22rem] overflow-hidden rounded-xl border border-border bg-popover text-popover-foreground shadow-lg">
          <Results id={id} query={s.query} results={s.results} active={s.active} setActive={s.setActive} onPick={s.pick} />
        </div>
      )}
    </div>
  );
}

/* Search button and full-width panel for phones, where the header has no room for the box. */
export function MobileSearch() {
  const id = useId();
  const [open, setOpen] = useState(false);
  const s = useSearch(() => setOpen(false));

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <>
      <Tooltip label="Search" className="md:hidden">
        <button
          type="button"
          aria-label="Search"
          onClick={() => setOpen(true)}
          className="flex size-9 items-center justify-center rounded-lg border border-border bg-card text-foreground shadow-sm transition-colors duration-150 hover:bg-accent"
        >
          <SearchIcon className="size-4" />
        </button>
      </Tooltip>
      {open && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-foreground/40" aria-hidden="true" onClick={() => setOpen(false)} />
          <div role="dialog" aria-modal="true" aria-label="Search" className="absolute inset-x-0 top-0 border-b border-border bg-card shadow-lg">
            <div className="flex h-16 items-center gap-2 px-4">
              <div className="relative flex-1">
                <SearchIcon className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  autoFocus
                  type="search"
                  placeholder="Search projects, certificates, pages…"
                  aria-label="Search the portfolio"
                  role="combobox"
                  aria-expanded={s.query.trim() !== ''}
                  aria-controls={id}
                  aria-activedescendant={s.results.length ? `${id}-${s.active}` : undefined}
                  autoComplete="off"
                  value={s.query}
                  onChange={(e) => s.setQuery(e.target.value)}
                  onKeyDown={s.onKeyDown}
                  className="h-10 w-full rounded-lg border border-border bg-background pl-9 pr-3 text-base text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/40"
                />
              </div>
              <button type="button" aria-label="Close search" onClick={() => setOpen(false)} className="flex size-9 shrink-0 items-center justify-center rounded-lg text-muted-foreground hover:bg-accent hover:text-accent-foreground">
                <X className="size-5" />
              </button>
            </div>
            {s.query.trim() !== '' && (
              <div className="border-t border-border">
                <Results id={id} query={s.query} results={s.results} active={s.active} setActive={s.setActive} onPick={s.pick} />
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
