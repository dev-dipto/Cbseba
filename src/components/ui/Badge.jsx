const VARIANTS = {
  forest: 'bg-brand-forest text-white',
  gold: 'bg-brand-gold text-brand-forestDark',
  outline: 'border border-brand-forest text-brand-forest bg-transparent',
  neutral: 'bg-brand-ivory text-brand-charcoal border border-brand-border',
  sale: 'bg-red-600 text-white',
}

/**
 * Small pill/tag used for statuses like "New", "Sale", "Wholesale".
 * variant: forest | gold | outline | neutral | sale
 */
export default function Badge({ variant = 'neutral', className = '', children }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold
        uppercase tracking-wide ${VARIANTS[variant]} ${className}`}
    >
      {children}
    </span>
  )
}
