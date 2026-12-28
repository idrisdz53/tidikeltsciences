const VARIANT_STYLES = {
  active: 'bg-sage-tint text-forest border-sage/30',
  soon: 'bg-subtle text-ink-muted border-hairline',
  td: 'bg-sage-tint text-forest border-sage/30',
  tp: 'bg-gold-tint text-gold border-gold/30',
  neutral: 'bg-surface text-ink-muted border-hairline',
};

export function Badge({ variant = 'neutral', children, className = '' }) {
  return (
    <span
      className={`inline-flex items-center rounded-[6px] border px-2.5 py-0.5 font-mono text-xs font-medium uppercase tracking-wider ${
        VARIANT_STYLES[variant] || VARIANT_STYLES.neutral
      } ${className}`}
    >
      {children}
    </span>
  );
}
