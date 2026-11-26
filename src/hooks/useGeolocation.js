// Hook pour la géolocalisation continue
import { useState, useEffect, useCallback } from 'react'
import { useAppStore } from '../store/useAppStore'
import { getCurrentPosition } from '../services/placesService'
import toast from 'react-hot-toast'

export function useGeolocation() {
  const { userLocation, setUserLocation } = useAppStore()
  const [isLocating, setIsLocating] = useState(false)
  const [permissionState, setPermissionState] = useState('unknown') // 'granted' | 'denied' | 'prompt' | 'unknown'

  // Vérification des permissions à l'initialisation
  useEffect(() => {
    if (navigator.permissions) {
      navigator.permissions.query({ name: 'geolocation' }).then((result) => {
        setPermissionState(result.state)
        result.addEventListener('change', () => setPermissionState(result.state))
      })
    }
  }, [])

  const locate = useCallback(async (silent = false) => {
    setIsLocating(true)
    try {
      const pos = await getCurrentPosition()
      setUserLocation(pos)
      if (!silent) toast.success('Position détectée !')
      return pos
    } catch (err) {
      if (!silent) toast.error(err.message)
      setPermissionState('denied')
      return null
    } finally {
      setIsLocating(false)
    }
  }, [setUserLocation])

  // Auto-localisation au premier chargement si permission déjà accordée
  useEffect(() => {
    if (!userLocation && permissionState === 'granted') {
      locate(true)
    }
  }, [permissionState]) // eslint-disable-line

  return { userLocation, isLocating, permissionState, locate }
}
