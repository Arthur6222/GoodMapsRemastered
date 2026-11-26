# 🗺️ GoodMaps

> **GoodMaps** est une application web de cartographie intelligente qui aide les utilisateurs à découvrir des endroits autour d'eux selon leurs envies — restaurants, parcs, théâtres, musées et bien plus encore.

[![CI/CD](https://github.com/VOTRE-USERNAME/goodmaps/actions/workflows/ci-cd.yml/badge.svg)](https://github.com/VOTRE-USERNAME/goodmaps/actions)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![React](https://img.shields.io/badge/React-18-blue.svg)](https://reactjs.org)
[![Vite](https://img.shields.io/badge/Vite-5-purple.svg)](https://vitejs.dev)
[![WCAG 2.1 AA](https://img.shields.io/badge/WCAG-2.1%20AA-green.svg)](https://www.w3.org/WAI/WCAG21/quickref/)

---

## 📋 Table des matières

- [Fonctionnalités](#-fonctionnalités)
- [Stack Technique](#-stack-technique)
- [Architecture](#-architecture)
- [Outils IA utilisés](#-outils-ia-utilisés)
- [Installation](#-installation)
- [Variables d'environnement](#-variables-denvironnement)
- [Scripts disponibles](#-scripts-disponibles)
- [DevOps & CI/CD](#-devops--cicd)
- [Accessibilité](#-accessibilité-handicap)
- [Fonctionnalités avancées](#-fonctionnalités-avancées)
- [Structure du projet](#-structure-du-projet)
- [Sécurité](#-sécurité)

---

## ✨ Fonctionnalités

### Core
| Fonctionnalité | Description |
|---|---|
| 🔍 **Recherche intelligente** | Saisie libre avec résolution de synonymes (ex: "bar" → catégorie Divertissement) |
| 🗺️ **Carte interactive** | Leaflet + OpenStreetMap — 100% gratuit, aucune clé API requise |
| 📍 **Géolocalisation** | Détection automatique ou manuelle de la position, avec auto-autorisation |
| 📏 **Rayon configurable** | De 500m à 20km — slider + boutons prédéfinis |
| 🎙️ **Recherche vocale** | Web Speech API (Chrome/Edge) — reconnaissance en français |
| 🏷️ **9 catégories** | Divertissement, Restauration, Culture, Sport, Nature, Shopping, Santé, Transports, Hébergement |
| ❤️ **Favoris** | Sauvegarde locale persistante (localStorage via Zustand) |

### Filtres & Tri
- Tri par **distance**, **nom (A-Z)** ou **popularité**
- Filtre **PMR** (accessibilité fauteuil roulant)
- Filtre **horaires** (lieux avec horaires OSM renseignés)

### Carte
- Marqueurs SVG personnalisés par catégorie avec émoji
- Popup détaillée au clic (nom, note, distance, adresse, téléphone, site web)
- Cercle de rayon de recherche animé
- Animation de vol (`flyTo`) lors de la sélection d'un lieu

---

## 🛠️ Stack Technique

### Frontend
| Technologie | Version | Rôle |
|---|---|---|
| **React** | 18 | Framework UI |
| **Vite** | 5 | Bundler & Dev server |
| **React Leaflet** | 4 | Carte interactive |
| **Leaflet** | 1.9 | Moteur de carte |
| **Zustand** | 4 | State management global + persistance |
| **TanStack Query** | 5 | Cache & gestion des requêtes asynchrones |
| **React Router** | 6 | Routage SPA |
| **Tailwind CSS** | 4 | Styles utilitaires |
| **Framer Motion** | — | Animations |
| **Lucide React** | — | Icônes |
| **React Hot Toast** | — | Notifications |
| **Axios** | — | Client HTTP |
| **clsx** | — | Fusion conditionnelle de classes |

### APIs externes (100% gratuites)
| API | Usage |
|---|---|
| **Overpass API** (OpenStreetMap) | Données des lieux (bars, restaurants, musées…) |
| **Nominatim** (OpenStreetMap) | Géocodage d'adresses |
| **OpenStreetMap Tiles** | Tuiles de carte |

---

## 🏗️ Architecture

```
src/
├── components/          # Composants réutilisables
│   ├── Navbar.jsx       # Barre de navigation + thème dark/light
│   ├── SearchBar.jsx    # Recherche avec suggestions, historique, vocal
│   ├── MapView.jsx      # Carte Leaflet avec marqueurs personnalisés
│   ├── Sidebar.jsx      # Panneau latéral résultats/favoris
│   ├── PlaceCard.jsx    # Carte d'un lieu (liste)
│   ├── PlacePopup.jsx   # Popup d'info sur la carte
│   ├── CategoryChips.jsx # Boutons de catégories (avec recommandations)
│   ├── RadiusSlider.jsx  # Sélecteur de rayon
│   ├── FilterPanel.jsx   # Filtres avancés (PMR, ouvert, tri)
│   ├── LocateButton.jsx  # Bouton de géolocalisation
│   ├── StarRating.jsx    # Composant étoiles
│   └── Logo.jsx         # Logo SVG animé
│
├── pages/
│   ├── MapPage.jsx        # Page principale avec carte
│   ├── FavoritesPage.jsx  # Page favoris dédiée
│   └── AccessibilityPage.jsx # Page options accessibilité
│
├── hooks/
│   ├── usePlaces.js       # Hook recherche de lieux + recommandations
│   ├── useGeolocation.js  # Hook géolocalisation avec permissions
│   └── useAccessibility.js # Hook options d'accessibilité
│
├── store/
│   └── useAppStore.js     # Store Zustand (état global + persistance)
│
├── services/
│   └── placesService.js   # Appels API Overpass/Nominatim, utilitaires
│
├── constants/
│   └── categories.js      # Catégories, synonymes, options
│
├── App.jsx                # Routeur + providers
├── main.jsx               # Point d'entrée
└── index.css              # Styles globaux + overrides Leaflet
```

### Flux de données
```
Utilisateur → SearchBar → resolveCategory() → Zustand Store
                                               ↓
                                         useQuery (TanStack)
                                               ↓
                                     Overpass API (OSM)
                                               ↓
                              MapView (marqueurs) + Sidebar (liste)
```

---

## 🤖 Outils IA utilisés

| Outil | Usage dans le projet |
|---|---|
| **Antigravity (Google DeepMind)** | Génération de l'intégralité du code : composants React, hooks, services, store Zustand, configuration DevOps |
| **Préprompt initial** | Description complète de l'application : « Application de cartographie React avec recherche intelligente par catégorie, géolocalisation, rayon configurable, système d'accessibilité PMR, favoris, recommandations basées sur l'historique, interface responsive, CI/CD GitHub Actions » |
| **Canva** | Maquette UI de référence utilisée comme guide de design |

### Méthodologie de développement assisté par IA
1. **Spécification** : Description détaillée des besoins à l'IA en langage naturel
2. **Architecture** : L'IA propose et génère la structure complète du projet
3. **Génération incrémentale** : Chaque composant généré avec ses props, hooks, et tests d'accessibilité
4. **Révision** : Validation humaine de la cohérence et de la logique métier
5. **Itération** : Corrections et améliorations via des prompts ciblés

---

## 🚀 Installation

### Prérequis
- **Node.js** ≥ 18.0
- **npm** ≥ 9.0
- Un navigateur moderne (Chrome, Firefox, Edge, Safari)

### Cloner et démarrer

```bash
# Cloner le dépôt
git clone https://github.com/VOTRE-USERNAME/goodmaps.git
cd goodmaps

# Installer les dépendances
npm install

# Copier les variables d'environnement
cp .env.example .env

# Démarrer le serveur de développement
npm run dev
```

L'application sera disponible sur **http://localhost:3000**

---

## 🔧 Variables d'environnement

Créez un fichier `.env` à la racine (voir `.env.example`) :

```env
# API Overpass (OpenStreetMap) — gratuit, aucune clé requise
VITE_OVERPASS_API_URL=https://overpass-api.de/api/interpreter

# Nominatim pour le géocodage — gratuit
VITE_NOMINATIM_URL=https://nominatim.openstreetmap.org
```

> **Note** : Ces APIs sont 100% gratuites et ne nécessitent aucun compte.

---

## 📦 Scripts disponibles

```bash
npm run dev      # Serveur de développement (port 3000)
npm run build    # Build de production (dossier dist/)
npm run preview  # Prévisualisation du build
npm run lint     # Analyse ESLint + règles d'accessibilité jsx-a11y
```

---

## ⚙️ DevOps & CI/CD

### Pipeline GitHub Actions

Le projet inclut deux workflows :

#### `ci-cd.yml` — Pipeline principal
```
Push/PR → Lint + Tests → Build → Deploy (GitHub Pages) → Audit Lighthouse
```

| Job | Déclencheur | Actions |
|---|---|---|
| **quality** | Push + PR | ESLint, tests unitaires |
| **build** | Après quality | `npm run build`, upload artifact |
| **deploy** | Push sur `main` | Déploiement GitHub Pages automatique |
| **lighthouse** | Après deploy | Audit performance + accessibilité |

#### `security.yml` — Audit de sécurité
- Scan hebdomadaire des vulnérabilités npm (`npm audit`)
- Review des dépendances sur les PRs

### Déploiement GitHub Pages

1. Dans les **Settings** du repo → **Pages**
2. Source : **GitHub Actions**
3. Chaque push sur `main` déclenche un déploiement automatique

---

## ♿ Accessibilité (Handicap)

GoodMaps a été conçu avec l'accessibilité comme priorité absolue, conformément aux normes **WCAG 2.1 niveau AA**.

### Conformité technique
| Critère | Implémentation |
|---|---|
| **Navigation clavier** | Tab, Shift+Tab, Enter, Espace, Échap fonctionnels partout |
| **ARIA** | `role`, `aria-label`, `aria-live`, `aria-expanded`, `aria-current`, `aria-pressed` |
| **Focus visible** | Outline 3px violet sur tous les éléments interactifs |
| **Contrastes** | Ratio minimum 4.5:1 sur tout le texte |
| **Alt text** | Attributs `aria-hidden` sur icônes décoratives, `aria-label` sur toutes les actions |
| **Skip links** | Lien "Aller au contenu principal" dès le premier Tab |
| **Live regions** | `aria-live="polite"` pour les mises à jour dynamiques (compteurs, annonces) |
| **Réduction de mouvement** | `prefers-reduced-motion` respecté dans les animations |
| **Contraste élevé** | Option dédiée dans les paramètres d'accessibilité |

### Fonctionnalités PMR (Personnes à Mobilité Réduite)
- **Filtre PMR** : Affiche uniquement les lieux accessibles en fauteuil roulant (données OSM `wheelchair=yes/limited`)
- **Badge accessibilité** : Visible sur chaque carte de lieu
- **Page dédiée** : `/accessibilite` avec tous les paramètres d'accessibilité
  - Mode accessibilité global (cibles plus larges, focus renforcé)
  - 4 niveaux de taille de texte
  - Mode contraste élevé
  - Mode lecteur d'écran (NVDA, JAWS, VoiceOver)
- **Bouton PMR rapide** : Sur la carte principale pour activer/désactiver en un clic

---

## 🧠 Fonctionnalités avancées

### Mémorisation
- **Historique des recherches** : 10 dernières requêtes sauvegardées en localStorage
- **Favoris persistants** : Conservation entre les sessions
- **Paramètres** : Rayon, filtres, thème, accessibilité sauvegardés

### Recommandations
L'algorithme de recommandation analyse :
1. La **fréquence des recherches** passées (poids ×2)
2. Les **catégories des favoris** (poids ×1)

Et suggère les 3 catégories les plus pertinentes en tête des chips, marquées d'un point violet.

### Cache intelligent
TanStack Query met en cache les résultats **5 minutes** pour éviter des appels API redondants à la même zone.

---

## 🔒 Sécurité

| Mesure | Détail |
|---|---|
| **Pas de clés API exposées** | APIs gratuites Overpass + Nominatim, aucune clé secrète |
| **Variables d'environnement** | `.env` dans `.gitignore`, exemple fourni dans `.env.example` |
| **Sanitisation** | Toutes les données OSM sont affichées en texte pur (pas de `dangerouslySetInnerHTML`) |
| **CORS** | APIs publiques — pas de proxy requis |
| **CSP** | Headers configurables pour le déploiement |
| **npm audit** | Pipeline de sécurité hebdomadaire automatisé |
| **Liens externes** | `rel="noopener noreferrer"` sur tous les `target="_blank"` |

---

## 📄 Licence

MIT — Projet éducatif EPSI SN3, cours "Coder avec l'IA Générative"

---

## 👨‍💻 Auteur

Projet réalisé dans le cadre du cours **Coder avec l'IA Générative** à l'EPSI.

**Stack choisie** : React + Vite + Tailwind CSS + Leaflet + Zustand  
**Approche** : Développement 100% assisté par IA avec révision et validation humaine  
**APIs** : OpenStreetMap (Overpass + Nominatim) — entièrement gratuites
#   G o o d m a p s  
 #   G o o d M a p s R e m a s t e r e d  
 #   G o o d M a p s R e m a s t e r e d  
 #   G o o d M a p s R e m a s t e r e d  
 