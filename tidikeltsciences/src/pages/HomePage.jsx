import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, FileText, PlayCircle } from 'lucide-react';
import { MainLayout } from '@/layouts/MainLayout';
import { Badge } from '@/components/ui/Badge';
import { HeroIllustration } from '@/components/learning/HeroIllustration';
import { LessonShowcase } from '@/components/learning/LessonShowcase';
import {
  getAllLevels,
  getLessonsBySubject,
  getSubjectBySlug,
  getTdTpResources,
} from '@/services/contentService';
import { labels } from '@/data/labels';

export function HomePage() {
  const genetics = getSubjectBySlug('genetics');
  const geneticsLessons = getLessonsBySubject('genetics');
  const allLevels = getAllLevels();
  const geneticsResources = getTdTpResources({ subjectSlug: 'genetics' });

  return (
    <MainLayout>
      {/* Editorial Hero (2-Column Balanced Split on Desktop) */}
      <section className="grid grid-cols-1 gap-10 border-b border-hairline pb-16 pt-4 sm:pb-24 sm:pt-10 lg:grid-cols-[1.25fr_0.75fr] lg:items-center lg:gap-14">
        <div>
          <p className="mb-4 font-mono text-xs font-medium uppercase tracking-widest text-sage">
            Academic Biology Platform · USTHB
          </p>
          <h1 className="max-w-2xl font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[54px]">
            Clear, structured biology courses, résumés, and TD/TP resources.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Built for university biology students to revise efficiently—organized by
            LMD level, chapter, and lesson with concise summaries, diagrams, and
            worked practice sheets.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link
              to="/courses/genetics"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-forest bg-forest px-6 py-3 text-sm font-medium text-canvas transition-colors duration-150 hover:bg-forest-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/40"
            >
              {labels.actions.exploreGenetics}
              <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </Link>
            <Link
              to="/td-tp"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-hairline bg-surface px-6 py-3 text-sm font-medium text-ink transition-colors duration-150 hover:border-forest hover:text-forest focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/40"
            >
              {labels.actions.browseTdTp}
            </Link>
          </div>
        </div>

        <div className="mx-auto w-full max-w-[360px] lg:me-0 lg:ms-auto">
          <HeroIllustration />
        </div>
      </section>

      {/* Interactive Numbered Genetics Showcase */}
      {genetics && (
        <section className="py-16 sm:py-24">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="mb-3 flex flex-wrap items-center gap-2.5">
                <Badge variant="active">{labels.status.active}</Badge>
                <span className="font-mono text-xs uppercase tracking-widest text-gold">
                  {genetics.level} · {genetics.university}
                </span>
              </div>
              <h2 className="font-serif text-3xl font-semibold leading-tight text-ink sm:text-5xl">
                Inside {genetics.title}
              </h2>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-muted">
                {genetics.description} Select any lesson below to preview its résumé
                and jump straight into studying.
              </p>
            </div>
          </div>

          <LessonShowcase subject={genetics} lessons={geneticsLessons} />
        </section>
      )}

      {/* Calm Academic Bento Overview Strip */}
      <section className="border-t border-hairline py-16 sm:py-20">
        <div className="mb-10">
          <p className="mb-2 font-mono text-xs font-medium uppercase tracking-widest text-sage">
            Platform Snapshot
          </p>
          <h2 className="font-serif text-3xl font-semibold text-ink sm:text-4xl">
            Built for the LMD Path
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <div className="flex flex-col justify-between rounded-[8px] border border-hairline bg-surface p-7">
            <p className="font-mono text-5xl font-medium tracking-tight text-ink">
              {String(allLevels.length).padStart(2, '0')}
            </p>
            <div className="mt-8">
              <h3 className="text-base font-semibold text-ink">
                Study Levels Mapped
              </h3>
              <p className="mt-1 text-sm text-ink-muted">
                L1, L2, L3, Master 1 &amp; Master 2 — focused on L2 Licence now.
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-[8px] border border-forest/40 bg-sage-tint p-7">
            <p className="font-mono text-5xl font-medium tracking-tight text-forest">
              {String(geneticsLessons.length).padStart(2, '0')}
            </p>
            <div className="mt-8">
              <h3 className="text-base font-semibold text-ink">
                Core Genetics Lessons
              </h3>
              <p className="mt-1 text-sm text-ink-muted">
                Structured résumés, diagram slots, video placeholders &amp; quizzes.
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-[8px] border border-gold/40 bg-gold-tint p-7">
            <p className="font-mono text-5xl font-medium tracking-tight text-gold">
              {String(geneticsResources.length).padStart(2, '0')}
            </p>
            <div className="mt-8">
              <h3 className="text-base font-semibold text-ink">
                TD / TP Sheets Ready
              </h3>
              <p className="mt-1 text-sm text-ink-muted">
                Filterable tutorial sets, lab protocols &amp; worked corrections.
              </p>
            </div>
          </div>
        </div>
      </section>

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
              Video Lessons &amp; Diagrams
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
              TD &amp; TP Resource Hub
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Direct access to Travaux Dirigés, lab protocols (TP), and worked
              corrections in one filterable index.
            </p>
          </div>
        </div>

        <div className="mt-10">
          <Link
            to="/courses"
            className="inline-flex items-center gap-2 rounded-full border border-hairline bg-surface px-6 py-2.5 text-sm font-medium text-ink transition-colors duration-150 hover:border-forest hover:text-forest"
          >
            All Courses &amp; Levels
            <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </MainLayout>
  );
}
