// Panneau de filtres avancés
import { useAppStore } from '../store/useAppStore'
import { SORT_OPTIONS } from '../constants/categories'
import { RotateCcw } from 'lucide-react'
import clsx from 'clsx'

export default function FilterPanel() {
  const { filters, setFilter, resetFilters } = useAppStore()

  return (
    <div className="pt-3 space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-surface-500 uppercase tracking-wider">Filtres</span>
        <button
          onClick={resetFilters}
          aria-label="Réinitialiser les filtres"
          className="text-xs text-primary-500 hover:text-primary-700 flex items-center gap-1 font-medium"
        >
          <RotateCcw size={11} aria-hidden="true" /> Réinitialiser
        </button>
      </div>

      {/* Tri */}
      <div>
        <span className="text-xs font-medium text-surface-600 mb-1.5 block">Trier par</span>
        <div
          className="flex gap-1.5"
          role="radiogroup"
          aria-label="Trier les résultats par"
        >
          {SORT_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              role="radio"
              aria-checked={filters.sortBy === opt.value}
              onClick={() => setFilter('sortBy', opt.value)}
              className={clsx(
                'px-2.5 py-1 rounded-lg text-xs font-medium transition-all',
                filters.sortBy === opt.value
                  ? 'bg-primary-600 text-white'
                  : 'bg-surface-100 text-surface-500 hover:bg-surface-200'
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Toggle PMR */}
      <label className="flex items-center justify-between cursor-pointer group">
        <div>
          <div className="text-xs font-medium text-surface-700 dark:text-surface-300">
            ♿ Accessibilité PMR
          </div>
          <div className="text-xs text-surface-500">Lieux accessibles en fauteuil roulant</div>
        </div>
        <div className="relative">
          <input
            type="checkbox"
            className="sr-only"
            checked={filters.wheelchair}
            onChange={(e) => setFilter('wheelchair', e.target.checked)}
            aria-label="Filtrer les lieux accessibles PMR"
          />
          <div
            className={clsx(
              'w-10 h-5 rounded-full transition-colors',
              filters.wheelchair ? 'bg-primary-600' : 'bg-surface-200'
            )}
          />
          <div
            className={clsx(
              'absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform',
              filters.wheelchair ? 'translate-x-5' : 'translate-x-0'
            )}
          />
        </div>
      </label>

      {/* Toggle ouvert maintenant */}
      <label className="flex items-center justify-between cursor-pointer">
        <div>
          <div className="text-xs font-medium text-surface-700 dark:text-surface-300">
            🕐 Ouvert maintenant
          </div>
          <div className="text-xs text-surface-500">Lieux avec horaires renseignés</div>
        </div>
        <div className="relative">
          <input
            type="checkbox"
            className="sr-only"
            checked={filters.openNow}
            onChange={(e) => setFilter('openNow', e.target.checked)}
            aria-label="Filtrer les lieux ouverts maintenant"
          />
          <div
            className={clsx(
              'w-10 h-5 rounded-full transition-colors',
              filters.openNow ? 'bg-primary-600' : 'bg-surface-200'
            )}
          />
          <div
            className={clsx(
              'absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform',
              filters.openNow ? 'translate-x-5' : 'translate-x-0'
            )}
          />
        </div>
      </label>
    </div>
  )
}
