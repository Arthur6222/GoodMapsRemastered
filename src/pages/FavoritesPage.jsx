// Page des favoris
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import PlaceCard from '../components/PlaceCard'
import { useAppStore } from '../store/useAppStore'
import { Heart, ArrowLeft, MapPin } from 'lucide-react'

export default function FavoritesPage() {
  const { favorites, removeFavorite } = useAppStore()

  return (
    <div className="min-h-screen bg-surface-50 dark:bg-surface-950">
      <Navbar />

      <main id="main-content" className="pt-16 max-w-2xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <Link
            to="/"
            aria-label="Retour à la carte"
            className="w-10 h-10 rounded-xl bg-white dark:bg-surface-800 shadow-card flex items-center justify-center text-surface-500 hover:text-primary-600 transition-colors"
          >
            <ArrowLeft size={20} aria-hidden="true" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-2xl text-surface-900 dark:text-surface-100">
              Mes Favoris
            </h1>
            <p className="text-sm text-surface-500">
              {favorites.length} lieu{favorites.length !== 1 ? 'x' : ''} sauvegardé{favorites.length !== 1 ? 's' : ''}
            </p>
          </div>
        </div>

        {favorites.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-20 h-20 rounded-full bg-red-50 flex items-center justify-center mx-auto mb-4">
              <Heart size={32} className="text-red-300" aria-hidden="true" />
            </div>
            <h2 className="font-semibold text-surface-800 dark:text-surface-200 mb-2">
              Aucun favori pour l'instant
            </h2>
            <p className="text-sm text-surface-500 mb-6">
              Explorez la carte et ajoutez des lieux à vos favoris en cliquant sur ♥
            </p>
            <Link
              to="/"
              className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-xl font-semibold text-sm transition-colors shadow-pill"
            >
              <MapPin size={16} aria-hidden="true" />
              Explorer la carte
            </Link>
          </div>
        ) : (
          <ul
            className="space-y-3"
            role="list"
            aria-label={`Liste de ${favorites.length} favoris`}
          >
            {favorites.map((place) => (
              <li key={place.id} className="bg-white dark:bg-surface-800 rounded-2xl shadow-card overflow-hidden">
                <PlaceCard
                  place={place}
                  showRemove
                  onRemove={() => removeFavorite(place.id)}
                  onSelect={() => {}}
                />
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  )
}
