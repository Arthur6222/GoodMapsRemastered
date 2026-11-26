// Store Zustand : état global de l'application
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useAppStore = create(
  persist(
    (set, get) => ({
      // =================== LOCALISATION ===================
      userLocation: null,
      setUserLocation: (location) => set({ userLocation: location }),

      // =================== RECHERCHE ===================
      searchQuery: '',
      setSearchQuery: (query) => set({ searchQuery: query }),

      selectedCategory: null,
      setSelectedCategory: (cat) => set({ selectedCategory: cat }),

      searchRadius: 2000, // en mètres
      setSearchRadius: (radius) => set({ searchRadius: radius }),

      // =================== RÉSULTATS ===================
      places: [],
      setPlaces: (places) => set({ places }),

      selectedPlace: null,
      setSelectedPlace: (place) => set({ selectedPlace: place }),

      isLoading: false,
      setIsLoading: (v) => set({ isLoading: v }),

      error: null,
      setError: (e) => set({ error: e }),

      // =================== FILTRES ===================
      filters: {
        openNow: false,
        wheelchair: false,
        rating: 0,
        sortBy: 'distance', // 'distance' | 'rating' | 'name'
      },
      setFilter: (key, value) =>
        set((state) => ({
          filters: { ...state.filters, [key]: value },
        })),
      resetFilters: () =>
        set({
          filters: { openNow: false, wheelchair: false, rating: 0, sortBy: 'distance' },
        }),

      // =================== ACCESSIBILITÉ ===================
      accessibilityMode: false,
      setAccessibilityMode: (v) => set({ accessibilityMode: v }),

      fontSize: 'normal', // 'small' | 'normal' | 'large' | 'xlarge'
      setFontSize: (size) => set({ fontSize: size }),

      highContrast: false,
      setHighContrast: (v) => set({ highContrast: v }),

      screenReader: false,
      setScreenReader: (v) => set({ screenReader: v }),

      // =================== FAVORIS ===================
      favorites: [],
      addFavorite: (place) => {
        const existing = get().favorites.find((f) => f.id === place.id)
        if (!existing) {
          set((state) => ({ favorites: [...state.favorites, { ...place, savedAt: new Date().toISOString() }] }))
        }
      },
      removeFavorite: (placeId) =>
        set((state) => ({ favorites: state.favorites.filter((f) => f.id !== placeId) })),
      isFavorite: (placeId) => get().favorites.some((f) => f.id === placeId),

      // =================== HISTORIQUE ===================
      searchHistory: [],
      addToHistory: (query) => {
        if (!query.trim()) return
        set((state) => ({
          searchHistory: [
            query,
            ...state.searchHistory.filter((h) => h !== query),
          ].slice(0, 10),
        }))
      },
      clearHistory: () => set({ searchHistory: [] }),

      // =================== UI ===================
      sidebarOpen: true,
      setSidebarOpen: (v) => set({ sidebarOpen: v }),

      activeTab: 'results', // 'results' | 'favorites' | 'history'
      setActiveTab: (tab) => set({ activeTab: tab }),

      mapCenter: null,
      setMapCenter: (center) => set({ mapCenter: center }),

      mapZoom: 14,
      setMapZoom: (zoom) => set({ mapZoom: zoom }),

      // =================== THÈME ===================
      theme: 'light',
      setTheme: (theme) => set({ theme }),
      toggleTheme: () => set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' })),
    }),
    {
      name: 'goodmaps-storage',
      partialize: (state) => ({
        favorites: state.favorites,
        searchHistory: state.searchHistory,
        accessibilityMode: state.accessibilityMode,
        fontSize: state.fontSize,
        highContrast: state.highContrast,
        theme: state.theme,
        searchRadius: state.searchRadius,
        filters: state.filters,
      }),
    }
  )
)
