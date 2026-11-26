// Hook de recherche de lieux
import { useQuery } from '@tanstack/react-query'
import { searchPlaces, resolveCategory, getCurrentPosition, generateRecommendations } from '../services/placesService'
import { useAppStore } from '../store/useAppStore'
import { useCallback, useEffect } from 'react'
import toast from 'react-hot-toast'
import { CATEGORIES } from '../constants/categories'

const EMPTY_PLACES = []

export function usePlaces() {
  const {
    userLocation,
    setUserLocation,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    searchRadius,
    setPlaces,
    filters,
    addToHistory,
    searchHistory,
    favorites,
    setIsLoading,
    setError,
  } = useAppStore()

  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ['places', selectedCategory?.id, userLocation?.lat, userLocation?.lon, searchRadius, filters],
    queryFn: () =>
      searchPlaces({
        lat: userLocation.lat,
        lon: userLocation.lon,
        category: selectedCategory,
        radius: searchRadius,
        filters,
      }),
    enabled: !!(selectedCategory && userLocation),
    staleTime: 3 * 60 * 1000,
  })

  const places = data ?? EMPTY_PLACES

  useEffect(() => {
    setPlaces(places)
  }, [places, setPlaces])

  useEffect(() => {
    setIsLoading(isLoading)
  }, [isLoading, setIsLoading])

  useEffect(() => {
    setError(error)
    if (error) {
      toast.error(error.message || 'Erreur lors de la recherche')
    }
  }, [error, setError])

  const handleSearch = useCallback(
    (query) => {
      setSearchQuery(query)
      const category = resolveCategory(query)
      if (category) {
        setSelectedCategory(category)
        addToHistory(query)
      } else {
        toast('Essayez des termes comme "restaurant", "parc", "cinéma"...', { icon: '💡' })
      }
    },
    [setSearchQuery, setSelectedCategory, addToHistory]
  )

  const locateUser = useCallback(async () => {
    try {
      const position = await getCurrentPosition()
      setUserLocation(position)
      toast.success('Position trouvée !')
      return position
    } catch (err) {
      toast.error(err.message)
      return null
    }
  }, [setUserLocation])

  // Recommandations basées sur l'historique
  const recommendedCategoryIds = generateRecommendations(searchHistory, favorites)
  const recommendedCategories = recommendedCategoryIds
    .map((id) => CATEGORIES.find((c) => c.id === id))
    .filter(Boolean)

  return {
    places,
    isLoading,
    error,
    handleSearch,
    locateUser,
    recommendedCategories,
    refetch,
  }
}
