/**
 * Circular/square icon-only button used in header, cards, etc.
 * Always pass a `label` for accessibility (used as aria-label).
 */
export default function IconButton({
  as: Component = 'button',
  label,
  className = '',
  children,
  badge,
  ...props
}) {
  const typeProp = Component === 'button' ? { type: 'button' } : {}

  return (
    <Component
      aria-label={label}
      className={`relative inline-flex h-10 w-10 items-center justify-center rounded-full
        text-brand-charcoal transition-colors duration-200 hover:bg-brand-forest/5
        hover:text-brand-forest ${className}`}
      {...typeProp}
      {...props}
    >
      {children}
      {badge != null && badge !== 0 && (
        <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center
          rounded-full bg-brand-gold px-1 text-[10px] font-semibold leading-none text-brand-forestDark">
          {badge}
        </span>
      )}
    </Component>
  )
}
