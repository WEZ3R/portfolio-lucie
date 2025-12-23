'use client';

import { motion } from 'framer-motion';
import Button from '@/components/ui/Button';
import MarqueeText from '@/components/ui/MarqueeText';
import Link from 'next/link';
import Image from 'next/image';

export default function Hero() {
  return (
    <section className="min-h-screen pt-24 pb-0 bg-light">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center min-h-[calc(100vh-200px)]">
          {/* Left: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-dark mb-6 leading-tight">
              Faites vibrer votre
              <br />
              <span className="text-dark">communication</span>
            </h1>
            <p className="text-base md:text-lg text-dark/70 mb-8 max-w-md">
              Découvrez comment rendre votre communication efficace et vibrante !
            </p>
            <Link href="/contact">
              <Button variant="primary">Transforme ton idée en vidéo</Button>
            </Link>
          </motion.div>

          {/* Right: Grand Logo */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex justify-center items-center"
          >
            <div className="relative w-full h-64 md:h-80 lg:h-96">
              <Image
                src="/grandLogo.png"
                alt="Logo Lucie Thiébault"
                fill
                className="object-contain"
                priority
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Marquee Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="bg-primary text-white py-4 text-lg font-bold"
      >
        <MarqueeText text="communication digitale • vidéos • stratégie social média • photos" />
      </motion.div>
    </section>
  );
}
