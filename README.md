# 🗺️ GoodMaps

> **GoodMaps** est une application web de cartographie intelligente qui aide les utilisateurs à découvrir des endroits autour d'eux selon leurs envies — restaurants, parcs, théâtres, musées et bien plus encore.

[![CI/CD](https://github.com/Arthur6222/GoodMapsRemastered/actions/workflows/ci-cd.yml/badge.svg)](https://github.com/Arthur6222/GoodMapsRemastered/actions)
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