// Panneau latéral avec liste des résultats
import { useState } from 'react'
import {
  SlidersHorizontal,
  MapPin,
  Loader2,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  Heart,
  Clock,
  Filter,
  X,
} from 'lucide-react'
import { useAppStore } from '../store/useAppStore'
import PlaceCard from './PlaceCard'
import CategoryChips from './CategoryChips'
import RadiusSlider from './RadiusSlider'
import FilterPanel from './FilterPanel'
import clsx from 'clsx'

export default function Sidebar({ onPlaceSelect }) {
  const {
    places,
    isLoading,
    error,
    sidebarOpen,
    setSidebarOpen,
    selectedCategory,
    activeTab,
    setActiveTab,
    favorites,
    searchHistory,
    userLocation,
    selectedPlace,
  } = useAppStore()

  const [showFilters, setShowFilters] = useState(false)

  const tabs = [
    { id: 'results', label: `Résultats${places.length ? ` (${places.length})` : ''}`, shortLabel: 'Lieux' },
    { id: 'favorites', label: `Favoris (${favorites.length})`, shortLabel: `♥ ${favorites.length}` },
  ]

  return (
    <>
      {/* Bouton toggle sidebar - visible quand fermée */}
      {!sidebarOpen && (
        <button
          onClick={() => setSidebarOpen(true)}
          aria-label="Ouvrir le panneau des résultats"
          className="absolute left-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 bg-white dark:bg-surface-800 rounded-full shadow-lg flex items-center justify-center text-surface-600 hover:text-primary-600 transition-colors"
        >
          <ChevronRight size={20} aria-hidden="true" />
        </button>
      )}

      {/* Sidebar */}
      <aside
        aria-label="Panneau des résultats"
        className={clsx(
          'flex flex-col bg-white dark:bg-surface-900 border-r border-surface-200 dark:border-surface-700 transition-all duration-300 overflow-hidden z-20 relative',
          sidebarOpen ? 'w-[380px] min-w-[380px]' : 'w-0 min-w-0'
        )}
      >
        {sidebarOpen && (
          <>
            {/* Header du panneau */}
            <div className="flex-shrink-0 border-b border-surface-100 dark:border-surface-800">
              <div className="flex items-center justify-between p-4 pb-0">
                {/* Tabs */}
                <div
                  className="flex gap-1 bg-surface-100 dark:bg-surface-800 rounded-xl p-1"
                  role="tablist"
                  aria-label="Onglets de navigation"
                >
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      role="tab"
                      aria-selected={activeTab === tab.id}
                      aria-controls={`panel-${tab.id}`}
                      onClick={() => setActiveTab(tab.id)}
                      className={clsx(
                        'px-3 py-1.5 rounded-lg text-sm font-medium transition-all',
                        activeTab === tab.id
                          ? 'bg-white dark:bg-surface-700 text-primary-600 dark:text-primary-400 shadow-card'
                          : 'text-surface-500 hover:text-surface-700'
                      )}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-1">
                  {/* Bouton filtres */}
                  {activeTab === 'results' && (
                    <button
                      onClick={() => setShowFilters(!showFilters)}
                      aria-label="Ouvrir les filtres"
                      aria-expanded={showFilters}
                      className={clsx(
                        'w-8 h-8 rounded-xl flex items-center justify-center transition-all',
                        showFilters
                          ? 'bg-primary-100 text-primary-600'
                          : 'text-surface-400 hover:bg-surface-100'
                      )}
                    >
                      <SlidersHorizontal size={16} aria-hidden="true" />
                    </button>
                  )}

                  {/* Bouton fermer */}
                  <button
                    onClick={() => setSidebarOpen(false)}
                    aria-label="Fermer le panneau"
                    className="w-8 h-8 rounded-xl flex items-center justify-center text-surface-400 hover:bg-surface-100 transition-colors"
                  >
                    <ChevronLeft size={18} aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Chips des catégories */}
              {activeTab === 'results' && (
                <div className="pb-3">
                  <CategoryChips />
                </div>
              )}

              {/* Slider de rayon */}
              {activeTab === 'results' && (
                <div className="px-4 pb-3">
                  <RadiusSlider />
                </div>
              )}

              {/* Filtres avancés */}
              {showFilters && activeTab === 'results' && (
                <div className="px-4 pb-3 border-t border-surface-100">
                  <FilterPanel />
                </div>
              )}
            </div>

            {/* Contenu */}
            <div
              id={`panel-${activeTab}`}
              role="tabpanel"
              aria-label={activeTab === 'results' ? 'Résultats de recherche' : 'Favoris'}
              className="flex-1 overflow-y-auto"
            >
              {activeTab === 'results' && (
                <ResultsList
                  places={places}
                  isLoading={isLoading}
                  error={error}
                  selectedPlace={selectedPlace}
                  userLocation={userLocation}
                  selectedCategory={selectedCategory}
                  onSelect={onPlaceSelect}
                />
              )}
              {activeTab === 'favorites' && (
                <FavoritesList favorites={favorites} onSelect={onPlaceSelect} />
              )}
            </div>
          </>
        )}
      </aside>
    </>
  )
}

// ============ Sous-composants ============

function ResultsList({ places, isLoading, error, selectedPlace, userLocation, selectedCategory, onSelect }) {
  if (!userLocation) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-8 text-center">
        <div className="w-16 h-16 rounded-full bg-primary-50 flex items-center justify-center mb-4">
          <MapPin size={28} className="text-primary-500" aria-hidden="true" />
        </div>
        <h3 className="font-semibold text-surface-800 mb-1">Localisation requise</h3>
        <p className="text-sm text-surface-500">
          Autorisez l'accès à votre position pour découvrir les lieux autour de vous.
        </p>
      </div>
    )
  }

  if (!selectedCategory && !isLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-8 text-center">
        <div className="text-5xl mb-4" aria-hidden="true">🔍</div>
        <h3 className="font-semibold text-surface-800 mb-1">Prêt à explorer ?</h3>
        <p className="text-sm text-surface-500">
          Recherchez "restaurant", "parc", "cinéma" ou sélectionnez une catégorie ci-dessus.
        </p>
      </div>
    )
  }

  if (isLoading) {
    return (
      <div className="p-4 space-y-3" aria-busy="true" aria-label="Chargement des résultats">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="flex gap-3 p-3">
            <div className="skeleton w-12 h-12 rounded-xl flex-shrink-0" />
            <div className="flex-1 space-y-2">
              <div className="skeleton h-4 w-3/4" />
              <div className="skeleton h-3 w-1/2" />
              <div className="skeleton h-3 w-2/3" />
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-8 text-center" role="alert">
        <AlertCircle size={32} className="text-red-400 mb-3" aria-hidden="true" />
        <h3 className="font-semibold text-surface-800 mb-1">Erreur de chargement</h3>
        <p className="text-sm text-surface-500">{error.message || 'Une erreur est survenue.'}</p>
      </div>
    )
  }

  if (places.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-8 text-center">
        <div className="text-5xl mb-4" aria-hidden="true">😕</div>
        <h3 className="font-semibold text-surface-800 mb-1">Aucun résultat</h3>
        <p className="text-sm text-surface-500">
          Essayez d'augmenter le rayon de recherche ou de changer de catégorie.
        </p>
      </div>
    )
  }

  return (
    <ul
      className="p-3 space-y-2"
      role="list"
      aria-label={`${places.length} résultats trouvés`}
    >
      {places.map((place, idx) => (
        <li key={place.id}>
          <PlaceCard
            place={place}
            isSelected={selectedPlace?.id === place.id}
            rank={idx + 1}
            onSelect={onSelect}
          />
        </li>
      ))}
    </ul>
  )
}

function FavoritesList({ favorites, onSelect }) {
  const { removeFavorite } = useAppStore()

  if (favorites.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-8 text-center">
        <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center mb-4">
          <Heart size={28} className="text-red-400" aria-hidden="true" />
        </div>
        <h3 className="font-semibold text-surface-800 mb-1">Aucun favori</h3>
        <p className="text-sm text-surface-500">
          Ajoutez des lieux à vos favoris en cliquant sur l'icône ♥ sur la carte ou dans la liste.
        </p>
      </div>
    )
  }

  return (
    <ul className="p-3 space-y-2" role="list" aria-label={`${favorites.length} favoris`}>
      {favorites.map((place) => (
        <li key={place.id}>
          <PlaceCard
            place={place}
            onSelect={onSelect}
            showRemove
            onRemove={() => removeFavorite(place.id)}
          />
        </li>
      ))}
    </ul>
  )
}
