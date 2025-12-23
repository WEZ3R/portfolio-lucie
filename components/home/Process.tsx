'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const steps = [
  {
    number: '01.',
    title: 'Rencontre et analyse',
    description: (
      <>
        de tes <span className="font-bold text-primary">besoins</span>,{' '}
        <span className="font-bold text-primary">objectifs</span> et{' '}
        <span className="font-bold text-primary">attentes</span>
      </>
    ),
    position: 'top' as const,
  },
  {
    number: '02.',
    title: 'Proposition',
    description: (
      <>
        <span className="font-bold text-primary">personnalisée</span>, d'un{' '}
        <span className="font-bold text-primary">devis clair</span> et{' '}
        <span className="font-bold text-primary">lancement</span> du projet
      </>
    ),
    position: 'bottom' as const,
  },
  {
    number: '03.',
    title: 'Définition du',
    description: (
      <>
        <span className="font-bold text-primary">planning</span>, des{' '}
        <span className="font-bold text-primary">formats</span> et des{' '}
        <span className="font-bold text-primary">contenus</span> à produire
      </>
    ),
    position: 'top' as const,
  },
  {
    number: '04.',
    title: 'Production',
    description: (
      <>
        <span className="font-bold text-primary">production des contenus</span> et{' '}
        <span className="font-bold text-primary">retours réguliers</span> pour ajuster et valider
      </>
    ),
    position: 'bottom' as const,
  },
  {
    number: '05.',
    title: 'Remise des',
    description: (
      <>
        <span className="font-bold text-primary">contenus</span> +{' '}
        <span className="font-bold text-primary">accompagnement</span> pour analyser les{' '}
        <span className="font-bold text-primary">performances</span> et ajuster la stratégie
      </>
    ),
    position: 'top' as const,
  },
];

export default function Process() {
  return (
    <section className="py-20 bg-light">
      <div className="container mx-auto px-4">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl lg:text-6xl font-black text-center mb-16"
        >
          COMMENT SE PASSE LA
          <br />
          <span className="text-dark">COLLABORATION?</span>
        </motion.h2>

        {/* Timeline with alternating steps */}
        <div className="w-[100vw] relative left-[50%] right-[50%] -mx-[50vw]">
          {/* Descriptions above (01, 03, 05) */}
          <div className="hidden md:grid grid-cols-5 gap-12 mb-8 max-w-7xl mx-auto px-8">
            {steps.map((step, index) => (
              <div key={`top-${index}`} className="text-center min-h-[120px] flex flex-col justify-end">
                {step.position === 'top' && (
                  <p className="text-sm md:text-base text-dark leading-relaxed">
                    {step.title} {step.description}
                  </p>
                )}
              </div>
            ))}
          </div>

          {/* Green rectangle with numbers - full viewport width */}
          <div className="bg-secondary py-12 md:py-16 px-4">
            <div className="grid grid-cols-5 gap-8 md:gap-16 max-w-7xl mx-auto">
              {steps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex justify-center items-center"
                >
                  <span className="text-6xl md:text-7xl lg:text-8xl font-black text-primary">
                    {step.number}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Descriptions below (02, 04) */}
          <div className="hidden md:grid grid-cols-5 gap-12 mt-8 max-w-7xl mx-auto px-8">
            {steps.map((step, index) => (
              <div key={`bottom-${index}`} className="text-center min-h-[120px]">
                {step.position === 'bottom' && (
                  <p className="text-sm md:text-base text-dark leading-relaxed">
                    {step.title} {step.description}
                  </p>
                )}
              </div>
            ))}
          </div>

          {/* Mobile: All descriptions stacked */}
          <div className="md:hidden mt-8 space-y-6 px-4">
            {steps.map((step, index) => (
              <div key={`mobile-${index}`} className="text-center">
                <p className="text-sm text-dark leading-relaxed">
                  {step.title} {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Workflow Schema */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-12 max-w-6xl mx-auto"
        >
          <div className="relative w-full h-64 md:h-96 lg:h-[500px]">
            <Image
              src="/frise-process.png"
              alt="Schéma du processus de collaboration"
              fill
              className="object-contain"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
