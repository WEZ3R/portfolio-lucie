'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const results = [
  {
    title: 'feed ACF',
    image: '/mockupAcf.png',
    alt: 'Mockup avant-après du feed Instagram ACF montrant l\'évolution de 130 à 210 followers',
    statsBefore: [
      'pas de cohérence visuelle',
      '130 followers',
      '9K de couverture',
    ],
    statsAfter: [
      '',
      '210 followers',
      '9K de couverture',
    ],
  },
  {
    title: 'feed compte tiktok',
    image: '/mockUpAcfTikTok.png',
    alt: 'Mockup avant-après du compte TikTok ACF montrant la croissance de 0 à 31 followers et plus de 3k j\'aime',
    statsBefore: [
      'Pas de compte TIKTOK',
      '0 j\'aime',
      '0 Followers',
    ],
    statsAfter: [
      'Pas de compte TIKTOK',
      '+3k j\'aime',
      '31 Followers',
    ],
  },
];

export default function Results() {
  return (
    <section className="border-b border-white/20 pt-8 pb-12 bg-dark text-white">
      <div className="container mx-auto px-4">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl lg:text-6xl mt-8 font-black text-center mb-0"
        >
          LES RÉSULTATS
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xl md:text-2xl text-center text-secondary mb-8"
        >
          création de vidéos
        </motion.p>

        {/* Results Grid - Single Row */}
        <div className="grid md:grid-cols-2 gap-8 md:gap-20 max-w-[100rem] mx-auto">
          {results.map((result, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="space-y-0"
            >
              {/* Image */}
              <div className="relative w-full h-[500px] md:h-[550px] lg:h-[650px] max-w-full mx-auto rounded-lg overflow-hidden">
                <Image
                  src={result.image}
                  alt={result.alt}
                  fill
                  className="object-contain"
                />
              </div>

              {/* Stats in two columns */}
              <div className="flex justify-start ml-34 gap-10 text-left text-sm mb-8 md:text-base items-start">
                {/* Before column */}
                <div className="space-y-2 -mt-14">
                  {result.statsBefore.map((stat, idx) => (
                    <p key={idx} className="text-white/70 flex items-center gap-2">
                      <Image src="/etoile.png" alt="star" width={16} height={16} className="flex-shrink-0" />
                      {stat}
                    </p>
                  ))}
                </div>

                {/* After column */}
                <div className="space-y-2 mt-4">
                  {result.statsAfter.map((stat, idx) => (
                    <p key={idx} className="text-white/70 flex items-center gap-2">
                      <Image src="/etoile.png" alt="star" width={16} height={16} className="flex-shrink-0" />
                      {stat}
                    </p>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
