// Page principale avec la carte
import { useRef, useCallback } from 'react'
import Navbar from '../components/Navbar'
import SearchBar from '../components/SearchBar'
import MapView from '../components/MapView'
import Sidebar from '../components/Sidebar'
import LocateButton from '../components/LocateButton'
import { usePlaces } from '../hooks/usePlaces'
import { useGeolocation } from '../hooks/useGeolocation'
import { useAppStore } from '../store/useAppStore'
import { MapPin, Loader2 } from 'lucide-react'

export default function MapPage() {
  const { handleSearch } = usePlaces()
  const { places, selectedCategory, userLocation } = useAppStore()
  const mapRef = useRef(null)

  const handlePlaceSelect = useCallback((place) => {
    // La carte se recentre automatiquement via le store
  }, [])

  return (
    <div className="flex flex-col h-screen bg-surface-50 dark:bg-surface-950">
      {/* Navbar */}
      <Navbar />

      {/* Contenu principal */}
      <main
        id="main-content"
        className="flex flex-1 overflow-hidden pt-16"
        aria-label="Application GoodMaps"
      >
        {/* Sidebar gauche */}
        <Sidebar onPlaceSelect={handlePlaceSelect} />

        {/* Zone carte */}
        <div className="relative flex-1 overflow-hidden">
          {/* Barre de recherche flottante */}
          <div className="absolute top-4 left-4 right-4 z-30 flex items-start gap-2">
            <SearchBar
              onSearch={handleSearch}
              className="flex-1 max-w-xl"
            />

            {/* Stats rapides */}
            {places.length > 0 && selectedCategory && (
              <div
                className="bg-white dark:bg-surface-800 rounded-2xl px-3 py-3 shadow-card text-sm font-semibold text-primary-600 whitespace-nowrap"
                aria-live="polite"
                aria-atomic="true"
              >
                {places.length} {selectedCategory.label.toLowerCase()}
              </div>
            )}
          </div>

          {/* Contrôles de carte (droite) */}
          <div className="absolute bottom-6 right-4 z-20 flex flex-col gap-2">
            <LocateButton />
          </div>

          {/* Badge accessibilité */}
          <div className="absolute bottom-6 left-4 z-20">
            <AccessibilityQuickToggle />
          </div>

          {/* La carte */}
          <MapView onPlaceSelect={handlePlaceSelect} />

          {/* Overlay de bienvenue si pas de position */}
          {!userLocation && <WelcomeOverlay />}
        </div>
      </main>
    </div>
  )
}

function AccessibilityQuickToggle() {
  const { filters, setFilter } = useAppStore()
  return (
    <button
      onClick={() => setFilter('wheelchair', !filters.wheelchair)}
      aria-label={
        filters.wheelchair
          ? 'Désactiver le filtre accessibilité PMR'
          : 'Activer le filtre accessibilité PMR'
      }
      aria-pressed={filters.wheelchair}
      className={`flex items-center gap-2 px-3 py-2 rounded-xl shadow-card text-sm font-medium transition-all ${
        filters.wheelchair
          ? 'bg-primary-600 text-white'
          : 'bg-white dark:bg-surface-800 text-surface-600 hover:text-primary-600'
      }`}
    >
      <span aria-hidden="true">♿</span>
      PMR
    </button>
  )
}

function WelcomeOverlay() {
  const { locate, isLocating } = useGeolocation()
  const { setUserLocation } = useAppStore()

  return (
    <div
      className="absolute inset-0 z-10 flex items-center justify-center bg-black/20 backdrop-blur-[2px]"
      aria-modal="true"
      role="dialog"
      aria-label="Bienvenue sur GoodMaps"
    >
      <div className="bg-white dark:bg-surface-800 rounded-3xl shadow-2xl p-8 max-w-sm mx-4 text-center animate-bounce-in">
        <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4 shadow-pill">
          🗺️
        </div>
        <h2 className="font-display font-bold text-xl text-surface-900 dark:text-surface-100 mb-2">
          Bienvenue sur GoodMaps
        </h2>
        <p className="text-sm text-surface-500 mb-6">
          Découvrez les meilleurs endroits autour de vous selon vos envies.
        </p>
        <div className="flex flex-col gap-2.5">
          <button
            onClick={() => locate(false)}
            disabled={isLocating}
            className="w-full flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-5 py-3 rounded-xl font-semibold text-sm transition-colors shadow-pill disabled:opacity-60"
          >
            {isLocating ? (
              <Loader2 size={18} className="animate-spin" aria-hidden="true" />
            ) : (
              <MapPin size={18} aria-hidden="true" />
            )}
            {isLocating ? 'Localisation en cours...' : 'Autoriser ma position'}
          </button>
          <button
            onClick={() => setUserLocation({ lat: 48.8566, lon: 2.3522 })}
            className="w-full px-5 py-2.5 rounded-xl text-sm font-medium text-surface-600 dark:text-surface-300 hover:bg-surface-100 dark:hover:bg-surface-700 transition-colors"
          >
            Explorer Paris par défaut
          </button>
        </div>
      </div>
    </div>
  )
}
