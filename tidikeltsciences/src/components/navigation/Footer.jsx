import { Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { labels } from '@/data/labels';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="mt-24 border-t border-hairline bg-surface">
      <div className="mx-auto max-w-[1120px] px-4 py-12 sm:px-8 sm:py-16">
        {/* Top Row: Calm Statement & Scroll-to-Top Pill */}
        <div className="flex flex-col justify-between gap-6 border-b border-hairline pb-10 sm:flex-row sm:items-end">
          <p className="max-w-md font-serif text-2xl font-semibold leading-snug text-ink sm:text-3xl">
            Structured biology for focused university revision.
          </p>

          <button
            type="button"
            onClick={handleScrollTop}
            aria-label="Scroll back to top"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-hairline bg-canvas text-ink transition-colors duration-150 hover:border-forest hover:text-forest focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/40"
          >
            <ArrowUp size={18} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        {/* Middle 4-Column Compact Index */}
        <div className="grid grid-cols-2 gap-8 py-10 text-sm sm:grid-cols-4">
          <div>
            <p className="mb-3 font-mono text-[11px] uppercase tracking-widest text-sage">
              Navigation
            </p>
            <ul className="space-y-2 text-ink-muted">
              <li>
                <Link to="/" className="hover:text-forest">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/courses" className="hover:text-forest">
                  Courses
                </Link>
              </li>
              <li>
                <Link to="/td-tp" className="hover:text-forest">
                  TD / TP
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-forest">
                  About
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="mb-3 font-mono text-[11px] uppercase tracking-widest text-sage">
              Study Levels
            </p>
            <ul className="space-y-2 text-ink-muted">
              <li className="text-ink">L2 Licence (Active)</li>
              <li>L1 Licence (Soon)</li>
              <li>L3 Licence (Soon)</li>
              <li>Master 1 &amp; 2 (Soon)</li>
            </ul>
          </div>

          <div>
            <p className="mb-3 font-mono text-[11px] uppercase tracking-widest text-sage">
              Active Module
            </p>
            <ul className="space-y-2 text-ink-muted">
              <li>
                <Link to="/courses/genetics" className="hover:text-forest">
                  Genetics (USTHB)
                </Link>
              </li>
              <li>
                <Link to="/td-tp" className="hover:text-forest">
                  TD / TP Sheets
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="mb-3 font-mono text-[11px] uppercase tracking-widest text-sage">
              Get in Touch
            </p>
            <p className="font-mono text-xs text-ink-muted">
              contact@idrissciences.com
            </p>
            <p className="mt-2 text-xs text-ink-muted">
              USTHB Biology · Algeria
            </p>
          </div>
        </div>

        {/* Bold Editorial Wordmark */}
        <div className="border-t border-hairline pt-8">
          <p
            aria-hidden="true"
            className="select-none font-serif text-[clamp(2.25rem,9vw,6.25rem)] font-bold leading-none tracking-tight text-ink"
          >
            tidikeltsciences
          </p>

          <div className="mt-6 flex flex-col justify-between gap-2 text-xs text-ink-muted sm:flex-row">
            <p>© {CURRENT_YEAR} {labels.brand} — Version 1.0 (MVP)</p>
            <p className="font-mono">L1 · L2 · L3 · M1 · M2</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
