import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronUp, List } from 'lucide-react';

export function LessonSidebar({ subject, lessons, currentLesson }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const sidebarContent = (
    <div className="space-y-8">
      {/* Module Lesson List */}
      <div>
        <p className="mb-3 font-mono text-xs font-medium uppercase tracking-wider text-sage">
          {subject.title} Lessons
        </p>
        <ul className="space-y-1">
          {lessons.map((item) => {
            const isActive = item.slug === currentLesson.slug;
            return (
              <li key={item.id}>
                <Link
                  to={`/courses/${subject.slug}/${item.slug}`}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-baseline gap-2.5 rounded-[6px] px-3 py-2 text-sm transition-colors ${
                    isActive
                      ? 'bg-sage-tint font-semibold text-forest'
                      : 'text-ink-muted hover:bg-subtle hover:text-ink'
                  }`}
                >
                  <span className="font-mono text-xs text-sage">
                    {String(item.order).padStart(2, '0')}
                  </span>
                  <span>{item.title}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      {/* On This Page Outline */}
      {currentLesson.sections?.length > 0 && (
        <div className="border-t border-hairline pt-6">
          <p className="mb-3 font-mono text-xs font-medium uppercase tracking-wider text-sage">
            On This Page
          </p>
          <ul className="space-y-2 border-s border-hairline ps-3 text-sm text-ink-muted">
            {currentLesson.sections.map((sec) => (
              <li key={sec.id}>
                <a
                  href={`#${sec.id}`}
                  onClick={() => setMobileOpen(false)}
                  className="block hover:text-forest"
                >
                  {sec.heading}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#practice-quiz"
                onClick={() => setMobileOpen(false)}
                className="block hover:text-forest"
              >
                Practice Self-Check
              </a>
            </li>
          </ul>
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Mobile / Tablet Collapsible Drawer */}
      <div className="mb-8 rounded-[8px] border border-hairline bg-surface lg:hidden">
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          className="flex w-full items-center justify-between px-4 py-3 text-sm font-medium text-forest"
        >
          <span className="flex items-center gap-2">
            <List size={16} strokeWidth={1.75} />
            Lessons & Page Outline
          </span>
          {mobileOpen ? (
            <ChevronUp size={16} strokeWidth={1.75} />
          ) : (
            <ChevronDown size={16} strokeWidth={1.75} />
          )}
        </button>
        {mobileOpen && (
          <div className="border-t border-hairline p-4">{sidebarContent}</div>
        )}
      </div>

      {/* Desktop Sticky Sidebar */}
      <aside className="hidden lg:block">
        <div className="sticky top-24 rounded-[8px] border border-hairline bg-surface p-5">
          {sidebarContent}
        </div>
      </aside>
    </>
  );
}
