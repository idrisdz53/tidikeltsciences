import { MainLayout } from '@/layouts/MainLayout';
import { LessonSidebar } from '@/components/navigation/LessonSidebar';

export function LessonLayout({ subject, lessons, currentLesson, breadcrumbs, children }) {
  return (
    <MainLayout>
      {breadcrumbs}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[260px_1fr] lg:items-start">
        <LessonSidebar
          subject={subject}
          lessons={lessons}
          currentLesson={currentLesson}
        />
        <article className="min-w-0 max-w-[68ch]">{children}</article>
      </div>
    </MainLayout>
  );
}
