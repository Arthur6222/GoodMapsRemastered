// Chips des catégories de recherche
import { CATEGORIES } from '../constants/categories'
import { useAppStore } from '../store/useAppStore'
import { usePlaces } from '../hooks/usePlaces'
import clsx from 'clsx'

export default function CategoryChips() {
  const { selectedCategory, setSelectedCategory, addToHistory } = useAppStore()
  const { recommendedCategories } = usePlaces()

  const handleSelect = (cat) => {
    setSelectedCategory(cat.id === selectedCategory?.id ? null : cat)
    addToHistory(cat.label)
  }

  // Afficher d'abord les recommandations, puis le reste
  const ordered = [
    ...CATEGORIES.filter((c) => recommendedCategories.some((r) => r.id === c.id)),
    ...CATEGORIES.filter((c) => !recommendedCategories.some((r) => r.id === c.id)),
  ]

  return (
    <div
      className="flex gap-2 px-4 pt-3 overflow-x-auto pb-1 scrollbar-hide"
      role="group"
      aria-label="Catégories de lieux"
    >
      {ordered.map((cat) => {
        const isSelected = selectedCategory?.id === cat.id
        const isRecommended = recommendedCategories.some((r) => r.id === cat.id)

        return (
          <button
            key={cat.id}
            onClick={() => handleSelect(cat)}
            aria-label={`${cat.label}${isRecommended ? ' (recommandé)' : ''}`}
            aria-pressed={isSelected}
            className={clsx(
              'flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200 whitespace-nowrap',
              isSelected
                ? 'text-white shadow-pill'
                : 'bg-surface-100 dark:bg-surface-800 text-surface-600 dark:text-surface-400 hover:bg-surface-200'
            )}
            style={isSelected ? { background: cat.color } : {}}
          >
            <span aria-hidden="true">{cat.emoji}</span>
            <span>{cat.label}</span>
            {isRecommended && !isSelected && (
              <span className="w-1.5 h-1.5 rounded-full bg-primary-500" aria-hidden="true" />
            )}
          </button>
        )
      })}
    </div>
  )
}
