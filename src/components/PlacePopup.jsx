// Popup d'info dans la carte
import { Phone, Globe, MapPin, Clock, Heart, ExternalLink, Wheelchair } from 'lucide-react'
import { useAppStore } from '../store/useAppStore'
import clsx from 'clsx'
import StarRating from './StarRating'

export default function PlacePopup({ place, onClose }) {
  const { addFavorite, removeFavorite, isFavorite } = useAppStore()
  const fav = isFavorite(place.id)

  const toggleFav = (e) => {
    e.preventDefault()
    fav ? removeFavorite(place.id) : addFavorite(place)
  }

  const wheelchairLabel = {
    yes: { label: 'Accessible', color: '#22c55e' },
    limited: { label: 'Accès limité', color: '#f97316' },
    no: { label: 'Non accessible', color: '#ef4444' },
  }[place.wheelchair] || null

  return (
    <div className="p-3 min-w-[220px] max-w-[280px] font-sans">
      {/* En-tête */}
      <div className="flex items-start justify-between gap-2 mb-2">
        <h3 className="font-semibold text-surface-900 text-sm leading-tight line-clamp-2">
          {place.name}
        </h3>
        <button
          onClick={toggleFav}
          aria-label={fav ? 'Retirer des favoris' : 'Ajouter aux favoris'}
          className={clsx(
            'flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-all',
            fav ? 'bg-red-50 text-red-500' : 'bg-surface-100 text-surface-400 hover:text-red-400'
          )}
        >
          <Heart size={14} fill={fav ? 'currentColor' : 'none'} aria-hidden="true" />
        </button>
      </div>

      {/* Rating */}
      <div className="flex items-center gap-2 mb-2">
        <StarRating rating={place.rating} size="sm" />
        <span className="text-xs text-surface-500">({place.reviewCount} avis)</span>
      </div>

      {/* Distance */}
      <div className="flex items-center gap-1.5 text-xs text-surface-500 mb-2">
        <MapPin size={12} className="text-primary-500" aria-hidden="true" />
        <span>{place.distanceFormatted}</span>
        {place.address && (
          <>
            <span>·</span>
            <span className="truncate">{place.address}</span>
          </>
        )}
      </div>

      {/* Accessibilité wheelchair */}
      {wheelchairLabel && (
        <div
          className="flex items-center gap-1.5 text-xs font-medium mb-2 py-1 px-2 rounded-lg"
          style={{ background: `${wheelchairLabel.color}15`, color: wheelchairLabel.color }}
          role="status"
          aria-label={`Accessibilité PMR : ${wheelchairLabel.label}`}
        >
          <span aria-hidden="true">♿</span>
          {wheelchairLabel.label}
        </div>
      )}

      {/* Horaires */}
      {place.openingHours && (
        <div className="flex items-start gap-1.5 text-xs text-surface-500 mb-2">
          <Clock size={12} className="mt-0.5 flex-shrink-0" aria-hidden="true" />
          <span className="line-clamp-2">{place.openingHours}</span>
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center gap-2 mt-3 pt-2 border-t border-surface-100">
        {place.phone && (
          <a
            href={`tel:${place.phone}`}
            aria-label={`Appeler ${place.name}`}
            className="flex items-center gap-1 text-xs text-primary-600 hover:text-primary-700 font-medium"
          >
            <Phone size={12} aria-hidden="true" />
            Appeler
          </a>
        )}
        {place.website && (
          <a
            href={place.website}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visiter le site de ${place.name} (nouvelle fenêtre)`}
            className="flex items-center gap-1 text-xs text-primary-600 hover:text-primary-700 font-medium"
          >
            <Globe size={12} aria-hidden="true" />
            Site web
          </a>
        )}
        <a
          href={`https://www.openstreetmap.org/?mlat=${place.lat}&mlon=${place.lon}#map=18/${place.lat}/${place.lon}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Voir ${place.name} sur OpenStreetMap (nouvelle fenêtre)`}
          className="ml-auto flex items-center gap-1 text-xs text-surface-500 hover:text-surface-700"
        >
          <ExternalLink size={12} aria-hidden="true" />
        </a>
      </div>
    </div>
  )
}
