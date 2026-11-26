// Barre de recherche intelligente
import { useState, useRef, useEffect, useCallback } from 'react'
import { Search, X, Clock, TrendingUp, Mic, Loader2 } from 'lucide-react'
import { useAppStore } from '../store/useAppStore'
import { CATEGORIES } from '../constants/categories'
import clsx from 'clsx'

export default function SearchBar({ onSearch, className }) {
  const { searchHistory, clearHistory, selectedCategory } = useAppStore()
  const [value, setValue] = useState('')
  const [focused, setFocused] = useState(false)
  const [listening, setListening] = useState(false)
  const inputRef = useRef(null)
  const dropdownRef = useRef(null)

  // Fermer le dropdown si clic en dehors
  useEffect(() => {
    const handler = (e) => {
      if (!dropdownRef.current?.contains(e.target) && !inputRef.current?.contains(e.target)) {
        setFocused(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const handleSubmit = useCallback(
    (query) => {
      const q = (query || value).trim()
      if (!q) return
      setValue(q)
      setFocused(false)
      onSearch(q)
    },
    [value, onSearch]
  )

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSubmit()
    if (e.key === 'Escape') {
      setFocused(false)
      inputRef.current?.blur()
    }
  }

  // Reconnaissance vocale
  const handleVoice = () => {
    if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
      alert('La reconnaissance vocale n\'est pas supportée par votre navigateur.')
      return
    }
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    const recognition = new SpeechRecognition()
    recognition.lang = 'fr-FR'
    recognition.interimResults = false
    recognition.maxAlternatives = 1

    setListening(true)
    recognition.start()

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript
      setValue(transcript)
      handleSubmit(transcript)
      setListening(false)
    }

    recognition.onerror = () => setListening(false)
    recognition.onend = () => setListening(false)
  }

  const suggestions = CATEGORIES.filter((c) =>
    value
      ? c.label.toLowerCase().includes(value.toLowerCase()) ||
        c.description.toLowerCase().includes(value.toLowerCase())
      : true
  ).slice(0, 6)

  const showDropdown = focused && (value.length === 0 || suggestions.length > 0)

  return (
    <div className={clsx('relative', className)} role="search" aria-label="Recherche de lieux">
      {/* Input principal */}
      <div
        className={clsx(
          'flex items-center gap-3 bg-white dark:bg-surface-800 rounded-2xl px-4 py-3 shadow-card transition-all duration-200',
          focused
            ? 'shadow-lg ring-2 ring-primary-500/50'
            : 'hover:shadow-card-hover'
        )}
      >
        {/* Icône de la catégorie sélectionnée ou loupe */}
        <span
          className="text-xl flex-shrink-0"
          aria-hidden="true"
        >
          {selectedCategory ? selectedCategory.emoji : <Search className="text-surface-400" size={20} />}
        </span>

        <input
          ref={inputRef}
          type="search"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onFocus={() => setFocused(true)}
          onKeyDown={handleKeyDown}
          placeholder="Rechercher : restaurant, cinéma, parc..."
          aria-label="Rechercher un type de lieu"
          aria-autocomplete="list"
          aria-controls={showDropdown ? 'search-suggestions' : undefined}
          aria-expanded={showDropdown}
          autoComplete="off"
          className="flex-1 bg-transparent text-surface-900 dark:text-surface-100 placeholder-surface-400 text-sm font-medium outline-none min-w-0"
        />

        {/* Bouton effacer */}
        {value && (
          <button
            onClick={() => { setValue(''); inputRef.current?.focus() }}
            aria-label="Effacer la recherche"
            className="text-surface-400 hover:text-surface-600 transition-colors flex-shrink-0"
          >
            <X size={16} aria-hidden="true" />
          </button>
        )}

        {/* Bouton vocal */}
        <button
          onClick={handleVoice}
          aria-label={listening ? 'Écoute en cours...' : 'Recherche vocale'}
          className={clsx(
            'flex-shrink-0 w-8 h-8 rounded-xl flex items-center justify-center transition-all',
            listening
              ? 'bg-red-100 text-red-500 animate-pulse'
              : 'text-surface-400 hover:bg-surface-100 hover:text-primary-500'
          )}
        >
          {listening ? (
            <Loader2 size={16} className="animate-spin" aria-hidden="true" />
          ) : (
            <Mic size={16} aria-hidden="true" />
          )}
        </button>

        {/* Bouton rechercher */}
        <button
          onClick={() => handleSubmit()}
          aria-label="Lancer la recherche"
          className="flex-shrink-0 bg-primary-600 hover:bg-primary-700 text-white px-4 py-1.5 rounded-xl text-sm font-semibold transition-colors shadow-pill"
        >
          Go
        </button>
      </div>

      {/* Dropdown de suggestions */}
      {showDropdown && (
        <div
          ref={dropdownRef}
          id="search-suggestions"
          role="listbox"
          aria-label="Suggestions de recherche"
          className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-surface-800 rounded-2xl shadow-xl border border-surface-100 dark:border-surface-700 overflow-hidden z-50 animate-slide-up"
        >
          {/* Historique */}
          {!value && searchHistory.length > 0 && (
            <div>
              <div className="flex items-center justify-between px-4 pt-3 pb-1">
                <span className="text-xs font-semibold text-surface-500 uppercase tracking-wider flex items-center gap-1.5">
                  <Clock size={12} aria-hidden="true" /> Récents
                </span>
                <button
                  onClick={clearHistory}
                  className="text-xs text-primary-500 hover:text-primary-700 font-medium"
                >
                  Effacer
                </button>
              </div>
              {searchHistory.slice(0, 3).map((h) => (
                <button
                  key={h}
                  role="option"
                  aria-selected={false}
                  onClick={() => handleSubmit(h)}
                  className="w-full text-left px-4 py-2.5 text-sm text-surface-700 dark:text-surface-300 hover:bg-surface-50 dark:hover:bg-surface-700 flex items-center gap-3 transition-colors"
                >
                  <Clock size={14} className="text-surface-400" aria-hidden="true" />
                  {h}
                </button>
              ))}
            </div>
          )}

          {/* Catégories suggérées */}
          <div>
            <div className="px-4 pt-3 pb-1">
              <span className="text-xs font-semibold text-surface-500 uppercase tracking-wider flex items-center gap-1.5">
                <TrendingUp size={12} aria-hidden="true" /> Catégories
              </span>
            </div>
            {suggestions.map((cat) => (
              <button
                key={cat.id}
                role="option"
                aria-selected={selectedCategory?.id === cat.id}
                onClick={() => handleSubmit(cat.label)}
                className={clsx(
                  'w-full text-left px-4 py-2.5 flex items-center gap-3 transition-colors',
                  selectedCategory?.id === cat.id
                    ? 'bg-primary-50 dark:bg-primary-900/20'
                    : 'hover:bg-surface-50 dark:hover:bg-surface-700'
                )}
              >
                <span
                  className="w-8 h-8 rounded-xl flex items-center justify-center text-base"
                  style={{ background: cat.bgColor }}
                  aria-hidden="true"
                >
                  {cat.emoji}
                </span>
                <div>
                  <div className="text-sm font-medium text-surface-800 dark:text-surface-200">{cat.label}</div>
                  <div className="text-xs text-surface-500">{cat.description}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
