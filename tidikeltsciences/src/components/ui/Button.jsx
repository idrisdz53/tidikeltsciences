import { Link } from 'react-router-dom';

const VARIANT_STYLES = {
  primary: 'bg-forest text-canvas border-forest hover:bg-forest-hover',
  secondary: 'bg-transparent text-forest border-forest hover:bg-sage-tint',
  subtle: 'bg-surface text-ink border-hairline hover:border-sage',
};

export function Button({
  to,
  href,
  variant = 'primary',
  children,
  className = '',
  ...props
}) {
  const baseClasses = `inline-flex items-center justify-center gap-2 rounded-[6px] border px-4 py-2.5 text-sm font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/40 disabled:opacity-50 disabled:cursor-not-allowed ${
    VARIANT_STYLES[variant] || VARIANT_STYLES.primary
  } ${className}`;

  if (to) {
    return (
      <Link to={to} className={baseClasses} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={baseClasses} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={baseClasses} {...props}>
      {children}
    </button>
  );
}
