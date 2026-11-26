// Barre de navigation principale
import { Link, useLocation } from 'react-router-dom'
import { Map, Heart, Accessibility, Moon, Sun, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { useAppStore } from '../store/useAppStore'
import clsx from 'clsx'

const navItems = [
  { path: '/', label: 'Carte', icon: Map, ariaLabel: 'Page carte' },
  { path: '/favoris', label: 'Favoris', icon: Heart, ariaLabel: 'Mes favoris' },
  { path: '/accessibilite', label: 'Accessibilité', icon: Accessibility, ariaLabel: 'Options d\'accessibilité' },
]

export default function Navbar() {
  const location = useLocation()
  const { theme, toggleTheme, favorites } = useAppStore()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header
      role="banner"
      className="fixed top-0 left-0 right-0 z-50 bg-white/95 dark:bg-surface-900/95 backdrop-blur-md border-b border-surface-200 dark:border-surface-700 shadow-sm"
    >
      <nav
        aria-label="Navigation principale"
        className="max-w-screen-2xl mx-auto px-4 h-16 flex items-center justify-between"
      >
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 font-display font-bold text-xl text-primary-600 dark:text-primary-400 focus-visible:outline-primary-500"
          aria-label="GoodMaps - Accueil"
        >
          <span className="w-8 h-8 bg-gradient-to-br from-primary-500 to-accent-500 rounded-xl flex items-center justify-center text-white text-sm font-black shadow-pill">
            G
          </span>
          <span>GoodMaps</span>
        </Link>

        {/* Navigation desktop */}
        <ul className="hidden md:flex items-center gap-1" role="list">
          {navItems.map(({ path, label, icon: Icon, ariaLabel }) => {
            const active = location.pathname === path
            return (
              <li key={path}>
                <Link
                  to={path}
                  aria-label={ariaLabel}
                  aria-current={active ? 'page' : undefined}
                  className={clsx(
                    'flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200',
                    active
                      ? 'bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300'
                      : 'text-surface-600 dark:text-surface-400 hover:bg-surface-100 dark:hover:bg-surface-800 hover:text-surface-900 dark:hover:text-surface-100'
                  )}
                >
                  <Icon size={18} aria-hidden="true" />
                  <span>{label}</span>
                  {path === '/favoris' && favorites.length > 0 && (
                    <span
                      className="bg-accent-500 text-white text-xs rounded-full px-1.5 py-0.5 min-w-[20px] text-center"
                      aria-label={`${favorites.length} favoris`}
                    >
                      {favorites.length}
                    </span>
                  )}
                </Link>
              </li>
            )
          })}
        </ul>

        {/* Actions droite */}
        <div className="flex items-center gap-2">
          {/* Thème */}
          <button
            onClick={toggleTheme}
            aria-label={theme === 'light' ? 'Activer le mode sombre' : 'Activer le mode clair'}
            className="w-9 h-9 rounded-xl flex items-center justify-center text-surface-500 dark:text-surface-400 hover:bg-surface-100 dark:hover:bg-surface-800 transition-colors"
          >
            {theme === 'light' ? <Moon size={18} aria-hidden="true" /> : <Sun size={18} aria-hidden="true" />}
          </button>

          {/* Menu mobile */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden w-9 h-9 rounded-xl flex items-center justify-center text-surface-500 hover:bg-surface-100 transition-colors"
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {/* Menu mobile déroulant */}
      {mobileOpen && (
        <div
          className="md:hidden border-t border-surface-200 dark:border-surface-700 bg-white dark:bg-surface-900 animate-fade-in"
          role="dialog"
          aria-label="Menu de navigation"
        >
          <ul className="p-4 flex flex-col gap-1" role="list">
            {navItems.map(({ path, label, icon: Icon }) => {
              const active = location.pathname === path
              return (
                <li key={path}>
                  <Link
                    to={path}
                    onClick={() => setMobileOpen(false)}
                    aria-current={active ? 'page' : undefined}
                    className={clsx(
                      'flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all',
                      active
                        ? 'bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300'
                        : 'text-surface-600 dark:text-surface-400'
                    )}
                  >
                    <Icon size={20} aria-hidden="true" />
                    <span>{label}</span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      )}
    </header>
  )
}
