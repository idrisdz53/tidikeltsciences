import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { BookOpen, Menu, X } from 'lucide-react';
import { labels } from '@/data/labels';

const NAV_LINKS = [
  { to: '/courses', label: labels.nav.courses },
  { to: '/td-tp', label: labels.nav.tdTp },
  { to: '/about', label: labels.nav.about },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors duration-150 ${
      isActive
        ? 'text-forest underline decoration-gold decoration-2 underline-offset-8'
        : 'text-ink-muted hover:text-forest'
    }`;

  return (
    <header className="sticky top-0 z-30 border-b border-hairline bg-canvas/95">
      <div className="mx-auto flex max-w-[1120px] items-center justify-between px-4 py-4 sm:px-8">
        {/* Brand */}
        <Link
          to="/"
          className="flex items-center gap-2.5 text-forest"
          onClick={() => setMobileOpen(false)}
        >
          <BookOpen size={20} strokeWidth={1.75} aria-hidden="true" />
          <span className="font-serif text-lg font-bold tracking-tight">
            {labels.brand}
          </span>
        </Link>

        {/* Desktop Links */}
        <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((item) => (
            <NavLink key={item.to} to={item.to} className={linkClass}>
              {item.label}
            </NavLink>
          ))}
          <span
            title="Multilingual switcher (EN / FR / AR) planned for v2"
            className="rounded-[6px] border border-hairline bg-surface px-2.5 py-1 font-mono text-xs text-ink-muted"
          >
            {labels.nav.languageBadge}
          </span>
        </nav>

        {/* Mobile Toggle Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          className="inline-flex items-center justify-center rounded-[6px] border border-hairline bg-surface p-2 text-ink md:hidden"
        >
          {mobileOpen ? (
            <X size={20} strokeWidth={1.75} />
          ) : (
            <Menu size={20} strokeWidth={1.75} />
          )}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-hairline bg-surface px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-[6px] px-3 py-2 text-sm font-medium ${
                    isActive
                      ? 'bg-sage-tint text-forest'
                      : 'text-ink-muted hover:bg-canvas hover:text-forest'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
