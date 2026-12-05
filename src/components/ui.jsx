import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Briefcase, ExternalLink, Mail, X } from 'lucide-react';
import { profile, socials } from '../data.js';

/* Brand icons drawn in the same line style as lucide (lucide-react no longer ships them). */
const brand = (children) =>
  function BrandIcon({ className }) {
    return (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        {children}
      </svg>
    );
  };

export const GithubIcon = brand(
  <>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </>,
);
export const LinkedinIcon = brand(
  <>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </>,
);
export const FacebookIcon = brand(<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />);

const socialIcons = { github: GithubIcon, linkedin: LinkedinIcon, facebook: FacebookIcon, jobstreet: Briefcase };

const tipSide = {
  bottom: 'top-full left-1/2 mt-2 -translate-x-1/2',
  top: 'bottom-full left-1/2 mb-2 -translate-x-1/2',
  right: 'left-full top-1/2 ml-2 -translate-y-1/2',
  left: 'right-full top-1/2 mr-2 -translate-y-1/2',
};

/*
 * Small themed tooltip for icon-only controls. It shows on mouse hover (after a short delay) and on
 * keyboard focus. Tailwind's hover variants only apply on devices that can hover, and focus-visible
 * is not set by a tap, so on touch screens it never appears and never blocks the tap.
 * The tip is aria-hidden: the control's own aria-label is what screen readers announce.
 * Layout classes (hidden, sm:hidden, absolute ...) go on the wrapper through className.
 */
export function Tooltip({ label, side = 'bottom', className = '', children }) {
  return (
    <span className={`group/tip relative inline-flex ${className}`}>
      {children}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute z-50 whitespace-nowrap rounded-md bg-foreground px-2 py-1 text-xs font-medium text-background shadow-md opacity-0 transition-opacity duration-150 group-hover/tip:opacity-100 group-hover/tip:delay-300 group-has-[:focus-visible]/tip:opacity-100 group-has-[:focus-visible]/tip:delay-0 ${tipSide[side]}`}
      >
        {label}
      </span>
    </span>
  );
}

export const activeSocials = socials.filter((s) => s.url);

export function SocialIconLinks() {
  return (
    <div className="flex items-center gap-2">
      {activeSocials.map((s) => {
        const Icon = socialIcons[s.key];
        return (
          <Tooltip key={s.key} label={s.label}>
            <a
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit my ${s.label} profile`}
              className="inline-flex items-center justify-center gap-2 transition-colors duration-150 rounded-full border border-border bg-card text-muted-foreground hover:bg-accent hover:text-accent-foreground size-8"
            >
              <Icon className="size-4" />
            </a>
          </Tooltip>
        );
      })}
    </div>
  );
}

const listLinkClass =
  'inline-flex items-center justify-center gap-2 transition-colors duration-150 w-full rounded-lg border border-transparent px-3 py-2 text-sm text-foreground hover:border-border hover:bg-accent';

export function SocialListLinks() {
  return (
    <ul className="grid gap-2 mt-3">
      {activeSocials.map((s) => {
        const Icon = socialIcons[s.key];
        return (
          <li key={s.key}>
            <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={`Visit my ${s.label} profile`} className={listLinkClass}>
              <Icon className="size-4 shrink-0 text-muted-foreground" />
              <span>{s.label}</span>
            </a>
          </li>
        );
      })}
      <li>
        <a href={profile.gmailCompose} target="_blank" rel="noopener noreferrer" aria-label="Send me an email in Gmail" className={listLinkClass}>
          <Mail className="size-4 shrink-0 text-muted-foreground" />
          <span>Email</span>
        </a>
      </li>
    </ul>
  );
}

export const btnBase =
  'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors duration-150 disabled:pointer-events-none disabled:opacity-50';
export const btnPrimary = `${btnBase} px-4 py-2 text-sm bg-primary text-primary-foreground shadow-sm hover:bg-primary/90`;
export const btnOutline = `${btnBase} px-4 py-2 text-sm border border-border bg-card text-foreground shadow-sm hover:bg-accent hover:text-accent-foreground`;
export const btnOutlineSm = `${btnBase} border border-border bg-card text-foreground shadow-sm hover:bg-accent hover:text-accent-foreground px-3 py-1.5 text-xs`;

export function Tag({ children }) {
  return <span className="rounded-md border border-border bg-muted px-2 py-0.5 text-xs text-foreground">{children}</span>;
}

export function Chip({ as: As = 'span', children }) {
  return <As className="rounded-md border border-border bg-background px-2.5 py-1 text-xs text-muted-foreground">{children}</As>;
}

export function PageHeader({ title, intro }) {
  return (
    <header>
      <h1 className="text-2xl font-semibold text-foreground">{title}</h1>
      {intro && <p className="mt-1 text-sm text-muted-foreground">{intro}</p>}
    </header>
  );
}

export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = `${title} | John Lenard B. Colico`;
  }, [title]);
}

function useModalBehavior(onClose) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);
}

// framed = false drops the border and rounding, for when a wrapper draws the frame instead.
export function ProjectThumb({ project, className = 'mb-3', framed = true }) {
  return (
    <img
      src={project.image}
      alt={`Screenshot of ${project.title}`}
      loading="lazy"
      className={`aspect-video w-full bg-muted object-cover object-top ${framed ? 'rounded-lg border border-border' : ''} ${className}`}
    />
  );
}

/*
 * Project card. The whole card is clickable: the "View details" button is stretched over the card
 * with an ::after overlay, so mouse clicks anywhere open the dialog while keyboard and screen readers
 * still see one real button (Enter and Space work natively, focus ring shows on the card).
 */
export function ProjectCard({ project, onOpen, featured = false }) {
  const HeadingTag = featured ? 'h3' : 'h2';
  return (
    <article className="group/card relative flex cursor-pointer flex-col rounded-xl border border-border bg-card p-4 shadow-sm transition-[box-shadow,border-color,translate] duration-200 ease-out hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md motion-reduce:transition-[box-shadow,border-color] motion-reduce:hover:translate-y-0 has-[button:focus-visible]:ring-2 has-[button:focus-visible]:ring-ring has-[button:focus-visible]:ring-offset-2 has-[button:focus-visible]:ring-offset-background">
      {/* The screenshot zooms slightly inside its frame on hover */}
      <div className="mb-3 overflow-hidden rounded-lg border border-border">
        <ProjectThumb
          project={project}
          framed={false}
          className="transition-transform duration-300 ease-out group-hover/card:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover/card:scale-100"
        />
      </div>
      <HeadingTag className="font-medium text-foreground">{project.title}</HeadingTag>
      <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{project.description}</p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {(featured ? project.tags.slice(0, 4) : project.tags).map((t) => <Tag key={t}>{t}</Tag>)}
      </div>
      <div className="mt-auto pt-4">
        <button
          type="button"
          aria-label={`View details of ${project.title}`}
          onClick={() => onOpen(project)}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground shadow-sm transition-colors duration-150 hover:bg-accent hover:text-accent-foreground focus-visible:outline-none after:absolute after:inset-0 after:rounded-xl after:content-['']"
        >
          {featured ? 'View' : 'View details'}
        </button>
      </div>
    </article>
  );
}

/*
 * Dialogs render straight into <body> through a portal. Inside the page they would sit in the page's
 * fade-in layer, which traps them under the header and sidebar and can shift their position.
 */
export function ProjectModal({ project, onClose }) {
  useModalBehavior(onClose);
  return createPortal(
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-foreground/40" aria-hidden="true" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        className="absolute flex max-h-[85vh] w-full flex-col overflow-hidden border-border bg-card shadow-lg focus:outline-none inset-x-0 bottom-0 rounded-t-2xl border-t sm:inset-x-auto sm:bottom-auto sm:left-1/2 sm:top-1/2 sm:max-h-[80vh] sm:w-[min(640px,92vw)] sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-2xl sm:border"
      >
        <div className="flex items-start justify-between gap-4 border-b border-border p-5">
          <h2 id="project-modal-title" className="text-lg font-semibold text-foreground">{project.title}</h2>
          <Tooltip label="Close" side="left" className="shrink-0">
            <button type="button" aria-label="Close project details" onClick={onClose} className="flex size-8 shrink-0 items-center justify-center rounded-lg text-muted-foreground hover:bg-accent hover:text-accent-foreground">
              <X className="size-4.5" />
            </button>
          </Tooltip>
        </div>
        <div className="flex-1 overflow-y-auto p-5">
          <ProjectThumb project={project} className="mb-4" />
          <ul className="mb-4 flex flex-col gap-2">
            {project.highlights.map((h) => (
              <li key={h} className="flex gap-2 text-sm text-foreground">
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((t) => <Tag key={t}>{t}</Tag>)}
          </div>
        </div>
        <div className="border-t border-border p-4">
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-sm transition-colors duration-150 hover:bg-primary/90">
            Live Demo
            <ExternalLink className="size-4" />
          </a>
        </div>
      </div>
    </div>,
    document.body,
  );
}

export function PhotoModal({ photo, onClose }) {
  useModalBehavior(onClose);
  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-foreground/60" aria-hidden="true" onClick={onClose} />
      <div role="dialog" aria-modal="true" aria-label={photo.caption} className="relative w-full max-w-3xl rounded-2xl border border-border bg-card p-3 shadow-lg">
        {/* Position lives on a wrapper, since Tooltip's own position: relative would cancel "absolute" */}
        <div className="absolute -top-3 -right-3 z-10">
          <Tooltip label="Close" side="left">
            <button type="button" aria-label="Close photo" onClick={onClose} className="flex size-9 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-sm hover:bg-accent">
              <X className="size-4.5" />
            </button>
          </Tooltip>
        </div>
        {/* Leaves room for the caption and padding so the whole dialog fits on short screens */}
        <img src={photo.src} alt={photo.alt ?? photo.caption} className="max-h-[min(75vh,calc(100dvh-8rem))] w-full rounded-lg object-contain bg-muted" />
        <p className="px-1 pt-2 pb-1 text-sm text-muted-foreground">{photo.caption}</p>
      </div>
    </div>,
    document.body,
  );
}
