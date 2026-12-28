import { MainLayout } from '@/layouts/MainLayout';
import { Button } from '@/components/ui/Button';

export function NotFoundPage() {
  return (
    <MainLayout>
      <div className="mx-auto max-w-lg py-16 text-center">
        <p className="font-mono text-xs uppercase tracking-widest text-sage">
          Error 404
        </p>
        <h1 className="mt-2 font-serif text-3xl font-semibold text-ink">
          Page Not Found
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-ink-muted">
          The course, lesson, or resource you requested does not exist yet or may have
          moved.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Button to="/" variant="primary">
            Back to Home
          </Button>
          <Button to="/courses" variant="secondary">
            Browse Courses
          </Button>
        </div>
      </div>
    </MainLayout>
  );
}
