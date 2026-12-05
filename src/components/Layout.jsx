import { useEffect, useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { Download, Menu, Moon, PanelLeftClose, PanelLeftOpen, Sun, X } from 'lucide-react';
import { profile } from '../data.js';
import { navItems } from './nav.js';
import { HeaderSearch, MobileSearch } from './Search.jsx';
import { Tooltip } from './ui.jsx';

function readStorage(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
function writeStorage(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* storage can be blocked, the UI still works */
  }
}

function Avatar({ size }) {
  return <img src={profile.photo} alt={profile.name} width={size} height={size} style={{ width: size, height: size }} className="shrink-0 rounded-full object-cover" />;
}

function Nav({ collapsed = false, onNavigate }) {
  return (
    <nav aria-label="Main navigation" className="flex flex-col gap-1 px-3">
      {navItems.map(({ to, label, icon: Icon }) => {
        const link = (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            aria-label={collapsed ? label : undefined}
            onClick={onNavigate}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg py-2 text-sm transition-colors duration-150 ${
                isActive ? 'bg-primary/10 font-medium text-primary' : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
              } ${collapsed ? 'justify-center px-0' : 'px-3'}`
            }
          >
            <Icon className="size-4.5 shrink-0" />
            {!collapsed && <span className="truncate">{label}</span>}
          </NavLink>
        );
        // In the collapsed sidebar the links are icon-only, so they get a tooltip.
        return collapsed ? (
          <Tooltip key={to} label={label} side="right" className="flex [&>a]:w-full">
            {link}
          </Tooltip>
        ) : (
          link
        );
      })}
    </nav>
  );
}

function ProfileFooter({ collapsed = false }) {
  return (
    <div className={`mt-auto flex items-center gap-3 border-t border-border ${collapsed ? 'justify-center p-2' : 'p-4'}`}>
      <Avatar size={40} />
      {!collapsed && (
        // The role is cut off at sidebar width, so hovering shows it in full.
        <Tooltip label={profile.role} side="top" className="min-w-0 flex-1">
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-foreground">{profile.name}</p>
            <p className="truncate text-xs text-muted-foreground">{profile.role}</p>
          </div>
        </Tooltip>
      )}
    </div>
  );
}

function Logo() {
  return (
    <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary text-sm font-bold text-primary-foreground" aria-hidden="true">
      {profile.initials}
    </span>
  );
}

export default function Layout() {
  const { pathname } = useLocation();
  const [collapsed, setCollapsed] = useState(() => readStorage('jc-sidebar-collapsed') === 'true');
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));
  const [menuOpen, setMenuOpen] = useState(false);

  const current = navItems.find((n) => (n.to === '/' ? pathname === '/' : pathname.startsWith(n.to))) ?? navItems[0];

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    writeStorage('jc-theme', dark ? 'dark' : 'light');
  }, [dark]);

  useEffect(() => {
    writeStorage('jc-sidebar-collapsed', String(collapsed));
  }, [collapsed]);

  useEffect(() => {
    window.scrollTo(0, 0);
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <div className="min-h-screen bg-background">
      <aside className={`fixed inset-y-0 left-0 z-40 hidden flex-col border-r border-border bg-card transition-[width] duration-200 lg:flex ${collapsed ? 'w-[76px]' : 'w-64'}`}>
        <div className={`flex h-16 items-center gap-3 border-b border-border ${collapsed ? 'justify-center px-0' : 'px-4'}`}>
          <Logo />
          {!collapsed && <span className="truncate text-sm font-semibold text-foreground">{profile.name}</span>}
        </div>
        <div className={`flex-1 py-4 ${collapsed ? '' : 'overflow-y-auto'}`}>
          <Nav collapsed={collapsed} />
        </div>
        {/* Centred on the corner where the sidebar edge meets the header line (header h-16 = 64px, button 24px).
            Own wrapper for the position: Tooltip is position: relative, which would cancel "absolute"
            and drop the toggle to the bottom of the sidebar (off screen once collapsed). */}
        <div className="absolute top-[52px] -right-3 z-10">
          <Tooltip label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'} side="right">
            <button
              type="button"
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              onClick={() => setCollapsed((v) => !v)}
              className="flex size-6 items-center justify-center rounded-full border border-border bg-card text-muted-foreground shadow-sm transition-colors duration-150 hover:bg-accent hover:text-accent-foreground"
            >
              {collapsed ? <PanelLeftOpen className="size-3.5" /> : <PanelLeftClose className="size-3.5" />}
            </button>
          </Tooltip>
        </div>
        <ProfileFooter collapsed={collapsed} />
      </aside>

      {menuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-foreground/40" aria-hidden="true" onClick={() => setMenuOpen(false)} />
          <div role="dialog" aria-modal="true" aria-label="Navigation menu" className="absolute inset-y-0 left-0 flex w-72 max-w-[85vw] flex-col border-r border-border bg-card">
            <div className="flex h-16 items-center justify-between border-b border-border px-4">
              <span className="flex items-center gap-3">
                <Logo />
                <span className="truncate text-sm font-semibold">{profile.name}</span>
              </span>
              <button type="button" aria-label="Close menu" onClick={() => setMenuOpen(false)} className="flex size-9 items-center justify-center rounded-lg text-muted-foreground hover:bg-accent hover:text-accent-foreground">
                <X className="size-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto py-4">
              <Nav onNavigate={() => setMenuOpen(false)} />
            </div>
            <ProfileFooter />
          </div>
        </div>
      )}

      <div className={`flex min-h-screen flex-col transition-[padding] duration-200 ${collapsed ? 'lg:pl-[76px]' : 'lg:pl-64'}`}>
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border bg-background/85 px-4 backdrop-blur sm:px-6 lg:px-8">
          <Tooltip label="Menu" className="lg:hidden">
            <button type="button" aria-label="Open menu" onClick={() => setMenuOpen(true)} className="flex size-9 items-center justify-center rounded-lg text-muted-foreground hover:bg-accent hover:text-accent-foreground">
              <Menu className="size-5" />
            </button>
          </Tooltip>
          <div className="flex min-w-0 items-center gap-2 text-sm">
            <span className="hidden text-muted-foreground sm:inline">Portfolio</span>
            <span className="hidden text-muted-foreground sm:inline">/</span>
            <span className="truncate font-medium text-foreground">{current.label}</span>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <HeaderSearch />
            <MobileSearch />
            <a href={profile.resumeUrl} download className="hidden items-center gap-2 rounded-lg bg-primary px-3 py-2 text-sm font-medium text-primary-foreground shadow-sm transition-colors duration-150 hover:bg-primary/90 sm:inline-flex">
              <Download className="size-4" />
              Download Resume
            </a>
            <Tooltip label="Download Resume" className="sm:hidden">
              <a href={profile.resumeUrl} download aria-label="Download Resume" className="inline-flex size-9 items-center justify-center rounded-lg border border-border bg-card text-foreground shadow-sm transition-colors duration-150 hover:bg-accent">
                <Download className="size-4" />
              </a>
            </Tooltip>
            <Tooltip label={dark ? 'Light mode' : 'Dark mode'}>
              <button
                type="button"
                aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
                onClick={() => setDark((v) => !v)}
                className="flex size-9 items-center justify-center rounded-lg border border-border bg-card text-foreground shadow-sm transition-colors duration-150 hover:bg-accent"
              >
                {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
              </button>
            </Tooltip>
            <Avatar size={36} />
          </div>
        </header>
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {/* Keyed by page so each page change gets a short fade in */}
          <div key={pathname} className="animate-page-in motion-reduce:animate-none">
            <Outlet />
          </div>
        </main>
        <footer className="border-t border-border py-4 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} {profile.name}
        </footer>
      </div>
    </div>
  );
}
