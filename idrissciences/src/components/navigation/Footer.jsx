import { Link } from 'react-router-dom';
import { labels } from '@/data/labels';

export function Footer() {
  return (
    <footer className="mt-20 border-t border-hairline bg-surface">
      <div className="mx-auto max-w-[1120px] px-4 py-10 sm:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-hairline pb-8 sm:flex-row sm:items-center">
          <div>
            <p className="font-serif text-base font-bold text-forest">
              {labels.brand}
            </p>
            <p className="mt-1 text-sm text-ink-muted">
              Open academic biology resources for USTHB university students.
            </p>
          </div>
          <div className="flex flex-wrap gap-6 text-sm text-ink-muted">
            <Link to="/courses" className="hover:text-forest">
              Courses
            </Link>
            <Link to="/courses/genetics" className="hover:text-forest">
              Genetics
            </Link>
            <Link to="/td-tp" className="hover:text-forest">
              TD / TP
            </Link>
            <Link to="/about" className="hover:text-forest">
              About
            </Link>
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-2 text-xs text-ink-muted sm:flex-row">
          <p>© {new Date().getFullYear()} {labels.brand} — Version 1.0 (MVP)</p>
          <p className="font-mono">contact@idrissciences.com</p>
        </div>
      </div>
    </footer>
  );
}
