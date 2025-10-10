# 🌍 DCARD - Landing Page

> **Site de présentation et marketing pour DCARD**  
> Une plateforme innovante pour les transferts de valeur dans la diaspora africaine

[![Next.js](https://img.shields.io/badge/Next.js-14.0.0-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.0-38B2AC)](https://tailwindcss.com/)
[![Three.js](https://img.shields.io/badge/Three.js-0.158-000000)](https://threejs.org/)

## 🎯 **Vue d'ensemble**

DCARD est une solution innovante qui facilite les transferts de valeur entre les diasporas africaines et leurs pays d'origine. Cette landing page présente notre vision, nos services et notre impact social.

### **🌐 Fonctionnalités principales**

- **🌍 Globe 3D interactif** - Visualisation immersive des transferts
- **🌐 Multi-langue** - Support FR/EN/ES avec persistance
- **📱 Design responsive** - Optimisé mobile, tablette, desktop
- **⚡ Performance** - Chargement rapide et optimisé
- **🔒 Sécurité** - Headers CSP et HTTPS

## 🚀 **Technologies utilisées**

### **Frontend**
- **Next.js 14** - Framework React avec App Router
- **TypeScript** - Typage statique et sécurité
- **Tailwind CSS** - Framework CSS utilitaire
- **Three.js** - Rendu 3D et animations WebGL
- **Framer Motion** - Animations fluides

### **Déploiement**
- **Netlify** - Hébergement et déploiement automatique
- **Static Export** - Génération de fichiers statiques
- **CDN** - Distribution mondiale du contenu

## 📁 **Structure du projet**

```
landingdcard/
├── app/                    # Pages Next.js (App Router)
│   ├── page.tsx           # Page d'accueil
│   ├── business/          # Page Business B2B
│   ├── retail/            # Page Retail C2B
│   ├── resources/         # Centre de ressources
│   └── layout.tsx         # Layout principal
├── components/            # Composants React réutilisables
│   ├── Globe3D.tsx       # Globe 3D interactif
│   ├── Header.tsx        # Navigation principale
│   ├── HeroSection.tsx   # Section héro
│   ├── FeaturesSection.tsx # Présentation des fonctionnalités
│   └── ...
├── contexts/             # Contextes React
│   └── LanguageContext.tsx # Gestion des langues
├── utils/               # Utilitaires
│   ├── translations.ts  # Traductions multi-langues
│   └── geoJsonToThree.ts # Conversion données géographiques
├── public/              # Assets statiques
├── netlify.toml         # Configuration Netlify
└── package.json         # Dépendances et scripts
```

## 🛠️ **Installation et développement**

### **Prérequis**
- Node.js 18+ 
- npm 9+

### **Installation**
```bash
# Cloner le projet
git clone <repository-url>
cd landingdcard

# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev
```

### **Scripts disponibles**
```bash
npm run dev      # Serveur de développement (localhost:3000)
npm run build    # Build de production
npm run lint     # Vérification du code
npm run start    # Serveur de production
```

## 🌐 **Pages disponibles**

### **🏠 Accueil (`/`)**
- Présentation de DCARD
- Globe 3D interactif
- Formulaire d'inscription
- Compteur de membres

### **💼 Business (`/business`)**
- Solutions B2B pour entreprises
- API DCARD et intégration
- Partenariats stratégiques
- Engagements qualité

### **🛒 Retail (`/retail`)**
- Solutions C2B pour particuliers
- Workflows numériques et physiques
- Guides utilisateur
- Téléchargement app mobile

### **📚 Ressources (`/resources`)**
- Documents officiels DCARD
- Guides utilisateurs
- Ressources développeurs
- Communauté et support

## 🌍 **Support multi-langues**

Le site supporte 3 langues avec persistance automatique :

- **🇫🇷 Français** (défaut)
- **🇬🇧 Anglais** 
- **🇪🇸 Espagnol**

Les traductions sont centralisées dans `utils/translations.ts` et la langue choisie est sauvegardée dans le localStorage.

## 🎨 **Design et UX**

### **Palette de couleurs**
- **Primaire** : Bleu (#3B82F6)
- **Secondaire** : Violet (#8B5CF6)
- **Accent** : Cyan (#06B6D4)
- **Fond** : Dégradé sombre avec globe 3D

### **Composants clés**
- **Globe 3D** : Visualisation interactive des transferts
- **Cartes glassmorphism** : Effets de transparence et flou
- **Animations** : Transitions fluides et micro-interactions
- **Responsive** : Adaptation mobile-first

## ⚡ **Optimisations**

### **Performance**
- **Code splitting** automatique
- **Lazy loading** des composants
- **Optimisation images** Next.js
- **Cache agressif** pour les assets statiques

### **SEO**
- **Meta tags** optimisés
- **Sitemap** automatique
- **Schema.org** markup
- **URLs** propres et descriptives

### **Sécurité**
- **CSP headers** configurés
- **HTTPS** forcé
- **XSS protection**
- **Clickjacking** protection

## 🚀 **Déploiement**

### **Netlify (Recommandé)**
```bash
# Build automatique sur push
git push origin main

# Configuration dans netlify.toml :
# - Build command: npm run build
# - Publish directory: out
# - Node version: 18
```

### **Variables d'environnement**
```env
NODE_ENV=production
NEXT_TELEMETRY_DISABLED=1
```

### **Headers de sécurité**
Les headers CSP sont configurés dans `netlify.toml` pour :
- Sécurité renforcée
- Cache optimisé
- Performance améliorée

## 📊 **Monitoring et Analytics**

### **Métriques de performance**
- **Core Web Vitals** optimisés
- **Lighthouse Score** > 90
- **First Contentful Paint** < 2s
- **Largest Contentful Paint** < 2.5s

### **Analytics (optionnel)**
Pour ajouter Google Analytics :
```typescript
// Dans layout.tsx
import { GoogleAnalytics } from '@next/third-parties/google'

<GoogleAnalytics gaId="G-XXXXXXXXXX" />
```

## 🤝 **Contribution**

### **Workflow de développement**
1. Fork du repository
2. Créer une branche feature
3. Développer et tester
4. Pull request vers main

### **Standards de code**
- **TypeScript** strict
- **ESLint** et **Prettier** configurés
- **Conventional Commits**
- **Tests** unitaires (optionnel)

## 📞 **Support**

### **Contact**
- **Email** : contact@dcard.io
- **Site** : https://dcard.io
- **GitHub** : [Repository URL]

### **Documentation**
- **API** : [Documentation API]
- **Design System** : [Figma Link]
- **Changelog** : [CHANGELOG.md]

## 📄 **Licence**

Ce projet est sous licence [MIT License](LICENSE).

---

**Développé avec ❤️ pour la diaspora africaine**

*DCARD - Reconnecter les diasporas à leurs racines, avec confiance.*