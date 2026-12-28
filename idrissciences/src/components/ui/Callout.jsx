import { BookMarked, Lightbulb } from 'lucide-react';

export function Callout({ type = 'definition', title, children }) {
  const isExamTip = type === 'exam-tip';

  const containerStyle = isExamTip
    ? 'bg-gold-tint border-s-gold text-ink'
    : 'bg-sage-tint border-s-forest text-ink';

  const titleStyle = isExamTip ? 'text-gold' : 'text-forest';
  const Icon = isExamTip ? Lightbulb : BookMarked;

  return (
    <aside
      className={`my-8 rounded-e-[8px] border border-hairline border-s-[3px] p-5 ${containerStyle}`}
    >
      <div className={`mb-2 flex items-center gap-2 text-sm font-semibold ${titleStyle}`}>
        <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
        <span>{title}</span>
      </div>
      <div className="text-[15px] leading-relaxed text-ink">{children}</div>
    </aside>
  );
}
