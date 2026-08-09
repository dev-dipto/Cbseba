/**
 * Consistent section heading used across homepage/shop sections.
 * align: left | center
 */
export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  className = '',
}) {
  const alignment = align === 'center' ? 'text-center items-center' : 'text-left items-start'

  return (
    <div className={`flex flex-col gap-2 ${alignment} ${className}`}>
      {eyebrow && (
        <span className="text-xs font-semibold uppercase tracking-widest2 text-brand-gold">
          {eyebrow}
        </span>
      )}
      {title && (
        <h2 className="font-display text-2xl font-medium text-brand-text sm:text-3xl">
          {title}
        </h2>
      )}
      {subtitle && (
        <p className="max-w-2xl text-sm text-brand-muted sm:text-base">{subtitle}</p>
      )}
    </div>
  )
}
