const VARIANTS = {
  primary: 'bg-brand-forest text-white hover:bg-brand-forestDark',
  gold: 'bg-brand-gold text-brand-forestDark hover:bg-brand-goldDark',
  outline: 'border border-brand-forest text-brand-forest hover:bg-brand-forest hover:text-white',
  ghost: 'text-brand-forest hover:bg-brand-forest/5',
  charcoal: 'bg-brand-charcoal text-white hover:bg-black',
}

const SIZES = {
  sm: 'text-xs px-3 py-2',
  md: 'text-sm px-5 py-2.5',
  lg: 'text-sm px-7 py-3.5',
}

/**
 * Reusable Button.
 * variant: primary | gold | outline | ghost | charcoal
 * size: sm | md | lg
 */
export default function Button({
  as: Component = 'button',
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}) {
  return (
    <Component
      className={`inline-flex items-center justify-center gap-2 rounded font-sans font-medium
        tracking-wide transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50
        ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
      {...props}
    >
      {children}
    </Component>
  )
}
