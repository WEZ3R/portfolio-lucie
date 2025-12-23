'use client';

import { motion } from 'framer-motion';
import Button from '@/components/ui/Button';
import Link from 'next/link';
import Image from 'next/image';

const services = [
  {
    title: 'Création de vidéo sur mesure',
    description: `Quelque soit votre besoins en terme de vidéo : événementielle, institutionnelle, promotionnelle, du contenu pour réseaux sociaux...

Création et écriture 100% personnalisé et sur-mesure afin de s'adapter pleinement à vos besoins et objectifs.`,
    backgroundColor: 'bg-dark text-white',
    buttonVariant: 'primary' as const,
  },
  {
    title: 'Gestion des réseaux sociaux',
    description: `Gestion de vos réseaux sociaux et création de contenu impactant et efficace respectant une stratégie de communication éllaborée.`,
    backgroundColor: 'bg-primary text-white',
    buttonVariant: 'secondary' as const,
  },
  {
    title: 'Stratégie de communication',
    description: `Gestion de vos réseaux sociaux et création de contenu impactant et efficace respectant une stratégie de communication éllaborée.`,
    backgroundColor: 'bg-light text-dark',
    buttonVariant: 'primary' as const,
  },
];

export default function ServicesPage() {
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
            SERVICES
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

      {/* Services List */}
      {services.map((service, index) => (
        <section key={index} className={`py-16 md:py-24 ${service.backgroundColor}`}>
          <div className="container mx-auto px-4 max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black mb-6 md:mb-8">{service.title}</h2>
              <p className="text-base md:text-lg mb-8 whitespace-pre-line leading-relaxed">
                {service.description}
              </p>
              <Link href="/projets">
                <Button variant={service.buttonVariant}>
                  Je souhaite voir des exemples
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>
      ))}
    </div>
  );
}
