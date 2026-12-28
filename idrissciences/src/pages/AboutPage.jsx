import { Mail } from 'lucide-react';
import { MainLayout } from '@/layouts/MainLayout';

export function AboutPage() {
  return (
    <MainLayout>
      <article className="mx-auto max-w-[68ch]">
        <p className="mb-3 font-mono text-xs font-medium uppercase tracking-widest text-sage">
          About the Platform
        </p>
        <h1 className="font-serif text-3xl font-semibold text-ink sm:text-4xl">
          About idrissciences.com
        </h1>

        <div className="mt-8 space-y-8 text-[17px] leading-[1.7] text-ink">
          <section>
            <h2 className="font-serif text-2xl font-semibold text-ink">
              The Mission
            </h2>
            <p className="mt-3 text-ink-muted">
              idrissciences.com is an independent educational platform created to give
              biology students—starting with USTHB in Algeria—a calm, structured place
              to revise lectures, review scientific diagrams, and practice TDs and TPs
              without hunting through scattered files.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-semibold text-ink">
              How Content Is Organized
            </h2>
            <p className="mt-3 text-ink-muted">
              Every module follows the university syllabus structure: Subject →
              Chapter → Lesson. Each lesson combines a concise written résumé, a video
              explanation slot, a downloadable PDF, and a self-check exercise.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-semibold text-ink">
              Platform Roadmap
            </h2>
            <ul className="mt-3 space-y-2.5 text-base text-ink-muted">
              <li>
                <strong className="font-semibold text-forest">Version 1 (Now):</strong>{' '}
                Core Genetics curriculum (5 lessons) and TD/TP resources hub.
              </li>
              <li>
                <strong className="font-semibold text-ink">Version 2 (Planned):</strong>{' '}
                Additional L2 modules (Biophysics, Biochemistry, Cell Biology), English
                / French / Arabic switcher, student progress tracking, and an admin
                content dashboard.
              </li>
            </ul>
          </section>

          <section className="rounded-[8px] border border-hairline bg-surface p-6">
            <div className="flex items-center gap-2 text-forest">
              <Mail size={18} strokeWidth={1.75} aria-hidden="true" />
              <h2 className="font-serif text-xl font-semibold text-ink">
                Contact & Corrections
              </h2>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Spotted a typo in a genetic cross, want to suggest a USTHB module, or
              have feedback on the platform? Reach out directly:
            </p>
            <p className="mt-3 font-mono text-sm font-medium text-forest">
              contact@idrissciences.com
            </p>
          </section>
        </div>
      </article>
    </MainLayout>
  );
}
