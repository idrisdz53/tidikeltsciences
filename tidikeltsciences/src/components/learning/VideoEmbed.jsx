import { PlayCircle } from 'lucide-react';

export function VideoEmbed({ videoUrl, title }) {
  return (
    <section aria-label="Video explanation" className="my-8">
      <div className="aspect-video w-full overflow-hidden rounded-[8px] border border-hairline bg-subtle">
        {videoUrl ? (
          <iframe
            src={videoUrl}
            title={`Video explanation: ${title}`}
            className="h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center p-6 text-center">
            <PlayCircle
              size={40}
              strokeWidth={1.5}
              className="mb-3 text-sage"
              aria-hidden="true"
            />
            <p className="font-serif text-base font-semibold text-ink">
              Video Lesson Placeholder
            </p>
            <p className="mt-1 max-w-md text-xs text-ink-muted">
              Recorded explanation for <span className="font-medium">{title}</span> will
              be embedded here once uploaded.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
