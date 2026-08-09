/**
 * Consistent max-width + horizontal padding wrapper used across the app.
 */
export default function Container({ as: Component = 'div', className = '', children }) {
  return (
    <Component className={`mx-auto w-full max-w-container px-4 sm:px-6 lg:px-8 ${className}`}>
      {children}
    </Component>
  )
}
