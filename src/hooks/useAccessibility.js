// Hook pour les fonctionnalités d'accessibilité
import { useEffect } from 'react'
import { useAppStore } from '../store/useAppStore'

export function useAccessibility() {
  const {
    accessibilityMode,
    fontSize,
    highContrast,
    screenReader,
    setAccessibilityMode,
    setFontSize,
    setHighContrast,
    setScreenReader,
  } = useAppStore()

  // Applique les classes CSS globales selon les préférences
  useEffect(() => {
    const root = document.documentElement

    // Mode accessibilité global
    root.classList.toggle('a11y-mode', accessibilityMode)

    // Taille de police
    root.classList.remove('text-sm', 'text-base', 'text-lg', 'text-xl')
    const fontClasses = {
      small: 'text-sm',
      normal: 'text-base',
      large: 'text-lg',
      xlarge: 'text-xl',
    }
    if (fontClasses[fontSize]) root.classList.add(fontClasses[fontSize])

    // Contraste élevé
    root.classList.toggle('high-contrast', highContrast)
    if (highContrast) {
      root.style.setProperty('--primary', '#1e1b4b')
      root.style.setProperty('--text', '#000000')
      root.style.setProperty('--bg', '#ffffff')
    } else {
      root.style.removeProperty('--primary')
      root.style.removeProperty('--text')
      root.style.removeProperty('--bg')
    }
  }, [accessibilityMode, fontSize, highContrast])

  // Annonce pour lecteur d'écran
  const announce = (message, priority = 'polite') => {
    const el = document.getElementById('sr-announcer')
    if (el) {
      el.setAttribute('aria-live', priority)
      el.textContent = ''
      setTimeout(() => { el.textContent = message }, 100)
    }
  }

  return {
    accessibilityMode,
    fontSize,
    highContrast,
    screenReader,
    setAccessibilityMode,
    setFontSize,
    setHighContrast,
    setScreenReader,
    announce,
  }
}
