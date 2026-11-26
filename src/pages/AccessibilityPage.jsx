// Page des options d'accessibilité
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { useAppStore } from '../store/useAppStore'
import { useAccessibility } from '../hooks/useAccessibility'
import { ArrowLeft, Eye, Volume2, MousePointer2, Contrast, Type, Accessibility } from 'lucide-react'
import clsx from 'clsx'

export default function AccessibilityPage() {
  const {
    accessibilityMode, setAccessibilityMode,
    fontSize, setFontSize,
    highContrast, setHighContrast,
    screenReader, setScreenReader,
  } = useAccessibility()

  const fontSizes = [
    { id: 'small', label: 'Petite', preview: 'text-xs' },
    { id: 'normal', label: 'Normale', preview: 'text-sm' },
    { id: 'large', label: 'Grande', preview: 'text-base' },
    { id: 'xlarge', label: 'Très grande', preview: 'text-lg' },
  ]

  return (
    <div className="min-h-screen bg-surface-50 dark:bg-surface-950">
      <Navbar />

      <main id="main-content" className="pt-16 max-w-2xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link
            to="/"
            aria-label="Retour à la carte"
            className="w-10 h-10 rounded-xl bg-white dark:bg-surface-800 shadow-card flex items-center justify-center text-surface-500 hover:text-primary-600 transition-colors"
          >
            <ArrowLeft size={20} aria-hidden="true" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-2xl text-surface-900 dark:text-surface-100 flex items-center gap-2">
              <span aria-hidden="true">♿</span> Accessibilité
            </h1>
            <p className="text-sm text-surface-500">
              Personnalisez l'interface selon vos besoins
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {/* Mode accessibilité global */}
          <section className="bg-white dark:bg-surface-800 rounded-2xl shadow-card p-5">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary-50 dark:bg-primary-900/20 flex items-center justify-center">
                  <Accessibility size={20} className="text-primary-600" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-semibold text-surface-900 dark:text-surface-100 text-sm">
                    Mode accessibilité
                  </h2>
                  <p className="text-xs text-surface-500 mt-0.5">
                    Active des améliorations globales pour les personnes handicapées : zones cliquables plus larges, 
                    contrastes renforcés, focus visible amélioré.
                  </p>
                </div>
              </div>
              <Toggle
                checked={accessibilityMode}
                onChange={setAccessibilityMode}
                ariaLabel={accessibilityMode ? 'Désactiver le mode accessibilité' : 'Activer le mode accessibilité'}
              />
            </div>
          </section>

          {/* Taille de police */}
          <section className="bg-white dark:bg-surface-800 rounded-2xl shadow-card p-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center">
                <Type size={20} className="text-blue-600" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-semibold text-surface-900 dark:text-surface-100 text-sm">
                  Taille du texte
                </h2>
                <p className="text-xs text-surface-500 mt-0.5">
                  Adaptez la taille des textes à votre confort visuel.
                </p>
              </div>
            </div>
            <div
              className="grid grid-cols-4 gap-2"
              role="radiogroup"
              aria-label="Choisir la taille de police"
            >
              {fontSizes.map((f) => (
                <button
                  key={f.id}
                  role="radio"
                  aria-checked={fontSize === f.id}
                  onClick={() => setFontSize(f.id)}
                  className={clsx(
                    'flex flex-col items-center gap-1.5 p-3 rounded-xl border-2 transition-all text-center',
                    fontSize === f.id
                      ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 text-primary-700'
                      : 'border-transparent bg-surface-50 dark:bg-surface-700 text-surface-600 hover:border-surface-200'
                  )}
                >
                  <span className={clsx('font-bold', f.preview)} aria-hidden="true">Aa</span>
                  <span className="text-xs">{f.label}</span>
                </button>
              ))}
            </div>
          </section>

          {/* Contraste élevé */}
          <section className="bg-white dark:bg-surface-800 rounded-2xl shadow-card p-5">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-gray-50 dark:bg-gray-900/20 flex items-center justify-center">
                  <Contrast size={20} className="text-gray-700" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-semibold text-surface-900 dark:text-surface-100 text-sm">
                    Contraste élevé
                  </h2>
                  <p className="text-xs text-surface-500 mt-0.5">
                    Augmente le contraste des couleurs pour une meilleure lisibilité.
                    Recommandé pour les déficiences visuelles.
                  </p>
                </div>
              </div>
              <Toggle
                checked={highContrast}
                onChange={setHighContrast}
                ariaLabel={highContrast ? 'Désactiver le contraste élevé' : 'Activer le contraste élevé'}
              />
            </div>
          </section>

          {/* Support lecteur d'écran */}
          <section className="bg-white dark:bg-surface-800 rounded-2xl shadow-card p-5">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-green-50 dark:bg-green-900/20 flex items-center justify-center">
                  <Volume2 size={20} className="text-green-600" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-semibold text-surface-900 dark:text-surface-100 text-sm">
                    Mode lecteur d'écran
                  </h2>
                  <p className="text-xs text-surface-500 mt-0.5">
                    Optimise les annonces vocales pour les logiciels comme NVDA, JAWS ou VoiceOver.
                    Active des descriptions supplémentaires.
                  </p>
                </div>
              </div>
              <Toggle
                checked={screenReader}
                onChange={setScreenReader}
                ariaLabel={screenReader ? 'Désactiver le mode lecteur d\'écran' : 'Activer le mode lecteur d\'écran'}
              />
            </div>
          </section>

          {/* Info WCAG */}
          <section
            className="bg-primary-50 dark:bg-primary-900/20 rounded-2xl p-5 border border-primary-100 dark:border-primary-800"
            aria-label="Informations sur les standards d'accessibilité"
          >
            <h2 className="font-semibold text-primary-900 dark:text-primary-200 text-sm mb-2 flex items-center gap-2">
              <Eye size={16} aria-hidden="true" />
              Conformité WCAG 2.1 AA
            </h2>
            <ul className="space-y-1 text-xs text-primary-700 dark:text-primary-300">
              <li>✅ Navigation complète au clavier (Tab, Enter, Escape)</li>
              <li>✅ Attributs ARIA complets (rôles, labels, live regions)</li>
              <li>✅ Contrastes conformes (ratio ≥ 4.5:1)</li>
              <li>✅ Textes alternatifs sur toutes les images</li>
              <li>✅ Focus visible sur tous les éléments interactifs</li>
              <li>✅ Pas de contenu uniquement basé sur la couleur</li>
              <li>✅ Filtre PMR (lieux accessibles en fauteuil roulant)</li>
              <li>✅ Réduction de mouvement respectée</li>
            </ul>
          </section>

          {/* Raccourcis clavier */}
          <section className="bg-white dark:bg-surface-800 rounded-2xl shadow-card p-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-orange-50 dark:bg-orange-900/20 flex items-center justify-center">
                <MousePointer2 size={20} className="text-orange-600" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-semibold text-surface-900 dark:text-surface-100 text-sm">
                  Raccourcis clavier
                </h2>
              </div>
            </div>
            <dl className="grid grid-cols-2 gap-2 text-xs">
              {[
                ['Tab', 'Élément suivant'],
                ['Shift+Tab', 'Élément précédent'],
                ['Enter / Espace', 'Activer'],
                ['Échap', 'Fermer / Annuler'],
                ['Alt+L', 'Me localiser'],
                ['Alt+S', 'Ouvrir la recherche'],
              ].map(([key, desc]) => (
                <div key={key} className="flex items-center justify-between gap-2 bg-surface-50 dark:bg-surface-700 rounded-lg px-2 py-1.5">
                  <kbd className="font-mono font-bold text-primary-600 bg-primary-50 px-1.5 py-0.5 rounded">{key}</kbd>
                  <span className="text-surface-600 dark:text-surface-400 text-right">{desc}</span>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </main>
    </div>
  )
}

function Toggle({ checked, onChange, ariaLabel }) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      onClick={() => onChange(!checked)}
      className={clsx(
        'relative flex-shrink-0 w-11 h-6 rounded-full transition-colors focus-visible:outline-primary-500',
        checked ? 'bg-primary-600' : 'bg-surface-200 dark:bg-surface-600'
      )}
    >
      <div
        className={clsx(
          'absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-transform',
          checked ? 'left-6' : 'left-1'
        )}
      />
    </button>
  )
}
