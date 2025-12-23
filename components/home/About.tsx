'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Button from '@/components/ui/Button';
import Link from 'next/link';

export default function About() {
  return (
    <section className="py-20 bg-dark text-white">
      <div className="container mx-auto px-4">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black text-center mb-16 flex flex-wrap items-center justify-center gap-4 md:gap-5 lg:gap-6"
        >
          <span>HELLO, MOI C'EST</span>
          <div className="relative w-32 h-12 md:w-44 md:h-16 lg:w-56 lg:h-20 xl:w-64 xl:h-24 -mt-1 md:-mt-2">
            <Image
              src="/Lucie (1).png"
              alt="Lucie"
              fill
              className="object-contain"
            />
          </div>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            <p className="text-base md:text-lg text-white/90">
              Au début, c'était juste l'envie de filmer ce qui m'entourait et d'en faire quelque chose d'impactant.
              Rapidement, la vidéo est bien plus qu'un simple outil : c'est ma manière de raconter, d'émouvoir et de créer du lien.
            </p>
            <p className="text-base md:text-lg text-white/90">
              Un moyen de faire passer une émotion, de créer une ambiance, de faire ressentir quelque chose à travers l'image, la lumière et le son.
              Aujourd'hui, je jongle entre trois trucs qui me passionnent :
            </p>
            <ul className="space-y-3 text-white/90">
              <li className="flex items-start">
                <span className="text-secondary mr-3 font-bold">•</span>
                <span>mes études en vidéo et effets spéciaux</span>
              </li>
              <li className="flex items-start">
                <span className="text-secondary mr-3 font-bold">•</span>
                <span>mon alternance en tant que chargée de communication</span>
              </li>
              <li className="flex items-start">
                <span className="text-secondary mr-3 font-bold">•</span>
                <span>et mon activité freelance, où je mets mes compétences au service de marques et de projets qui me parlent vraiment</span>
              </li>
            </ul>
            <p className="text-base md:text-lg text-white/90">
              Mon objectif : créer des contenus authentiques et visuellement impactants, que ce soit une vidéo promo, un reel, un teaser ou un motion design.
            </p>
            <p className="text-base md:text-lg text-white/90">
              Ce que j'adore, c'est creuser l'histoire derrière chaque projet pour la retranscrire en images : trouver le bon rythme, le bon cadrage, la bonne vibe.
            </p>
          </motion.div>

          {/* Right: Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="flex justify-center"
          >
            <div className="relative w-full max-w-md aspect-[3/4] rounded-lg overflow-hidden">
              <Image
                src="/photoLucie.png"
                alt="Portrait de Lucie Thiébault"
                fill
                className="object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* CTA - Full width outside container */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.6 }}
        className="mt-16 bg-primary -mb-20 text-white py-12 text-center w-full"
      >
        <h3 className="text-3xl md:text-4xl font-black mb-6">TU VEUX EN SAVOIR PLUS !</h3>
        <Link href="/projets">
          <Button variant="secondary">découvre mes réalisations</Button>
        </Link>
      </motion.div>
    </section>
  );
}
