import { CheckCircle2, Download, FileText, FlaskConical } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { labels } from '@/data/labels';

export function ResourceRow({ resource }) {
  const isTp = resource.type === 'TP';
  const Icon = isTp ? FlaskConical : FileText;

  return (
    <div className="flex flex-col justify-between gap-4 border-b border-hairline py-5 last:border-b-0 sm:flex-row sm:items-center">
      <div className="min-w-0 flex-1">
        <div className="mb-2 flex flex-wrap items-center gap-2.5">
          <Badge variant={isTp ? 'tp' : 'td'}>
            <Icon size={12} strokeWidth={1.75} className="me-1" aria-hidden="true" />
            {resource.code}
          </Badge>
          <span className="font-mono text-xs text-ink-muted">
            {resource.subjectTitle}
          </span>
          {resource.hasCorrection && (
            <span className="inline-flex items-center gap-1 font-mono text-xs text-forest">
              <CheckCircle2 size={13} strokeWidth={1.75} aria-hidden="true" />
              Includes Correction
            </span>
          )}
        </div>

        <h3 className="text-base font-semibold text-ink">{resource.title}</h3>
        <p className="mt-1 text-sm text-ink-muted">{resource.description}</p>
      </div>

      <div className="flex shrink-0 flex-wrap items-center gap-2.5">
        <Button
          href={resource.sheetUrl}
          target="_blank"
          rel="noopener noreferrer"
          variant="subtle"
        >
          <Download size={14} strokeWidth={1.75} />
          {labels.actions.viewSheet}
        </Button>

        {resource.hasCorrection && resource.correctionUrl && (
          <Button
            href={resource.correctionUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="secondary"
          >
            <Download size={14} strokeWidth={1.75} />
            {labels.actions.viewCorrection}
          </Button>
        )}
      </div>
    </div>
  );
}
