// Composant d'étoiles pour le rating
import { Star } from 'lucide-react'
import clsx from 'clsx'

export default function StarRating({ rating, size = 'md', showValue = false }) {
  const sizes = { sm: 10, md: 14, lg: 18 }
  const starSize = sizes[size] || 14

  return (
    <div
      className="flex items-center gap-0.5"
      role="img"
      aria-label={`Note : ${rating} sur 5`}
    >
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={starSize}
          aria-hidden="true"
          className={clsx(
            star <= Math.floor(rating)
              ? 'text-amber-400 fill-amber-400'
              : star <= rating
              ? 'text-amber-300 fill-amber-200'
              : 'text-surface-300 fill-surface-100'
          )}
        />
      ))}
      {showValue && (
        <span className="ml-1 text-sm font-semibold text-surface-700">{rating.toFixed(1)}</span>
      )}
    </div>
  )
}
