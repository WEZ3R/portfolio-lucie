'use client';

import { motion } from 'framer-motion';

interface MarqueeTextProps {
  text: string;
  className?: string;
}

export default function MarqueeText({ text, className = '' }: MarqueeTextProps) {
  // Dupliquer le texte pour créer un effet de loop sans fin
  const repeatedText = `${text} • `.repeat(10);

  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`}>
      <motion.div
        className="inline-block"
        animate={{
          x: [0, '-50%'],
        }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: 'loop',
            duration: 60,
            ease: 'linear',
          },
        }}
      >
        <span className="inline-block pr-4">{repeatedText}</span>
        <span className="inline-block pr-4">{repeatedText}</span>
      </motion.div>
    </div>
  );
}
