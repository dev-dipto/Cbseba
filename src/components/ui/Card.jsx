/**
 * Generic surface card used for products, content blocks, etc.
 * hoverable: adds a subtle lift + shadow transition on hover.
 */
export default function Card({ as: Component = 'div', hoverable = false, className = '', children }) {
  return (
    <Component
      className={`rounded-lg border border-brand-border bg-white shadow-soft
        ${hoverable ? 'transition-shadow duration-200 hover:shadow-lifted' : ''} ${className}`}
    >
      {children}
    </Component>
  )
}
