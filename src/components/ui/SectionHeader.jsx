/**
 * Consistent editorial section header with warm accent eyebrow and serif title.
 */
export default function SectionHeader({
  eyebrow,
  title,
  description,
  action,
  className = '',
}) {
  return (
    <div
      className={`flex flex-col gap-4 md:flex-row md:items-end md:justify-between ${className}`}
    >
      <div className="max-w-2xl">
        {eyebrow && (
            <p className="mb-3 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#A66D4F] sm:text-xs">
              {eyebrow}
            </p>
        )}
              <h2 className="font-editorial text-[28px] leading-[1.15] font-medium tracking-[-0.015em] text-[#252A2C] sm:text-[36px] lg:text-[40px]">
                {title}
              </h2>
              {description && (
                  <p className="mt-3 text-[15px] leading-[1.65] text-[#4F5557] sm:text-base">
                    {description}
                  </p>
        )}
                </div>
      {action && <div className="shrink-0">{action}</div>}
            </div>
            );
}
