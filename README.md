# Portfolio Lucie Thiébault

Portfolio professionnel de Lucie Thiébault - Photographe, Vidéaste et Community Manager

## 🚀 Technologies

- **Frontend**: Next.js 15 (App Router), TypeScript, TailwindCSS
- **Animations**: Framer Motion
- **CMS**: Sanity.io
- **Formulaire**: React Hook Form + Zod
- **Email**: Resend
- **Galeries**: PhotoSwipe
- **Hébergement**: Vercel

## 📁 Structure du Projet

```
portfolio-lucie/
├── app/                      # Pages Next.js (App Router)
│   ├── page.tsx             # Page Accueil
│   ├── services/            # Page Services
│   ├── projets/             # Page Projets
│   ├── contact/             # Page Contact
│   ├── api/contact/         # API envoi email
│   └── studio/              # Sanity Studio
├── components/
│   ├── layout/              # Header, Footer
│   ├── home/                # Hero, About, Process
│   ├── projets/             # Galeries, Témoignages
│   ├── contact/             # Formulaire
│   └── ui/                  # Boutons, Marquee
├── lib/
│   ├── sanity/              # Configuration Sanity
│   └── validations/         # Schémas Zod
└── public/
    └── images/
        └── mockups/         # Images mockups téléphone
```

## 🛠️ Installation

### 1. Installer les dépendances

```bash
npm install
```

### 2. Configuration des variables d'environnement

Créer un fichier `.env.local` :

```env
# Sanity
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2024-01-01
SANITY_API_TOKEN=your_token

# Email (Resend)
RESEND_API_KEY=your_resend_api_key
CONTACT_EMAIL=lucie.thiebault@outlook.fr
```

### 3. Lancer le projet

```bash
npm run dev
```

Site accessible sur [http://localhost:3000](http://localhost:3000)

Sanity Studio accessible sur [http://localhost:3000/studio](http://localhost:3000/studio)

## 📸 Assets à Ajouter

Remplacer les placeholders dans `public/images/` :

### Images principales
- `logo-ie.svg` - Logo "ie" stylisé
- `logo-circle.svg` - Logo circulaire
- `portrait-lucie.jpg` - Photo portrait
- `workflow-schema.png` - Schéma process 5 étapes

### Mockups téléphone
- `mockups/mockup-feed-acf.png`
- `mockups/mockup-feed-pro.png`
- `mockups/mockup-feed-bde.png`
- `mockups/mockup-video-mitch.png`
- `mockups/mockup-video-parcelle.png`
- `mockups/mockup-video-acf.png`
- `mockups/mockup-result-tiktok.png`
- `mockups/mockup-result-insta.png`

## 🎨 Gestion du Contenu (CMS)

Lucie peut gérer le contenu via Sanity Studio (`/studio`) :

- Projets (ajouter/modifier/supprimer)
- Services (modifier descriptions)
- Témoignages (ajouter avis clients)
- Section À Propos (modifier bio, compétences)
- Informations de contact

## 🚀 Déploiement sur Vercel

1. Pousser sur GitHub
2. Importer sur [vercel.com](https://vercel.com)
3. Ajouter les variables d'environnement
4. Déployer !

## 📧 Configuration Email (Resend)

1. Créer compte sur [resend.com](https://resend.com)
2. Obtenir clé API
3. Ajouter dans `.env.local`

## 📚 Scripts

```bash
npm run dev          # Développement
npm run build        # Build production
npm run start        # Lancer production
npm run lint         # Linter
```

## 🎨 Palette de Couleurs

```css
Violet:      #6B4C9A
Jaune/Vert:  #D4E5A8
Gris foncé:  #2C2C2C
Gris clair:  #F5F5F5
```

## 📄 Pages

- `/` - Accueil
- `/services` - Services
- `/projets` - Projets + Témoignages
- `/contact` - Contact
- `/studio` - CMS Sanity

---

© 2025 Lucie Thiébault - Tous droits réservés
