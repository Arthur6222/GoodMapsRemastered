// Composant principal de l'application
import { useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import { useAppStore } from './store/useAppStore'
import { useAccessibility } from './hooks/useAccessibility'
import MapPage from './pages/MapPage'
import FavoritesPage from './pages/FavoritesPage'
import AccessibilityPage from './pages/AccessibilityPage'

export default function App() {
  const { theme } = useAppStore()
  const { } = useAccessibility()

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  return (
    <>
      {/* Annonceur pour les lecteurs d'écran */}
      <div
        id="sr-announcer"
        className="sr-only"
        aria-live="polite"
        aria-atomic="true"
      />
      {/* Skip link pour clavier */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:bg-primary-600 focus:text-white focus:px-4 focus:py-2 focus:rounded-lg focus:font-semibold"
      >
        Aller au contenu principal
      </a>

      <Routes>
        <Route path="/" element={<MapPage />} />
        <Route path="/favoris" element={<FavoritesPage />} />
        <Route path="/accessibilite" element={<AccessibilityPage />} />
      </Routes>
    </>
  )
}
