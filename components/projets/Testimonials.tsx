'use client';

import { motion } from 'framer-motion';
import Button from '@/components/ui/Button';
import Link from 'next/link';

const testimonials = [
  { id: 1, name: 'client 1', text: 'avis numéro 1' },
  { id: 2, name: 'client 2', text: 'avis numéro 2' },
  { id: 3, name: 'client 3', text: 'avis numéro 3' },
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-light">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-black mb-4">ILS ME FONT CONFIANCE</h2>
          <p className="text-xl md:text-2xl font-bold mb-2">LEUR AVIS</p>
          <p className="text-xl md:text-2xl font-bold">LEUR TÉMOIGNAGES</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center"
            >
              <div className="w-24 h-24 rounded-full bg-dark mx-auto mb-4 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-white"></div>
              </div>
              <h3 className="font-bold mb-2">{testimonial.name}</h3>
              <p className="text-dark/70">{testimonial.text}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Link href="/contact">
            <Button variant="primary">Moi aussi je veux donner mon avis !</Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
