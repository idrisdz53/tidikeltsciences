import { useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Clock, Download } from 'lucide-react';
import { LessonLayout } from '@/layouts/LessonLayout';
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs';
import { Button } from '@/components/ui/Button';
import { Callout } from '@/components/ui/Callout';
import { VideoEmbed } from '@/components/learning/VideoEmbed';
import { DiagramFigure } from '@/components/learning/DiagramFigure';
import { PracticeQuiz } from '@/components/learning/PracticeQuiz';
import {
  getLessonBySlug,
  getLessonsBySubject,
  getSubjectBySlug,
} from '@/services/contentService';
import { labels } from '@/data/labels';
import { NotFoundPage } from '@/pages/NotFoundPage';

export function LessonPage() {
  const { subjectSlug, lessonSlug } = useParams();
  const subject = getSubjectBySlug(subjectSlug);
  const lessons = getLessonsBySubject(subjectSlug);
  const result = getLessonBySlug(subjectSlug, lessonSlug);

  if (!subject || !result) {
    return <NotFoundPage />;
  }

  const { lesson, prevLesson, nextLesson } = result;

  return (
    <LessonLayout
      subject={subject}
      lessons={lessons}
      currentLesson={lesson}
      breadcrumbs={
        <Breadcrumbs
          items={[
            { label: 'Courses', to: '/courses' },
            { label: subject.title, to: `/courses/${subject.slug}` },
            { label: lesson.title },
          ]}
        />
      }
    >
      {/* Lesson Header */}
      <header className="border-b border-hairline pb-6">
        <p className="font-mono text-xs font-medium uppercase tracking-widest text-sage">
          {lesson.chapterLabel} · Lesson {String(lesson.order).padStart(2, '0')}
        </p>
        <h1 className="mt-2 font-serif text-3xl font-semibold text-ink sm:text-4xl">
          {lesson.title}
        </h1>
        {lesson.frenchTitle && (
          <p className="mt-1 text-sm font-medium text-sage">{lesson.frenchTitle}</p>
        )}

        <p className="mt-4 text-base leading-relaxed text-ink-muted">
          {lesson.summary}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <Button
            href={lesson.pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="secondary"
          >
            <Download size={15} strokeWidth={1.75} />
            {labels.actions.downloadPdf}
          </Button>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted">
            <Clock size={14} strokeWidth={1.75} aria-hidden="true" />
            {lesson.readTime} read
          </span>
        </div>
      </header>

      {/* Video Explanation */}
      <VideoEmbed videoUrl={lesson.videoUrl} title={lesson.title} />

      {/* Written Summary Sections */}
      <div className="space-y-8">
        {lesson.sections.map((section) => (
          <section key={section.id} id={section.id} className="scroll-mt-24">
            <h2 className="font-serif text-2xl font-semibold text-ink">
              {section.heading}
            </h2>
            <div className="mt-3 space-y-4 text-[17px] leading-[1.7] text-ink">
              {section.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* Callout Box (Definition or Exam Tip) */}
      {lesson.callout && (
        <Callout type={lesson.callout.type} title={lesson.callout.title}>
          {lesson.callout.content}
        </Callout>
      )}

      {/* Scientific Diagram */}
      {lesson.diagram && (
        <DiagramFigure
          figureNumber={lesson.diagram.figureNumber}
          title={lesson.diagram.title}
          caption={lesson.diagram.caption}
          imageSrc={lesson.diagram.imageSrc}
        />
      )}

      {/* Practice Quiz (key resets state when switching lessons) */}
      <PracticeQuiz key={lesson.id} questions={lesson.quiz} />

      {/* Previous / Next Lesson Navigation */}
      <nav
        aria-label="Lesson pagination"
        className="mt-12 flex flex-col justify-between gap-4 border-t border-hairline pt-8 sm:flex-row"
      >
        <div>
          {prevLesson && (
            <Button
              to={`/courses/${subject.slug}/${prevLesson.slug}`}
              variant="subtle"
            >
              <ArrowLeft size={15} strokeWidth={1.75} />
              Prev: {prevLesson.title}
            </Button>
          )}
        </div>
        <div>
          {nextLesson && (
            <Button
              to={`/courses/${subject.slug}/${nextLesson.slug}`}
              variant="primary"
            >
              Next: {nextLesson.title}
              <ArrowRight size={15} strokeWidth={1.75} />
            </Button>
          )}
        </div>
      </nav>
    </LessonLayout>
  );
}
