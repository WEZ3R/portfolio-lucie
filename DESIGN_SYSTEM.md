# DESIGN SYSTEM - Portfolio Lucie Thiébault

## Table des matières
1. [Palette de couleurs](#palette-de-couleurs)
2. [Typographie](#typographie)
3. [Composants UI](#composants-ui)
4. [Sections par page](#sections-par-page)
5. [Éléments graphiques décoratifs](#éléments-graphiques-décoratifs)
6. [Espacements et grilles](#espacements-et-grilles)
7. [Animations](#animations)
8. [Guidelines d'utilisation](#guidelines-dutilisation)

---

## Palette de couleurs

### Configuration Tailwind (tailwind.config.ts)

| Nom | Variable Tailwind | Code Hex | Usage |
|-----|------------------|----------|-------|
| **Primary** (Violet) | `primary` | `#6B4C9A` | Couleur principale, titres, accents |
| Primary Light | `primary-light` | `#8B6CBA` | Variantes hover, états actifs |
| Primary Dark | `primary-dark` | `#4B2C7A` | Variantes hover buttons |
| **Secondary** (Vert anis) | `secondary` | `#D4E5A8` | Couleur secondaire, accents, CTA |
| Secondary Light | `secondary-light` | `#E4F5B8` | Variantes claires |
| Secondary Dark | `secondary-dark` | `#C4D598` | Variantes hover |
| **Dark** (Gris foncé) | `dark` | `#2C2C2C` | Texte, backgrounds sombres |
| Dark Light | `dark-light` | `#3C3C3C` | Variantes de gris foncé |
| **Light** (Gris clair) | `light` | `#F5F5F5` | Backgrounds clairs, sections alternées |
| Light Dark | `light-dark` | `#E5E5E5` | Bordures, séparateurs |

### Usage des couleurs par contexte

#### Backgrounds
- **bg-light** (`#F5F5F5`) : Sections Hero, Process, Testimonials
- **bg-dark** (`#2C2C2C`) : Sections About, Contact form, Footer
- **bg-primary** (`#6B4C9A`) : About CTA, Marquee banner, Project galleries
- **bg-secondary** (`#D4E5A8`) : Header, CTA sections

#### Text
- **text-primary** (`#6B4C9A`) : Titres principaux, logo, liens actifs
- **text-secondary** (`#D4E5A8`) : Accents sur fond sombre, bullets, icônes
- **text-dark** (`#2C2C2C`) : Texte principal sur fond clair
- **text-white** : Texte sur fonds sombres (dark, primary)

#### États et interactions
- **hover:bg-secondary** : Hover sur icônes sociales
- **focus:border-primary** : Focus sur inputs de formulaire
- **text-primary** : Liens actifs dans navigation

---

## Typographie

### Familles de polices

**Configuration** (app/layout.tsx)
```typescript
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
```

| Police | Usage | Variable CSS |
|--------|-------|--------------|
| **Geist Sans** | Texte principal, UI | `var(--font-geist-sans)` |
| **Geist Mono** | Code, éléments techniques | `var(--font-geist-mono)` |
| **Georgia (serif)** | Nom "Lucie", touches italiques élégantes | `Georgia, serif` |

### Hiérarchie typographique

#### H1 - Titres de pages
```tsx
className="text-6xl md:text-7xl lg:text-8xl font-black text-primary"
```
- **Tailles** : 60px (mobile) → 70px (tablet) → 80px (desktop)
- **Poids** : 900 (font-black)
- **Couleur** : text-primary
- **Exemples** : "CONTACTE-MOI", "PROJETS", "SERVICES"

#### H2 - Titres de sections majeures
```tsx
className="text-4xl md:text-5xl lg:text-6xl font-black"
```
- **Tailles** : 36px → 48px → 60px
- **Poids** : 900 (font-black)
- **Couleur** : text-dark ou text-white selon background
- **Exemples** : "HELLO, MOI C'EST Lucie", "COMMENT SE PASSE LA COLLABORATION?"

#### H3 - Sous-titres
```tsx
className="text-3xl md:text-4xl font-black"
```
- **Tailles** : 30px → 36px
- **Poids** : 900 (font-black)
- **Exemples** : "TU VEUX EN SAVOIR PLUS !", "les résultats"

#### Nom de marque "Lucie Thiébault"
```tsx
className="text-5xl md:text-6xl lg:text-7xl font-bold"
style={{ fontFamily: 'Georgia, serif' }}
```
- **Police** : Georgia (serif)
- **Style** : italic
- **Couleur** : text-primary

#### Logo "ie" (Header)
```tsx
className="text-4xl font-bold text-primary italic"
style={{ fontFamily: 'Georgia, serif' }}
```

#### Body text - Paragraphes
```tsx
className="text-base md:text-lg text-dark/70"
```
- **Tailles** : 16px → 18px
- **Couleur** : text-dark/70 (70% opacité) ou text-white/90
- **Line-height** : leading-relaxed

#### Small text
```tsx
className="text-xs md:text-sm text-dark/70"
```
- **Tailles** : 12px → 14px
- **Usage** : Descriptions des étapes, sous-titres

#### Navigation links
```tsx
className="text-sm font-bold tracking-wide"
```
- **Taille** : 14px
- **Poids** : 700 (font-bold)
- **Espacement** : tracking-wide

---

## Composants UI

### Button Component
**Fichier** : `components/ui/Button.tsx`

#### Variante Primary
```tsx
variant="primary"
className="bg-primary text-white hover:bg-primary-dark"
```
- **Background** : bg-primary (`#6B4C9A`)
- **Text** : text-white
- **Hover** : hover:bg-primary-dark (`#4B2C7A`)
- **Padding** : px-8 py-4 (32px horizontal, 16px vertical)
- **Border-radius** : rounded-full
- **Shadow** : shadow-md, hover:shadow-lg
- **Transition** : hover:scale-105

#### Variante Secondary
```tsx
variant="secondary"
className="bg-secondary text-dark hover:bg-secondary-dark"
```
- **Background** : bg-secondary (`#D4E5A8`)
- **Text** : text-dark (`#2C2C2C`)
- **Hover** : hover:bg-secondary-dark (`#C4D598`)

#### Base styles
```tsx
baseStyles = 'px-8 py-4 rounded-full font-bold text-sm md:text-base transition-all duration-300 hover:scale-105 shadow-md hover:shadow-lg'
```

### MarqueeText Component
**Fichier** : `components/ui/MarqueeText.tsx`

```tsx
<MarqueeText text="communication digitale • vidéos • stratégie social média • photos" />
```
- **Animation** : Défilement horizontal infini
- **Duration** : 20 secondes
- **Background** : bg-primary
- **Text color** : text-white
- **Padding** : py-4
- **Font** : text-lg font-bold

### ContactForm Component
**Fichier** : `components/contact/ContactForm.tsx`

#### Input fields
```tsx
className="w-full px-4 py-3 rounded-lg border border-dark/20
          focus:border-primary focus:outline-none
          focus:ring-2 focus:ring-primary/20 transition-all"
```
- **Padding** : px-4 py-3
- **Border** : border-dark/20 (20% opacity)
- **Border-radius** : rounded-lg
- **Focus** : border-primary, ring-2 ring-primary/20

#### Labels
```tsx
className="block text-sm font-medium mb-2"
```

#### Error messages
```tsx
className="mt-1 text-sm text-red-600"
```

#### Success/Error alerts
```tsx
// Success
className="p-4 rounded-lg bg-green-100 text-green-800"

// Error
className="p-4 rounded-lg bg-red-100 text-red-800"
```

### ProjectGallery Component
**Fichier** : `components/projets/ProjectGallery.tsx`

```tsx
<ProjectGallery
  title="communication digitale"
  subtitle="gestion des réseaux sociaux"
  projects={projects}
  backgroundColor="bg-primary text-white"
/>
```

#### Project cards
```tsx
className="relative aspect-[9/16] bg-dark/10 rounded-lg overflow-hidden cursor-pointer group"
```
- **Aspect ratio** : 9:16 (format mobile/vertical)
- **Border-radius** : rounded-lg
- **Hover** : group-hover:bg-primary/10

#### Grid layout
```tsx
className="grid md:grid-cols-3 gap-8"
```

### Testimonials Component
**Fichier** : `components/projets/Testimonials.tsx`

#### Avatar placeholder
```tsx
<div className="w-24 h-24 rounded-full bg-dark mx-auto mb-4">
  <div className="w-16 h-16 rounded-full bg-white"></div>
</div>
```
- **Outer circle** : 96px × 96px, bg-dark
- **Inner circle** : 64px × 64px, bg-white

---

## Sections par page

### Page d'accueil (/)

#### 1. Hero Section
**Fichier** : `components/home/Hero.tsx`
```tsx
<section className="min-h-screen pt-24 pb-0 bg-light">
```
- **Background** : bg-light (`#F5F5F5`)
- **Padding** : pt-24 (top), pb-0
- **Layout** : grid md:grid-cols-2 gap-12

**Titre principal**
```tsx
className="text-5xl md:text-6xl lg:text-7xl font-black text-dark mb-6 leading-tight"
```

**Logo soleil**
```tsx
<div className="w-32 h-32 rounded-full bg-secondary flex items-center justify-center relative">
  {/* 12 rayons */}
  <span className="text-primary font-bold text-4xl relative z-10">LT</span>
</div>
```

**Bannière marquee**
```tsx
className="bg-primary text-white py-4 text-lg font-bold"
```

#### 2. About Section
**Fichier** : `components/home/About.tsx`
```tsx
<section className="py-20 bg-dark text-white">
```
- **Background** : bg-dark (`#2C2C2C`)
- **Text color** : text-white
- **Padding** : py-20
- **Layout** : grid md:grid-cols-2 gap-12

**Bullets avec accent**
```tsx
<span className="text-secondary mr-3 font-bold">•</span>
```

**CTA integré**
```tsx
className="mt-16 bg-primary text-white py-12 text-center"
```

#### 3. Process Section
**Fichier** : `components/home/Process.tsx`
```tsx
<section className="py-20 bg-light">
```
- **Background** : bg-light (`#F5F5F5`)
- **Padding** : py-20

**Numéros d'étapes**
```tsx
className="text-6xl md:text-7xl font-black text-primary mb-4"
```
- Exemple : "01.", "02.", etc.

**Grid des étapes**
```tsx
className="grid md:grid-cols-5 gap-6"
```

**Workflow schema card**
```tsx
className="bg-white p-8 rounded-lg shadow-lg"
```

### Page Services (/services)

**Fichier** : `app/services/page.tsx`

#### Hero
```tsx
<section className="py-20 bg-light text-center relative">
  <h1 className="text-6xl md:text-7xl lg:text-8xl font-black text-primary">
    SERVICES
  </h1>
  {/* Sun graphic in top right */}
</section>
```

#### Service cards (3 variantes)
```tsx
// Variante 1
backgroundColor='bg-dark text-white'
buttonVariant='primary'

// Variante 2
backgroundColor='bg-primary text-white'
buttonVariant='secondary'

// Variante 3
backgroundColor='bg-light text-dark'
buttonVariant='primary'
```
- **Padding** : py-16 md:py-24
- **Max-width** : max-w-4xl

### Page Projets (/projets)

**Fichier** : `app/projets/page.tsx`

#### Hero (identique)
```tsx
<section className="py-20 bg-light text-center relative">
```

#### Social Media Gallery
```tsx
backgroundColor="bg-primary text-white"
```

#### Video Gallery
```tsx
backgroundColor="bg-light"
```

#### Results Section
```tsx
<section className="py-20 bg-dark text-white">
  <div className="grid md:grid-cols-2 gap-8">
```

**Result cards**
```tsx
className="relative aspect-[9/16] bg-white/10 rounded-lg overflow-hidden"
```

#### CTA Section
```tsx
<section className="py-16 bg-secondary text-center">
```

#### Testimonials
```tsx
<Testimonials />
// Background: bg-light
```

### Page Contact (/contact)

**Fichier** : `app/contact/page.tsx`

#### Hero (identique pattern)
```tsx
<section className="py-20 bg-light text-center relative">
```

#### Contact Form + Info Section
```tsx
<section className="py-20 bg-dark text-white">
  <div className="grid md:grid-cols-2 gap-12">
```

**Social icons**
```tsx
className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center
          hover:bg-secondary hover:text-dark transition-all"
```

### Layout Components

#### Header
**Fichier** : `components/layout/Header.tsx`
```tsx
<header className="fixed top-0 left-0 right-0 z-50 bg-secondary">
  <div className="flex items-center justify-between h-16">
```
- **Background** : bg-secondary (`#D4E5A8`)
- **Height** : h-16 (64px)
- **Position** : fixed, z-50
- **Shadow on scroll** : shadow-md

**Navigation**
```tsx
className="hidden md:flex items-center space-x-10"
```

**Active link**
```tsx
pathname === item.href ? 'text-primary' : 'text-dark hover:text-primary'
```

**Mobile menu**
```tsx
className="md:hidden bg-secondary border-t border-primary/20"
```

#### Footer
**Fichier** : `components/layout/Footer.tsx`
```tsx
<footer className="bg-dark text-white py-12">
  <div className="grid md:grid-cols-3 gap-8 items-center">
```

**Logo soleil (footer version)**
```tsx
<div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center relative">
  {/* 12 rayons */}
  <span className="text-primary font-bold text-2xl relative z-10">LT</span>
</div>
```

**Social icons**
```tsx
className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center
          hover:bg-secondary hover:text-dark transition-all"
```

**Copyright**
```tsx
className="mt-8 pt-8 border-t border-white/20 text-center text-sm text-white/60"
```

---

## Éléments graphiques décoratifs

### 1. Logo Soleil (Sun Rays)

**Version Hero/Footer** - Grande taille
```tsx
<div className="w-32 h-32 rounded-full bg-secondary flex items-center justify-center relative">
  {/* Rayons du soleil - 12 rayons espacés de 30° */}
  {[...Array(12)].map((_, i) => (
    <div
      key={i}
      className="absolute w-1 h-8 bg-secondary"
      style={{
        transform: `rotate(${i * 30}deg) translateY(-40px)`,
      }}
    />
  ))}
  <span className="text-primary font-bold text-4xl relative z-10">LT</span>
</div>
```

**Paramètres**
- **Nombre de rayons** : 12
- **Angle entre rayons** : 30° (360° / 12)
- **Largeur rayon** : w-1 (4px)
- **Hauteur rayon** : h-8 (32px)
- **Distance du centre** : translateY(-40px)
- **Couleur** : bg-secondary (`#D4E5A8`)
- **Centre** : bg-secondary avec texte "LT" en text-primary

**Version Footer** - Taille réduite
```tsx
<div className="w-20 h-20 rounded-full bg-secondary">
  {/* Rayons */}
  <div className="absolute w-0.5 h-6 bg-secondary"
       style={{ transform: `rotate(${i * 30}deg) translateY(-28px)` }} />
  <span className="text-primary font-bold text-2xl">LT</span>
</div>
```

### 2. Soleil SVG (Pages Hero)

**Utilisé dans** : Contact, Projets, Services pages (top-right corner)
```tsx
<div className="absolute top-8 right-8 md:top-12 md:right-12">
  <svg viewBox="0 0 100 100" className="w-24 h-24 md:w-32 md:h-32 text-secondary">
    <circle cx="50" cy="50" r="20" fill="currentColor" />
    {[...Array(12)].map((_, i) => (
      <line
        key={i}
        x1="50"
        y1="50"
        x2="50"
        y2="15"
        stroke="currentColor"
        strokeWidth="3"
        transform={`rotate(${i * 30} 50 50)`}
      />
    ))}
  </svg>
</div>
```

**Paramètres**
- **ViewBox** : 0 0 100 100
- **Tailles** : w-24 h-24 → w-32 h-32
- **Centre** : Cercle r="20" à cx="50" cy="50"
- **Rayons** : 12 lignes de (50,50) à (50,15), strokeWidth="3"
- **Position** : top-8 right-8 → top-12 right-12

### 3. Icônes sociales

**SVG Icons utilisés** : Instagram, LinkedIn, YouTube

**Container**
```tsx
className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center
          hover:bg-secondary hover:text-dark transition-all"
```

**Icône**
```tsx
className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"
```

### 4. Bullet points décoratifs

**Contact page**
```tsx
<span className="text-secondary text-xl">✦</span>
```

**About section**
```tsx
<span className="text-secondary mr-3 font-bold">•</span>
```

---

## Espacements et grilles

### Container
```tsx
className="container mx-auto px-4"
```
- **Padding horizontal** : px-4 (16px)
- **Centrage** : mx-auto

### Section paddings

#### Standard section
```tsx
className="py-20"
```
- **Vertical** : py-20 (80px top + bottom)

#### Large section
```tsx
className="py-16 md:py-24"
```
- **Vertical** : py-16 → py-24 (64px → 96px)

#### Header
```tsx
className="pt-16"
```
- **Top padding** : 64px (pour compenser fixed header)

### Grilles

#### 2 colonnes (Desktop)
```tsx
className="grid md:grid-cols-2 gap-12"
```
- **Gap** : gap-12 (48px)
- **Breakpoint** : md (768px+)

#### 3 colonnes
```tsx
className="grid md:grid-cols-3 gap-8"
```
- **Gap** : gap-8 (32px)

#### 5 colonnes (Process steps)
```tsx
className="grid md:grid-cols-5 gap-6"
```
- **Gap** : gap-6 (24px)

### Marges communes

```tsx
mb-2   // 8px
mb-4   // 16px
mb-6   // 24px
mb-8   // 32px
mb-12  // 48px
mb-16  // 64px
```

---

## Animations

### Framer Motion - Patterns d'animation

#### Fade in from bottom (standard)
```tsx
initial={{ opacity: 0, y: 30 }}
whileInView={{ opacity: 1, y: 0 }}
viewport={{ once: true }}
transition={{ duration: 0.8 }}
```

#### Fade in from left
```tsx
initial={{ opacity: 0, x: -50 }}
animate={{ opacity: 1, x: 0 }}
transition={{ duration: 0.8 }}
```

#### Fade in from right
```tsx
initial={{ opacity: 0, x: 50 }}
animate={{ opacity: 1, x: 0 }}
transition={{ duration: 0.8, delay: 0.2 }}
```

#### Staggered animation (liste)
```tsx
transition={{ delay: index * 0.1 }}
```
- **Usage** : ProjectGallery, Process steps, Testimonials
- **Délai** : index × 0.1s (0s, 0.1s, 0.2s, etc.)

#### Scale animation
```tsx
initial={{ opacity: 0, scale: 0.95 }}
whileInView={{ opacity: 1, scale: 1 }}
viewport={{ once: true }}
transition={{ delay: 0.6 }}
```

#### Mobile menu animation
```tsx
initial={{ opacity: 0, height: 0 }}
animate={{ opacity: 1, height: 'auto' }}
exit={{ opacity: 0, height: 0 }}
transition={{ duration: 0.3 }}
```

#### Marquee animation
```tsx
animate={{ x: [0, -1000] }}
transition={{
  x: {
    repeat: Infinity,
    repeatType: 'loop',
    duration: 20,
    ease: 'linear',
  },
}}
```

### Transitions CSS

#### Standard transitions
```tsx
className="transition-all duration-300"
```

#### Hover scale
```tsx
className="hover:scale-105"
```

#### Color transitions
```tsx
className="transition-colors"
```

---

## Guidelines d'utilisation

### 1. Hiérarchie des couleurs

**Règles de base**
- **Primary** (`#6B4C9A`) pour les titres, le logo, et éléments importants
- **Secondary** (`#D4E5A8`) pour les accents, CTA, et Header
- **Dark** (`#2C2C2C`) pour le texte et backgrounds sombres
- **Light** (`#F5F5F5`) pour les backgrounds clairs, alternance de sections

**Alternance des sections**
```
Hero (light)
→ About (dark)
→ Process (light)
→ CTA (primary/secondary)
```

### 2. Typographie

**Hiérarchie stricte**
1. **H1** : Titres de page (text-6xl → text-8xl, font-black)
2. **H2** : Titres de sections (text-4xl → text-6xl, font-black)
3. **H3** : Sous-titres (text-3xl → text-4xl, font-black)
4. **Body** : Paragraphes (text-base → text-lg, normal)
5. **Small** : Descriptions (text-xs → text-sm)

**Règles**
- Toujours utiliser font-black pour les titres
- Utiliser Georgia italic pour le nom "Lucie"
- Maintenir tracking-wide pour les liens de navigation

### 3. Espacements

**Sections**
- Toujours utiliser `py-20` pour sections standards
- Container avec `px-4` pour padding horizontal
- `pt-16` sur première section pour compenser header

**Grilles**
- gap-12 pour layout 2 colonnes
- gap-8 pour layout 3 colonnes
- gap-6 pour layout 5 colonnes (process)

### 4. Composants

**Buttons**
- Primary (violet) : Actions principales, CTA
- Secondary (vert anis) : Actions secondaires sur fond sombre
- Toujours avec rounded-full et hover:scale-105

**Cards/Containers**
- rounded-lg pour cards de contenu
- shadow-lg pour éléments élevés
- bg-white/10 pour overlays sur fond sombre

### 5. Animations

**Ordre d'apparition**
1. Titre (delay: 0)
2. Contenu gauche (delay: 0.2)
3. Contenu droit (delay: 0.4)
4. CTA (delay: 0.6)

**Liste/Grille**
- Utiliser staggered animation avec `delay: index * 0.1`

**Best practices**
- `viewport={{ once: true }}` pour éviter re-trigger au scroll
- duration: 0.8s pour animations smooth
- duration: 0.3s pour interactions (hover, toggle)

### 6. Responsive Design

**Breakpoints Tailwind**
- **sm** : 640px
- **md** : 768px (principal breakpoint)
- **lg** : 1024px

**Pattern mobile-first**
```tsx
className="text-base md:text-lg lg:text-xl"
className="grid md:grid-cols-2 lg:grid-cols-3"
className="py-4 md:py-8 lg:py-12"
```

### 7. Accessibilité

**Toujours inclure**
- `aria-label` sur icônes sociales et boutons sans texte
- `alt` sur images (actuellement placeholders)
- States de focus visibles (focus:ring-2)
- Contraste suffisant (dark text sur light bg, white text sur dark bg)

### 8. Images et médias

**Aspect ratios**
- **Projects** : aspect-[9/16] (format mobile vertical)
- **Portrait** : aspect-[3/4]
- **Workflow** : aspect-[16/6]

**Placeholders actuels à remplacer**
- `portrait-lucie.jpg` (About section)
- `workflow-schema.png` (Process section)
- Mockups projets (ProjectGallery)
- Mockups résultats (Results section)

---

## Fichiers sources

### Configuration
- `tailwind.config.ts` : Palette de couleurs, fonts
- `app/globals.css` : CSS variables, reset

### Pages
- `app/page.tsx` : Page d'accueil
- `app/services/page.tsx` : Page services
- `app/projets/page.tsx` : Page projets
- `app/contact/page.tsx` : Page contact
- `app/layout.tsx` : Layout global, fonts

### Layout Components
- `components/layout/Header.tsx` : Header fixe avec navigation
- `components/layout/Footer.tsx` : Footer avec logo soleil

### Home Components
- `components/home/Hero.tsx` : Hero section avec marquee
- `components/home/About.tsx` : About section
- `components/home/Process.tsx` : Process steps

### Feature Components
- `components/contact/ContactForm.tsx` : Formulaire de contact
- `components/projets/ProjectGallery.tsx` : Galerie de projets
- `components/projets/Testimonials.tsx` : Témoignages clients

### UI Components
- `components/ui/Button.tsx` : Boutons primary/secondary
- `components/ui/MarqueeText.tsx` : Texte défilant

---

## Récapitulatif visuel

### Palette principale
```
Primary:   ███ #6B4C9A (Violet)
Secondary: ███ #D4E5A8 (Vert anis)
Dark:      ███ #2C2C2C (Gris foncé)
Light:     ███ #F5F5F5 (Gris clair)
```

### Patterns de sections
```
LIGHT background → dark text → primary accents
DARK background  → white text → secondary accents
PRIMARY bg       → white text → secondary buttons
SECONDARY bg     → dark text → primary accents
```

### Tailles typographiques (mobile → desktop)
```
H1:    60px → 70px → 80px (font-black)
H2:    36px → 48px → 60px (font-black)
H3:    30px → 36px (font-black)
Body:  16px → 18px
Small: 12px → 14px
```

---

**Version** : 1.0
**Dernière mise à jour** : 2025-11-20
**Auteur** : Analyse du portfolio Lucie Thiébault
