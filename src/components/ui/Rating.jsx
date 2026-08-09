import { StarIcon } from './Icons.jsx'

/**
 * Star rating display. Read-only (product cards, reviews summary).
 * value: number 0-5 (supports halves, rendered as filled for now for simplicity)
 * count: optional review count shown after the stars
 */
export default function Rating({ value = 0, count, size = 16, className = '' }) {
  const stars = [1, 2, 3, 4, 5]

  return (
    <div className={`flex items-center gap-1 ${className}`} aria-label={`Rated ${value} out of 5`}>
      <div className="flex items-center gap-0.5 text-brand-gold">
        {stars.map((star) => (
          <StarIcon
            key={star}
            filled={star <= Math.round(value)}
            style={{ width: size, height: size }}
          />
        ))}
      </div>
      {count != null && (
        <span className="text-xs text-brand-muted">({count})</span>
      )}
    </div>
  )
}
