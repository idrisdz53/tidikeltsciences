import {
  Activity,
  ArrowRight,
  BookOpen,
  Dna,
  FileText,
  FlaskConical,
  Microscope,
  PlayCircle,
} from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { labels } from '@/data/labels';

const SUBJECT_ICONS = {
  genetics: Dna,
  biophysics: Activity,
  biochemistry: FlaskConical,
  'cell-biology': Microscope,
};

const ACTIVE_FORMATS = [
  { key: 'cours', label: 'Cours', Icon: BookOpen },
  { key: 'td', label: 'TD', Icon: FileText },
  { key: 'tp', label: 'TP', Icon: FlaskConical },
  { key: 'video', label: 'Video', Icon: PlayCircle },
];

function getCompactLevel(level = '', university = '') {
  const shortLevel = level.split(' ').slice(0, 1).join('') || level;
  if (level.includes('/')) {
    const match = level.match(/L\d\s*\/\s*L\d/);
    return match
      ? `${match[0].replace(/\s+/g, '')}${university ? ` · ${university}` : ''}`
      : `${level}${university ? ` · ${university}` : ''}`;
  }
  return `${shortLevel}${university ? ` · ${university}` : ''}`;
}

export function SubjectCard({ subject }) {
  const isActive = subject.status === 'active';
  const CoverIcon = SUBJECT_ICONS[subject.slug] || BookOpen;
  const compactLevel = getCompactLevel(subject.level, subject.university);

  return (
    <article
      className={`flex flex-col overflow-hidden rounded-[8px] border border-hairline bg-surface transition-colors duration-150 md:flex-row md:items-stretch ${
        isActive ? 'hover:border-sage' : 'opacity-85'
      }`}
    >
      {/* Start Zone: Academic Cover Block */}
      <div
        className={`flex shrink-0 flex-row items-center justify-between gap-3 border-b border-hairline px-5 py-4 md:w-[156px] md:flex-col md:justify-center md:border-b-0 md:border-e md:py-6 md:text-center ${
          isActive
            ? 'bg-forest text-canvas'
            : 'bg-subtle text-ink-muted'
        }`}
      >
        <CoverIcon
          size={30}
          strokeWidth={1.5}
          aria-hidden="true"
          className={isActive ? 'text-canvas' : 'text-sage'}
        />
        <div className="flex flex-col md:items-center">
          <span
            className={`font-mono text-[11px] font-medium uppercase tracking-wider ${
              isActive ? 'text-canvas/85' : 'text-ink-muted'
            }`}
          >
            {compactLevel}
          </span>
          {subject.level && (
            <span
              className={`mt-0.5 hidden font-mono text-[10px] uppercase tracking-wider md:block ${
                isActive ? 'text-sage-tint/80' : 'text-ink-muted/80'
              }`}
            >
              {isActive ? 'Module Active' : 'Planned'}
            </span>
          )}
        </div>
      </div>

      {/* Middle Zone: Editorial Details */}
      <div className="flex min-w-0 flex-1 flex-col justify-center p-5 sm:p-6">
        <div className="mb-2.5 flex flex-wrap items-center gap-2.5">
          <Badge variant={isActive ? 'active' : 'soon'}>
            {isActive ? labels.status.active : labels.status.comingSoon}
          </Badge>
          {subject.frenchTitle && (
            <span className="text-xs font-medium text-sage">
              {subject.frenchTitle}
            </span>
          )}
        </div>

        <h3 className="font-serif text-xl font-semibold text-ink sm:text-2xl">
          {subject.title}
        </h3>

        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-muted">
          {subject.description}
        </p>

        {/* Format Pills & Counts */}
        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2.5">
          {isActive ? (
            <>
              <div className="flex flex-wrap items-center gap-1.5">
                {ACTIVE_FORMATS.map(({ key, label, Icon }) => (
                  <span
                    key={key}
                    className="inline-flex items-center gap-1 rounded-[6px] border border-hairline bg-canvas px-2 py-0.5 font-mono text-[11px] text-ink-muted"
                  >
                    <Icon size={11} strokeWidth={1.75} className="text-sage" aria-hidden="true" />
                    {label}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-3 font-mono text-xs text-ink-muted">
                <span>{subject.lessonCount} Lessons</span>
                <span aria-hidden="true" className="text-hairline">
                  ·
                </span>
                <span>{subject.tdTpCount} TD/TP</span>
              </div>
            </>
          ) : (
            <span className="rounded-[6px] border border-hairline bg-canvas px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
              Cours · TD · TP · Video (Planned)
            </span>
          )}
        </div>
      </div>

      {/* End Zone: Primary Action */}
      <div className="flex shrink-0 items-center border-t border-hairline px-5 py-4 md:w-[196px] md:justify-center md:border-s md:border-t-0 md:p-6">
        {isActive ? (
          <Button
            to={`/courses/${subject.slug}`}
            variant="primary"
            className="w-full md:w-auto"
          >
            {labels.actions.startStudying}
            <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
          </Button>
        ) : (
          <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
            {labels.status.comingSoon}
          </p>
        )}
      </div>
    </article>
  );
}
