// Bouton de localisation flottant sur la carte
import { Locate, Loader2, AlertCircle } from 'lucide-react'
import { useGeolocation } from '../hooks/useGeolocation'
import clsx from 'clsx'

export default function LocateButton({ className }) {
  const { isLocating, permissionState, locate } = useGeolocation()

  const handleClick = () => locate(false)

  const statusMessages = {
    denied: 'Accès à la localisation refusé dans les paramètres du navigateur',
    granted: 'Recentrer sur ma position',
    prompt: 'Autoriser la localisation',
    unknown: 'Localiser ma position',
  }

  return (
    <button
      onClick={handleClick}
      disabled={isLocating || permissionState === 'denied'}
      aria-label={statusMessages[permissionState] || 'Localiser'}
      title={statusMessages[permissionState]}
      className={clsx(
        'w-10 h-10 bg-white dark:bg-surface-800 rounded-xl shadow-card flex items-center justify-center transition-all duration-200',
        isLocating && 'opacity-70 cursor-wait',
        permissionState === 'denied'
          ? 'text-red-400 cursor-not-allowed'
          : 'text-surface-600 hover:text-primary-600 hover:shadow-card-hover',
        className
      )}
    >
      {isLocating ? (
        <Loader2 size={18} className="animate-spin" aria-hidden="true" />
      ) : permissionState === 'denied' ? (
        <AlertCircle size={18} aria-hidden="true" />
      ) : (
        <Locate size={18} aria-hidden="true" />
      )}
    </button>
  )
}
