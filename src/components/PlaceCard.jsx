// Carte d'un lieu dans la liste
import { MapPin, Phone, Globe, Heart, X, Wheelchair } from 'lucide-react'
import { useAppStore } from '../store/useAppStore'
import StarRating from './StarRating'
import clsx from 'clsx'
import { CATEGORIES } from '../constants/categories'

export default function PlaceCard({ place, isSelected, rank, onSelect, showRemove, onRemove }) {
  const { addFavorite, removeFavorite, isFavorite, setSelectedPlace, selectedCategory } = useAppStore()
  const fav = isFavorite(place.id)

  const category = selectedCategory || CATEGORIES.find((c) => c.id === place.categoryId)

  const toggleFav = (e) => {
    e.stopPropagation()
    fav ? removeFavorite(place.id) : addFavorite({ ...place, categoryId: selectedCategory?.id })
  }

  const handleClick = () => {
    setSelectedPlace(place)
    if (onSelect) onSelect(place)
  }

  const wheelchairInfo = {
    yes: { emoji: '♿', label: 'Accessible PMR', color: '#22c55e' },
    limited: { emoji: '♿', label: 'Accès PMR limité', color: '#f97316' },
  }[place.wheelchair]

  return (
    <article
      onClick={handleClick}
      onKeyDown={(e) => e.key === 'Enter' && handleClick()}
      tabIndex={0}
      role="button"
      aria-label={`${place.name}, ${place.distanceFormatted}${fav ? ', dans vos favoris' : ''}`}
      aria-pressed={isSelected}
      className={clsx(
        'group relative flex gap-3 p-3 rounded-2xl cursor-pointer transition-all duration-200 outline-none',
        isSelected
          ? 'bg-primary-50 dark:bg-primary-900/20 ring-2 ring-primary-500/50'
          : 'hover:bg-surface-50 dark:hover:bg-surface-800/50',
        'focus-visible:ring-2 focus-visible:ring-primary-500'
      )}
    >
      {/* Rang */}
      {rank && (
        <span
          className="absolute top-2 left-2 text-xs font-bold text-surface-400"
          aria-hidden="true"
        >
          #{rank}
        </span>
      )}

      {/* Icône catégorie */}
      <div
        className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center text-xl"
        style={{ background: category?.bgColor || '#f1f5f9' }}
        aria-hidden="true"
      >
        {category?.emoji || '📍'}
      </div>

      {/* Contenu */}
      <div className="flex-1 min-w-0">
        {/* Nom */}
        <h3 className="font-semibold text-surface-900 dark:text-surface-100 text-sm leading-tight truncate">
          {place.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mt-0.5">
          <StarRating rating={place.rating} size="sm" />
          <span className="text-xs text-surface-500">({place.reviewCount})</span>
        </div>

        {/* Distance et adresse */}
        <div className="flex items-center gap-1 mt-1 text-xs text-surface-500">
          <MapPin size={11} className="text-primary-400 flex-shrink-0" aria-hidden="true" />
          <span className="font-medium text-primary-600">{place.distanceFormatted}</span>
          {place.address && (
            <>
              <span className="text-surface-300">·</span>
              <span className="truncate">{place.address}</span>
            </>
          )}
        </div>

        {/* Badge accessibilité */}
        {wheelchairInfo && (
          <div
            className="inline-flex items-center gap-1 mt-1 text-xs font-medium px-1.5 py-0.5 rounded-md"
            style={{ color: wheelchairInfo.color, background: `${wheelchairInfo.color}18` }}
            aria-label={wheelchairInfo.label}
          >
            <span aria-hidden="true">{wheelchairInfo.emoji}</span>
            <span>{wheelchairInfo.label}</span>
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex flex-col items-end gap-1 flex-shrink-0">
        {showRemove ? (
          <button
            onClick={(e) => { e.stopPropagation(); onRemove?.() }}
            aria-label={`Retirer ${place.name} des favoris`}
            className="w-7 h-7 rounded-full bg-surface-100 hover:bg-red-100 text-surface-400 hover:text-red-500 flex items-center justify-center transition-all"
          >
            <X size={14} aria-hidden="true" />
          </button>
        ) : (
          <button
            onClick={toggleFav}
            aria-label={fav ? `Retirer ${place.name} des favoris` : `Ajouter ${place.name} aux favoris`}
            aria-pressed={fav}
            className={clsx(
              'w-7 h-7 rounded-full flex items-center justify-center transition-all',
              fav ? 'bg-red-50 text-red-500' : 'bg-surface-100 text-surface-300 hover:text-red-400 opacity-0 group-hover:opacity-100'
            )}
          >
            <Heart size={14} fill={fav ? 'currentColor' : 'none'} aria-hidden="true" />
          </button>
        )}

        {place.website && (
          <a
            href={place.website}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            aria-label={`Site web de ${place.name} (nouvelle fenêtre)`}
            className="w-7 h-7 rounded-full bg-surface-100 text-surface-400 hover:text-primary-500 flex items-center justify-center transition-all opacity-0 group-hover:opacity-100"
          >
            <Globe size={12} aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  )
}
