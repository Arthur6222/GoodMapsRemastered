// Slider de rayon de recherche
import { RADIUS_OPTIONS } from '../constants/categories'
import { useAppStore } from '../store/useAppStore'
import clsx from 'clsx'

export default function RadiusSlider() {
  const { searchRadius, setSearchRadius } = useAppStore()

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <label
          htmlFor="radius-slider"
          className="text-xs font-semibold text-surface-500 uppercase tracking-wider"
        >
          Rayon de recherche
        </label>
        <span
          className="text-xs font-bold text-primary-600 bg-primary-50 px-2 py-0.5 rounded-lg"
          aria-live="polite"
          aria-atomic="true"
        >
          {searchRadius >= 1000 ? `${searchRadius / 1000} km` : `${searchRadius} m`}
        </span>
      </div>

      {/* Boutons prédéfinis */}
      <div
        className="flex gap-1.5 flex-wrap"
        role="radiogroup"
        aria-label="Sélectionner un rayon de recherche"
      >
        {RADIUS_OPTIONS.map((opt) => (
          <button
            key={opt.value}
            role="radio"
            aria-checked={searchRadius === opt.value}
            onClick={() => setSearchRadius(opt.value)}
            className={clsx(
              'px-2.5 py-1 rounded-lg text-xs font-semibold transition-all',
              searchRadius === opt.value
                ? 'bg-primary-600 text-white'
                : 'bg-surface-100 dark:bg-surface-800 text-surface-500 hover:bg-surface-200'
            )}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* Slider */}
      <input
        id="radius-slider"
        type="range"
        min={500}
        max={20000}
        step={500}
        value={searchRadius}
        onChange={(e) => setSearchRadius(Number(e.target.value))}
        aria-label={`Rayon de recherche : ${searchRadius >= 1000 ? `${searchRadius / 1000} km` : `${searchRadius} m`}`}
        className="w-full mt-2 accent-primary-600 cursor-pointer"
      />
    </div>
  )
}
