'use client';

import { motion } from 'framer-motion';
import ProjectGallery from '@/components/projets/ProjectGallery';
import Testimonials from '@/components/projets/Testimonials';
import Button from '@/components/ui/Button';
import Link from 'next/link';
import Image from 'next/image';

const socialMediaProjects = [
  { title: 'feed ACF', image: '/images/mockups/mockup-feed-acf.png', category: 'social-media' },
  { title: 'feed compte pro', image: '/images/mockups/mockup-feed-pro.png', category: 'social-media' },
  { title: 'feed bde', image: '/images/mockups/mockup-feed-bde.png', category: 'social-media' },
];

const videoProjects = [
  { title: 'video mitch', video: '/mockup vidéo 1.mp4', category: 'videos' },
  { title: 'video la parcelle', video: '/mockup vidéo 2.mp4', category: 'videos' },
  { title: 'vidéo ACF', video: '/mockup vidéo 3.mp4', category: 'videos' },
];

const results = [
  { title: 'Résultat TikTok', image: '/images/mockups/mockup-result-tiktok.png', stats: '130 followers, 8K couverture' },
  { title: 'Résultat Instagram', image: '/images/mockups/mockup-result-insta.png', stats: '0 rame, 57 followers' },
];

export default function ProjetsPage() {
  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="py-20 bg-light text-center relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 inline-block"
        >
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-black text-primary mb-8">
            PROJETS
          </h1>
          {/* Star graphic under the last letter */}
          <div className="absolute -bottom-2 -right-10 md:-bottom-2 md:-right-16 -z-10">
            <div className="relative w-32 h-32 md:w-48 md:h-48">
              <Image
                src="/etoile.png"
                alt="Étoile décorative"
                fill
                className="object-contain"
              />
            </div>
          </div>
        </motion.div>
      </section>

      {/* Social Media Gallery */}
      <ProjectGallery
        title="communication digitale"
        subtitle="gestion des réseaux sociaux"
        projects={socialMediaProjects}
        backgroundColor="bg-primary text-white"
      />

      {/* Video Gallery */}
      <ProjectGallery
        title="communication digitale"
        subtitle="création de vidéos"
        projects={videoProjects}
        backgroundColor="bg-light"
      />

      {/* Results */}
      <section className="py-20 bg-dark text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h3 className="text-3xl md:text-4xl font-black mb-2">les résultats</h3>
            <p className="text-white/70 text-sm">création de vidéos</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {results.map((result, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="relative aspect-[9/16] bg-white/10 rounded-lg overflow-hidden mb-4 max-w-xs mx-auto">
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-white/60">
                    <p className="text-sm mb-2">Mockup résultat</p>
                    <p className="font-medium">{result.title}</p>
                  </div>
                </div>
                <p className="text-white/80">{result.stats}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-secondary text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="text-3xl md:text-4xl font-black text-primary mb-8">
            TU VEUX LES MÊMES RÉSULTATS ?
          </h3>
          <Link href="/contact">
            <Button variant="primary">Viens en discuter avec moi !</Button>
          </Link>
        </motion.div>
      </section>

      {/* Testimonials */}
      <Testimonials />
    </div>
  );
}
