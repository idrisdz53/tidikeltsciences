import { Image as ImageIcon } from 'lucide-react';

export function DiagramFigure({ figureNumber, title, caption, imageSrc }) {
  return (
    <figure className="my-8 rounded-[8px] border border-hairline bg-surface p-5 sm:p-6">
      <div className="mb-3 flex items-baseline justify-between gap-2 border-b border-hairline pb-2.5">
        <span className="font-mono text-xs font-medium uppercase tracking-wider text-sage">
          {figureNumber}
        </span>
        <span className="text-sm font-semibold text-ink">{title}</span>
      </div>

      {imageSrc ? (
        <img
          src={imageSrc}
          alt={`${figureNumber}: ${title}`}
          className="mx-auto max-h-[380px] w-auto rounded-[4px]"
        />
      ) : (
        <div className="flex min-h-[200px] flex-col items-center justify-center rounded-[6px] border border-dashed border-hairline bg-canvas p-6 text-center">
          <ImageIcon
            size={28}
            strokeWidth={1.5}
            className="mb-2 text-sage"
            aria-hidden="true"
          />
          <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
            Scientific Diagram Slot
          </p>
          <p className="mt-1 text-xs text-ink-muted">{title}</p>
        </div>
      )}

      {caption && (
        <figcaption className="mt-4 text-xs leading-relaxed text-ink-muted">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
