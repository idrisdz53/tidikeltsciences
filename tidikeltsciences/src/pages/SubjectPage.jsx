import { Link, useParams } from 'react-router-dom';
import { ArrowRight, BookOpen, FileText, PlayCircle } from 'lucide-react';
import { MainLayout } from '@/layouts/MainLayout';
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { getLessonsBySubject, getSubjectBySlug } from '@/services/contentService';
import { NotFoundPage } from '@/pages/NotFoundPage';

export function SubjectPage() {
  const { subjectSlug } = useParams();
  const subject = getSubjectBySlug(subjectSlug);

  if (!subject || subject.status !== 'active') {
    return <NotFoundPage />;
  }

  const lessons = getLessonsBySubject(subject.slug);

  return (
    <MainLayout>
      <Breadcrumbs
        items={[
          { label: 'Courses', to: '/courses' },
          { label: subject.title },
        ]}
      />

      {/* Subject Header (70 / 30 split on desktop) */}
      <section className="grid grid-cols-1 gap-8 border-b border-hairline pb-10 lg:grid-cols-[1fr_300px] lg:items-start">
        <div>
          <div className="mb-3 flex items-center gap-3">
            <Badge variant="active">{subject.level}</Badge>
            <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">
              {subject.university} · {subject.frenchTitle}
            </span>
          </div>
          <h1 className="font-serif text-3xl font-semibold text-ink sm:text-4xl">
            {subject.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted">
            {subject.description}
          </p>
        </div>

        {/* Quick Resource Box */}
        <aside className="rounded-[8px] border border-hairline bg-surface p-5">
          <p className="font-mono text-xs font-medium uppercase tracking-wider text-sage">
            Quick Overview
          </p>
          <ul className="mt-3 space-y-2 text-sm text-ink-muted">
            <li>• {lessons.length} Structured Lessons</li>
            <li>• {subject.chapters.length} Core Chapters</li>
            <li>• {subject.tdTpCount} Sample TD / TP Sheets</li>
          </ul>
          <div className="mt-5">
            <Button to="/td-tp" variant="secondary" className="w-full">
              View Genetics TD / TP
              <ArrowRight size={15} strokeWidth={1.75} />
            </Button>
          </div>
        </aside>
      </section>

      {/* Chapters & Lessons List */}
      <section className="mt-10 space-y-10">
        {subject.chapters.map((chapter) => {
          const chapterLessons = lessons.filter((l) => l.chapterId === chapter.id);

          return (
            <div key={chapter.id}>
              <p className="mb-3 font-mono text-xs font-medium uppercase tracking-widest text-sage">
                Chapter {chapter.number} — {chapter.title}
              </p>

              <div className="divide-y divide-hairline rounded-[8px] border border-hairline bg-surface">
                {chapterLessons.map((lesson) => (
                  <Link
                    key={lesson.id}
                    to={`/courses/${subject.slug}/${lesson.slug}`}
                    className="group flex flex-col justify-between gap-4 p-5 transition-colors hover:bg-canvas/70 sm:flex-row sm:items-center"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono text-sm font-medium text-sage">
                        {String(lesson.order).padStart(2, '0')}
                      </span>
                      <div>
                        <h3 className="text-base font-semibold text-ink group-hover:text-forest">
                          {lesson.title}
                        </h3>
                        <p className="mt-0.5 text-xs text-ink-muted">
                          {lesson.frenchTitle} · {lesson.readTime}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 ps-8 sm:ps-0">
                      <span className="inline-flex items-center gap-1 rounded-[6px] border border-hairline bg-canvas px-2.5 py-1 font-mono text-[11px] text-ink-muted">
                        <BookOpen size={12} strokeWidth={1.75} />
                        Résumé
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-[6px] border border-hairline bg-canvas px-2.5 py-1 font-mono text-[11px] text-ink-muted">
                        <PlayCircle size={12} strokeWidth={1.75} />
                        Video
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-[6px] border border-hairline bg-canvas px-2.5 py-1 font-mono text-[11px] text-ink-muted">
                        <FileText size={12} strokeWidth={1.75} />
                        PDF
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
      </section>
    </MainLayout>
  );
}
