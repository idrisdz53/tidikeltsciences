import { ArrowRight, BookOpen, FileText } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { labels } from '@/data/labels';

export function SubjectCard({ subject }) {
  const isActive = subject.status === 'active';

  return (
    <article
      className={`flex flex-col justify-between rounded-[8px] border border-hairline bg-surface p-6 transition-colors duration-150 ${
        isActive ? 'hover:border-sage' : 'opacity-75'
      }`}
    >
      <div>
        <div className="mb-4 flex items-center justify-between gap-2">
          <Badge variant={isActive ? 'active' : 'soon'}>
            {isActive ? labels.status.active : labels.status.comingSoon}
          </Badge>
          <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">
            {subject.level}
          </span>
        </div>

        <h3 className="font-serif text-xl font-semibold text-ink">
          {subject.title}
        </h3>
        {subject.frenchTitle && (
          <p className="mt-0.5 text-xs font-medium text-sage">
            {subject.frenchTitle}
          </p>
        )}

        <p className="mt-3 text-sm leading-relaxed text-ink-muted">
          {subject.description}
        </p>
      </div>

      <div className="mt-6 border-t border-hairline pt-4">
        {isActive ? (
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4 font-mono text-xs text-ink-muted">
              <span className="inline-flex items-center gap-1.5">
                <BookOpen size={14} strokeWidth={1.75} className="text-sage" />
                {subject.lessonCount} Lessons
              </span>
              <span className="inline-flex items-center gap-1.5">
                <FileText size={14} strokeWidth={1.75} className="text-sage" />
                {subject.tdTpCount} TD/TP
              </span>
            </div>

            <Button to={`/courses/${subject.slug}`} variant="primary">
              {labels.actions.startStudying}
              <ArrowRight size={16} strokeWidth={1.75} />
            </Button>
          </div>
        ) : (
          <p className="font-mono text-xs text-ink-muted">
            Planned for upcoming release
          </p>
        )}
      </div>
    </article>
  );
}
