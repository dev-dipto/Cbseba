import { forwardRef } from 'react'

/**
 * Reusable text Input with optional label and helper/error text.
 */
const Input = forwardRef(function Input(
  { label, id, error, helperText, className = '', containerClassName = '', ...props },
  ref
) {
  return (
    <div className={containerClassName}>
      {label && (
        <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-brand-charcoal">
          {label}
        </label>
      )}
      <input
        id={id}
        ref={ref}
        className={`w-full rounded border bg-white px-4 py-2.5 text-sm text-brand-text
          placeholder:text-brand-muted transition-colors duration-200
          focus:border-brand-forest focus:outline-none
          ${error ? 'border-red-400' : 'border-brand-border'} ${className}`}
        {...props}
      />
      {error ? (
        <p className="mt-1.5 text-xs text-red-500">{error}</p>
      ) : helperText ? (
        <p className="mt-1.5 text-xs text-brand-muted">{helperText}</p>
      ) : null}
    </div>
  )
})

export default Input
