// Service d'appel à l'API Overpass (OpenStreetMap) - 100% gratuit
import axios from 'axios'
import { CATEGORIES, SEARCH_SYNONYMS } from '../constants/categories'

const OVERPASS_URL = import.meta.env.VITE_OVERPASS_API_URL || 'https://overpass-api.de/api/interpreter'
const NOMINATIM_URL = import.meta.env.VITE_NOMINATIM_URL || 'https://nominatim.openstreetmap.org'

/**
 * Construit une requête Overpass QL pour rechercher des lieux
 */
function buildOverpassQuery(tags, lat, lon, radius) {
  const conditions = tags
    .map((tag) => {
      const [key, value] = Object.entries(tag)[0]
      return `
  node["${key}"="${value}"](around:${radius},${lat},${lon});
  way["${key}"="${value}"](around:${radius},${lat},${lon});
  relation["${key}"="${value}"](around:${radius},${lat},${lon});`
    })
    .join('')

  return `
[out:json][timeout:25];
(${conditions}
);
out body center;
>;
out skel qt;
`
}

/**
 * Calcule la distance entre deux points GPS (formule de Haversine)
 */
export function haversineDistance(lat1, lon1, lat2, lon2) {
  const R = 6371000 // rayon de la Terre en mètres
  const φ1 = (lat1 * Math.PI) / 180
  const φ2 = (lat2 * Math.PI) / 180
  const Δφ = ((lat2 - lat1) * Math.PI) / 180
  const Δλ = ((lon2 - lon1) * Math.PI) / 180

  const a =
    Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
    Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))

  return R * c // distance en mètres
}

/**
 * Formate une distance en km ou m
 */
export function formatDistance(meters) {
  if (meters < 1000) return `${Math.round(meters)} m`
  return `${(meters / 1000).toFixed(1)} km`
}

/**
 * Convertit un élément OSM en objet Place standard
 */
function osmToPlace(element, userLat, userLon) {
  const lat = element.lat || element.center?.lat
  const lon = element.lon || element.center?.lon

  if (!lat || !lon) return null

  const tags = element.tags || {}
  const distance = haversineDistance(userLat, userLon, lat, lon)

  // Score d'accessibilité
  const accessibilityScore = computeAccessibilityScore(tags)

  return {
    id: `${element.type}_${element.id}`,
    osmId: element.id,
    osmType: element.type,
    name: tags.name || tags['name:fr'] || 'Lieu sans nom',
    lat,
    lon,
    distance,
    distanceFormatted: formatDistance(distance),
    address: buildAddress(tags),
    phone: tags.phone || tags['contact:phone'],
    website: tags.website || tags['contact:website'],
    openingHours: tags.opening_hours,
    cuisine: tags.cuisine,
    description: tags.description || tags['description:fr'],
    wheelchair: tags.wheelchair, // 'yes' | 'limited' | 'no'
    wheelchairToilet: tags['toilets:wheelchair'],
    accessibilityScore,
    tags,
    // Faux rating pour la démo (OSM n'a pas de système de notes)
    rating: generateRating(element.id),
    reviewCount: generateReviewCount(element.id),
  }
}

function buildAddress(tags) {
  const parts = []
  if (tags['addr:housenumber'] && tags['addr:street']) {
    parts.push(`${tags['addr:housenumber']} ${tags['addr:street']}`)
  } else if (tags['addr:street']) {
    parts.push(tags['addr:street'])
  }
  if (tags['addr:postcode']) parts.push(tags['addr:postcode'])
  if (tags['addr:city']) parts.push(tags['addr:city'])
  return parts.join(', ') || null
}

function computeAccessibilityScore(tags) {
  let score = 0
  if (tags.wheelchair === 'yes') score += 40
  else if (tags.wheelchair === 'limited') score += 20
  if (tags['toilets:wheelchair'] === 'yes') score += 20
  if (tags['hearing_loop'] === 'yes') score += 10
  if (tags.tactile_paving === 'yes') score += 10
  if (tags['blind:description'] === 'yes') score += 10
  if (tags['deaf_loop'] === 'yes') score += 10
  return Math.min(score, 100)
}

// Génère un faux rating déterministe basé sur l'ID OSM
function generateRating(id) {
  const seed = parseInt(String(id).slice(-3)) || 0
  return Math.round((3.5 + (seed % 15) / 10) * 10) / 10
}

function generateReviewCount(id) {
  const seed = parseInt(String(id).slice(-4)) || 0
  return 10 + (seed % 490)
}

/**
 * Résout une recherche textuelle en catégorie
 */
export function resolveCategory(query) {
  const q = query.toLowerCase().trim()
  
  // Correspondance directe avec les catégories
  const direct = CATEGORIES.find((c) => c.id === q || c.label.toLowerCase() === q)
  if (direct) return direct

  // Synonymes
  const synonym = SEARCH_SYNONYMS[q]
  if (synonym) return CATEGORIES.find((c) => c.id === synonym)

  // Recherche partielle dans les labels et descriptions
  return CATEGORIES.find(
    (c) =>
      c.label.toLowerCase().includes(q) ||
      c.description.toLowerCase().includes(q) ||
      q.includes(c.id)
  )
}

/**
 * Recherche des lieux via Overpass API
 */
export async function searchPlaces({ lat, lon, category, radius = 2000, filters = {} }) {
  if (!category) return []

  const query = buildOverpassQuery(category.tags, lat, lon, radius)

  try {
    const response = await axios.post(OVERPASS_URL, `data=${encodeURIComponent(query)}`, {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      timeout: 30000,
    })

    let places = response.data.elements
      .map((el) => osmToPlace(el, lat, lon))
      .filter(Boolean)
      .filter((p) => p.name !== 'Lieu sans nom' || p.address)

    // Dédoublonner par position approximative
    const seen = new Set()
    places = places.filter((p) => {
      const key = `${p.lat.toFixed(4)}_${p.lon.toFixed(4)}`
      if (seen.has(key)) return false
      seen.add(key)
      return true
    })

    // Appliquer les filtres
    if (filters.wheelchair) {
      places = places.filter((p) => p.wheelchair === 'yes' || p.wheelchair === 'limited')
    }

    if (filters.openNow) {
      // Heuristique simple : on garde tous les lieux qui ont des horaires
      // (on ne peut pas vraiment savoir s'ils sont ouverts sans parser les horaires)
      places = places.filter((p) => p.openingHours)
    }

    // Tri
    switch (filters.sortBy) {
      case 'name':
        places.sort((a, b) => a.name.localeCompare(b.name, 'fr'))
        break
      case 'rating':
        places.sort((a, b) => b.rating - a.rating)
        break
      case 'distance':
      default:
        places.sort((a, b) => a.distance - b.distance)
        break
    }

    return places
  } catch (error) {
    console.error('Overpass API error:', error)
    throw new Error('Impossible de récupérer les lieux. Réessayez dans un instant.')
  }
}

/**
 * Géocode une adresse ou ville via Nominatim
 */
export async function geocodeAddress(query) {
  try {
    const response = await axios.get(`${NOMINATIM_URL}/search`, {
      params: {
        q: query,
        format: 'json',
        limit: 5,
        'accept-language': 'fr',
      },
      headers: { 'User-Agent': 'GoodMaps/1.0 (educational project)' },
    })
    return response.data.map((r) => ({
      lat: parseFloat(r.lat),
      lon: parseFloat(r.lon),
      displayName: r.display_name,
      type: r.type,
    }))
  } catch (error) {
    console.error('Nominatim error:', error)
    return []
  }
}

/**
 * Obtient la position actuelle de l'utilisateur
 */
export function getCurrentPosition() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('La géolocalisation n\'est pas supportée par votre navigateur.'))
      return
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => resolve({ lat: pos.coords.latitude, lon: pos.coords.longitude }),
      (err) => {
        switch (err.code) {
          case err.PERMISSION_DENIED:
            reject(new Error('Accès à la localisation refusé.'))
            break
          case err.POSITION_UNAVAILABLE:
            reject(new Error('Position indisponible.'))
            break
          default:
            reject(new Error('Erreur de géolocalisation.'))
        }
      },
      { timeout: 10000, maximumAge: 60000, enableHighAccuracy: false }
    )
  })
}

/**
 * Génère des recommandations basées sur l'historique
 */
export function generateRecommendations(searchHistory, favorites) {
  const categoryFrequency = {}

  // Analyse de l'historique
  searchHistory.forEach((query) => {
    const cat = resolveCategory(query)
    if (cat) {
      categoryFrequency[cat.id] = (categoryFrequency[cat.id] || 0) + 2
    }
  })

  // Analyse des favoris
  favorites.forEach((fav) => {
    if (fav.categoryId) {
      categoryFrequency[fav.categoryId] = (categoryFrequency[fav.categoryId] || 0) + 1
    }
  })

  // Retourne les catégories triées par fréquence
  return Object.entries(categoryFrequency)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 3)
    .map(([id]) => id)
}
