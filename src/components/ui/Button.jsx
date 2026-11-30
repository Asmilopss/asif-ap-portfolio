const VARIANTS = {
  primary:
    'bg-[#252A2C] text-[#F5F1E9] border border-[#252A2C] hover:bg-[#383F42] hover:border-[#383F42] shadow-[0_1px_2px_rgba(37,42,44,0.08)] hover:shadow-[0_4px_12px_rgba(37,42,44,0.12)]',
  secondary:
    'bg-transparent text-[#252A2C] border border-[#252A2C]/30 hover:border-[#A66D4F] hover:bg-[#E9E1D5]/55',
};

/**
 * Modern pill-shaped button with restrained hover lift, clear focus ring,
 * and smooth directional motion for nested arrows.
 */
export default function Button({
  children,
  href,
  variant = 'primary',
  className = '',
  ...props
}) {
  const baseClasses =
  'group inline-flex min-h-[44px] touch-manipulation items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium tracking-[0.01em] transition-all duration-200 ease-out motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0 motion-safe:active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A66D4F]';
  const combined = `${baseClasses} ${VARIANTS[variant] || VARIANTS.primary} ${className}`;

  if (href) {
    const isExternal = href.startsWith('http://') || href.startsWith('https://');
    return (
      <a
        href={href}
        {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        className={combined}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={combined} {...props}>
      {children}
    </button>
  );
}
