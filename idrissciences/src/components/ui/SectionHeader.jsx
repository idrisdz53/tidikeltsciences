export function SectionHeader({ eyebrow, title, description, className = '' }) {
  return (
    <div className={`mb-8 ${className}`}>
      {eyebrow && (
        <p className="mb-2 font-mono text-xs font-medium uppercase tracking-widest text-sage">
          {eyebrow}
        </p>
      )}
      <h2 className="font-serif text-2xl font-semibold text-ink sm:text-3xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-muted">
          {description}
        </p>
      )}
    </div>
  );
}
