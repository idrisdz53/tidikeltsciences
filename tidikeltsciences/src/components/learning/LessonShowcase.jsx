import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Clock, FileText, PlayCircle } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';

export function LessonShowcase({ subject, lessons = [] }) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!subject || !lessons.length) return null;

  const safeIndex = activeIndex < lessons.length ? activeIndex : 0;
  const activeLesson = lessons[safeIndex];

  return (
    <div className="space-y-6">
      {/* Large Editorial Preview Card */}
      <div className="rounded-[8px] border border-hairline bg-surface p-6 sm:p-8 lg:p-10">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-4">
          <div className="flex flex-wrap items-center gap-3">
            <Badge variant="active">
              {String(activeLesson.order).padStart(2, '0')} / {String(lessons.length).padStart(2, '0')}
            </Badge>
            <span className="font-mono text-xs uppercase tracking-wider text-sage">
              {activeLesson.chapterLabel}
            </span>
          </div>

          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted">
            <Clock size={13} strokeWidth={1.75} aria-hidden="true" />
            {activeLesson.readTime} read
          </span>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h3 className="font-serif text-2xl font-semibold leading-tight text-ink sm:text-4xl">
              {activeLesson.title}
            </h3>
            {activeLesson.frenchTitle && (
              <p className="mt-1.5 text-sm font-medium text-sage">
                {activeLesson.frenchTitle}
              </p>
            )}
            <p className="mt-4 text-base leading-relaxed text-ink-muted">
              {activeLesson.summary}
            </p>

            {/* Resource format indicators */}
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-[6px] border border-hairline bg-canvas px-2.5 py-1 font-mono text-[11px] text-ink-muted">
                <BookOpen size={12} strokeWidth={1.75} className="text-sage" aria-hidden="true" />
                Résumé
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-[6px] border border-hairline bg-canvas px-2.5 py-1 font-mono text-[11px] text-ink-muted">
                <PlayCircle size={12} strokeWidth={1.75} className="text-sage" aria-hidden="true" />
                Video Slot
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-[6px] border border-hairline bg-canvas px-2.5 py-1 font-mono text-[11px] text-ink-muted">
                <FileText size={12} strokeWidth={1.75} className="text-sage" aria-hidden="true" />
                PDF &amp; Quiz
              </span>
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <Link
              to={`/courses/${subject.slug}/${activeLesson.slug}`}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-forest bg-forest px-6 py-2.5 text-sm font-medium text-canvas transition-colors duration-150 hover:bg-forest-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/40"
            >
              Open Lesson
              <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      {/* Numbered Horizontal Selector Strip (inspired by editorial showcase) */}
      <div
        role="tablist"
        aria-label={`${subject.title} lessons preview`}
        className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-[repeat(5,minmax(0,1fr))_auto] lg:items-start"
      >
        {lessons.map((lesson, idx) => {
          const isActive = idx === safeIndex;
          return (
            <button
              key={lesson.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveIndex(idx)}
              onMouseEnter={() => setActiveIndex(idx)}
              onFocus={() => setActiveIndex(idx)}
              className="group flex flex-col items-start text-start focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/40"
            >
              <span
                aria-hidden="true"
                className={`mb-3 block h-[2px] w-full transition-colors duration-150 ${
                  isActive
                    ? 'bg-forest'
                    : 'bg-hairline group-hover:bg-sage/70'
                }`}
              />
              <span
                className={`font-mono text-xs font-medium ${
                  isActive ? 'text-forest' : 'text-ink-muted group-hover:text-sage'
                }`}
              >
                {String(lesson.order).padStart(2, '0')}.
              </span>
              <span
                className={`mt-1 text-sm leading-snug transition-colors duration-150 ${
                  isActive
                    ? 'font-semibold text-ink'
                    : 'font-medium text-ink-muted group-hover:text-ink'
                }`}
              >
                {lesson.title}
              </span>
            </button>
          );
        })}

        <div className="flex items-start pt-3 lg:pt-3.5">
          <Link
            to={`/courses/${subject.slug}`}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-hairline bg-surface px-5 py-2 text-sm font-medium text-ink transition-colors duration-150 hover:border-forest hover:text-forest"
          >
            More
            <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
