import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, FileText, PlayCircle } from 'lucide-react';
import { MainLayout } from '@/layouts/MainLayout';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { getLessonsBySubject, getSubjectBySlug } from '@/services/contentService';
import { HeroIllustration } from '@/components/learning/HeroIllustration';
import { labels } from '@/data/labels';

export function HomePage() {
  const genetics = getSubjectBySlug('genetics');
  const geneticsLessons = getLessonsBySubject('genetics');

  return (
    <MainLayout>
      {/* Editorial Hero (2-Column Balanced Split on Desktop) */}
      <section className="grid grid-cols-1 gap-10 border-b border-hairline pb-14 pt-4 sm:pb-20 sm:pt-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-center lg:gap-12">
        <div>
          <p className="mb-4 font-mono text-xs font-medium uppercase tracking-widest text-sage">
            Academic Biology Platform · USTHB
          </p>
          <h1 className="max-w-2xl font-serif text-3xl font-semibold leading-tight text-ink sm:text-5xl">
            Clear, structured biology courses, résumés, and TD/TP resources.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Built for university biology students to revise efficiently—organized by
            module, chapter, and lesson with concise summaries, diagrams, and worked
            practice sheets.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button to="/courses/genetics" variant="primary">
              {labels.actions.exploreGenetics}
              <ArrowRight size={16} strokeWidth={1.75} />
            </Button>
            <Button to="/td-tp" variant="secondary">
              {labels.actions.browseTdTp}
            </Button>
          </div>
        </div>

        <div className="mx-auto w-full max-w-[360px] lg:ms-auto lg:me-0">
          <HeroIllustration />
        </div>
      </section>

      {/* Featured Active Module */}
      {genetics && (
        <section className="py-14 sm:py-16">
          <p className="mb-4 font-mono text-xs font-medium uppercase tracking-widest text-gold">
            Featured Module · Version 1
          </p>

          <div className="rounded-[8px] border border-hairline border-t-[3px] border-t-forest bg-surface p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <Badge variant="active">{labels.status.active}</Badge>
                <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                  {genetics.level} · {genetics.university}
                </span>
              </div>
              <span className="font-mono text-xs text-ink-muted">
                {genetics.lessonCount} Core Lessons · {genetics.tdTpCount} TD/TP Sheets
              </span>
            </div>

            <div className="mt-5 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <h2 className="font-serif text-2xl font-semibold text-ink sm:text-3xl">
                  {genetics.title}{' '}
                  <span className="font-sans text-base font-normal text-sage">
                    ({genetics.frenchTitle})
                  </span>
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted sm:text-base">
                  {genetics.description}
                </p>

                {/* Quick Topic Links */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {geneticsLessons.map((lesson) => (
                    <Link
                      key={lesson.id}
                      to={`/courses/genetics/${lesson.slug}`}
                      className="rounded-[6px] border border-hairline bg-canvas px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-forest hover:text-forest"
                    >
                      {String(lesson.order).padStart(2, '0')}. {lesson.title}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="shrink-0">
                <Button to="/courses/genetics" variant="primary">
                  Open Module
                  <ArrowRight size={16} strokeWidth={1.75} />
                </Button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* How It Works (3 Clean Editorial Columns) */}
      <section className="border-t border-hairline pt-14">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <div className="mb-3 flex items-center gap-2 font-mono text-xs font-medium text-sage">
              <BookOpen size={16} strokeWidth={1.75} aria-hidden="true" />
              <span>01 · STRUCTURED RÉSUMÉS</span>
            </div>
            <h3 className="text-base font-semibold text-ink">
              Concise Chapter Summaries
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              High-yield notes focused on core definitions, formulas, and USTHB exam
              patterns without unnecessary clutter.
            </p>
          </div>

          <div>
            <div className="mb-3 flex items-center gap-2 font-mono text-xs font-medium text-sage">
              <PlayCircle size={16} strokeWidth={1.75} aria-hidden="true" />
              <span>02 · VISUAL EXPLANATIONS</span>
            </div>
            <h3 className="text-base font-semibold text-ink">
              Video Lessons & Diagrams
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Every topic pairs written notes with a dedicated video slot, scientific
              figure frame, and self-check practice question.
            </p>
          </div>

          <div>
            <div className="mb-3 flex items-center gap-2 font-mono text-xs font-medium text-sage">
              <FileText size={16} strokeWidth={1.75} aria-hidden="true" />
              <span>03 · EXAM PREPARATION</span>
            </div>
            <h3 className="text-base font-semibold text-ink">
              TD & TP Resource Hub
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Direct access to Travaux Dirigés, lab protocols (TP), and worked
              corrections in one filterable index.
            </p>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
