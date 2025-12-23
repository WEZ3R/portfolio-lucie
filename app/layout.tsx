import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Lucie Thiébault - Vidéaste & Community Manager Freelance",
  description: "Créatrice de contenus vidéo impactants et gestionnaire de réseaux sociaux. Étudiante en vidéo et effets spéciaux, alternante en communication digitale et freelance passionnée.",
  keywords: ["vidéaste freelance", "community manager", "création vidéo", "communication digitale", "réseaux sociaux", "motion design", "content creator", "stratégie social média", "reel instagram", "tiktok", "vidéo promo"],
  authors: [{ name: "Lucie Thiébault" }],
  creator: "Lucie Thiébault",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    title: "Lucie Thiébault - Vidéaste & Community Manager Freelance",
    description: "Créatrice de contenus vidéo impactants et gestionnaire de réseaux sociaux",
    siteName: "Lucie Thiébault Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lucie Thiébault - Vidéaste & Community Manager",
    description: "Créatrice de contenus vidéo impactants et gestionnaire de réseaux sociaux",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Lucie Thiébault',
    jobTitle: 'Vidéaste & Community Manager Freelance',
    description: 'Créatrice de contenus vidéo et gestionnaire de réseaux sociaux',
    url: 'https://lucie-thiebault.fr',
    sameAs: [
      'https://www.instagram.com/luciethiebault',
      'https://www.linkedin.com/in/luciethiebault',
    ],
    knowsAbout: [
      'Création vidéo',
      'Community management',
      'Communication digitale',
      'Réseaux sociaux',
      'Motion design',
      'Stratégie social média'
    ],
    offers: {
      '@type': 'Offer',
      itemOffered: [
        {
          '@type': 'Service',
          name: 'Création de vidéo sur mesure',
          description: 'Vidéos événementielles, institutionnelles, promotionnelles et contenus pour réseaux sociaux'
        },
        {
          '@type': 'Service',
          name: 'Gestion des réseaux sociaux',
          description: 'Gestion complète des réseaux sociaux avec création de contenu impactant'
        },
        {
          '@type': 'Service',
          name: 'Stratégie de communication',
          description: 'Élaboration de stratégies de communication digitale sur mesure'
        }
      ]
    }
  };

  return (
    <html lang="fr">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        <link rel="icon" href="/logo.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
