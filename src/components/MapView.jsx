// Composant de carte Leaflet
import { useEffect, useRef } from 'react'
import { MapContainer, TileLayer, Marker, Popup, Circle, useMap } from 'react-leaflet'
import L from 'leaflet'
import { useAppStore } from '../store/useAppStore'
import { CATEGORIES } from '../constants/categories'
import PlacePopup from './PlacePopup'

// Fix des icônes Leaflet par défaut
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
})

/**
 * Crée une icône SVG personnalisée pour un lieu
 */
function createPlaceIcon(category, isSelected = false) {
  const color = category?.color || '#6366f1'
  const size = isSelected ? 44 : 36

  const svg = `
    <svg width="${size}" height="${size}" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="22" cy="22" r="20" fill="white" stroke="${color}" stroke-width="2.5" filter="url(#shadow)"/>
      <defs>
        <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="2" stdDeviation="3" flood-opacity="0.2"/>
        </filter>
      </defs>
      <text x="22" y="27" text-anchor="middle" font-size="18" font-family="system-ui">${category?.emoji || '📍'}</text>
      ${isSelected ? `<circle cx="22" cy="22" r="20" fill="none" stroke="${color}" stroke-width="3" opacity="0.4"/>` : ''}
    </svg>
  `

  return L.divIcon({
    html: svg,
    className: '',
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    popupAnchor: [0, -(size / 2 + 4)],
  })
}

/**
 * Icône de position utilisateur
 */
const userIcon = L.divIcon({
  html: `
    <div style="position:relative;width:20px;height:20px;">
      <div style="
        position:absolute;inset:0;
        background:#6366f1;
        border:3px solid white;
        border-radius:50%;
        box-shadow:0 2px 8px rgba(99,102,241,0.5);
      "></div>
      <div style="
        position:absolute;inset:-8px;
        background:rgba(99,102,241,0.2);
        border-radius:50%;
        animation:pulseRing 2s ease-out infinite;
      "></div>
    </div>
  `,
  className: '',
  iconSize: [20, 20],
  iconAnchor: [10, 10],
})

/**
 * Composant interne qui recentre la carte
 */
function MapController({ center, zoom }) {
  const map = useMap()
  const prevCenter = useRef(null)

  useEffect(() => {
    if (!center) return
    const key = `${center.lat},${center.lon}`
    if (prevCenter.current !== key) {
      map.flyTo([center.lat, center.lon], zoom || 14, { duration: 1 })
      prevCenter.current = key
    }
  }, [center, zoom, map])

  return null
}

export default function MapView({ onPlaceSelect }) {
  const {
    userLocation,
    places,
    selectedPlace,
    setSelectedPlace,
    searchRadius,
    selectedCategory,
    mapZoom,
    filters,
  } = useAppStore()

  const defaultCenter = userLocation
    ? [userLocation.lat, userLocation.lon]
    : [48.8566, 2.3522] // Paris par défaut

  const category = selectedCategory

  const handleMarkerClick = (place) => {
    setSelectedPlace(place)
    if (onPlaceSelect) onPlaceSelect(place)
  }

  return (
    <MapContainer
      center={defaultCenter}
      zoom={mapZoom}
      className="w-full h-full"
      zoomControl={false}
      aria-label="Carte des lieux"
    >
      {/* Tuiles OSM */}
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors'
        maxZoom={19}
      />

      {/* Contrôleur de navigation */}
      {userLocation && (
        <MapController
          center={userLocation}
          zoom={mapZoom}
        />
      )}

      {/* Position utilisateur */}
      {userLocation && (
        <>
          <Marker
            position={[userLocation.lat, userLocation.lon]}
            icon={userIcon}
            zIndexOffset={1000}
          >
            <Popup>
              <div className="text-center p-2">
                <div className="font-semibold text-surface-800">📍 Votre position</div>
              </div>
            </Popup>
          </Marker>

          {/* Cercle de rayon de recherche */}
          <Circle
            center={[userLocation.lat, userLocation.lon]}
            radius={searchRadius}
            pathOptions={{
              color: '#6366f1',
              fillColor: '#6366f1',
              fillOpacity: 0.05,
              weight: 1.5,
              dashArray: '8 4',
            }}
          />
        </>
      )}

      {/* Marqueurs des lieux */}
      {places.map((place) => {
        const isSelected = selectedPlace?.id === place.id
        const isWheelchair = filters?.wheelchair && (place.wheelchair === 'yes' || place.wheelchair === 'limited')

        return (
          <Marker
            key={place.id}
            position={[place.lat, place.lon]}
            icon={createPlaceIcon(category, isSelected)}
            zIndexOffset={isSelected ? 500 : 0}
            eventHandlers={{
              click: () => handleMarkerClick(place),
            }}
            aria-label={`${place.name} - ${place.distanceFormatted}`}
          >
            <Popup maxWidth={280} className="goodmaps-popup">
              <PlacePopup place={place} onClose={() => setSelectedPlace(null)} />
            </Popup>
          </Marker>
        )
      })}
    </MapContainer>
  )
}
