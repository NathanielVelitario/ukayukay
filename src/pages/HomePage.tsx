import React from 'react';
import { Hero } from '../components/sections/Hero';
import { FeaturedProducts } from '../components/sections/FeaturedProducts';
import { CategoryGrid } from '../components/sections/CategoryGrid';
import { PromoBanner } from '../components/sections/PromoBanner';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Jennilyn R.',
    location: 'Quezon City',
    rating: 5,
    text: 'Grabe ang ganda ng mga items! Grade A talaga — parang bago pa! Super bilis din ng delivery. Lagi na akong mag-o-order dito! 🙌',
    avatar: 'JR',
    bought: 'Vintage Denim Jacket',
  },
  {
    name: 'Mark A.',
    location: 'Cebu City',
    rating: 5,
    text: "The Levi's jeans I got were in perfect condition. So sulit at affordable pa! Ukay-ukay game level up na ang Pilipinas.",
    avatar: 'MA',
    bought: "Vintage Levi's 501",
  },
  {
    name: 'Trisha M.',
    location: 'Makati',
    rating: 5,
    text: 'Sobrang addicted na ko sa site na to! May bago palagi every week. Free shipping pa pag malaki ang order — super thoughtful!',
    avatar: 'TM',
    bought: 'Cottagecore Sundress',
  },
];

export const HomePage: React.FC = () => {
  return (
    <main>
      <Hero />
      <FeaturedProducts
        title="Featured Finds"
        subtitle="Handpicked premium pre-loved pieces worth every peso"
      />
      <CategoryGrid />
      <PromoBanner />
      <FeaturedProducts
        title="New Arrivals 🆕"
        subtitle="Fresh drops — bago lang namin na-ukay!"
        showNewArrivals
      />

      {/* Testimonials */}
      <section className="py-16 md:py-20 bg-gradient-to-b from-ukay-bg to-cream-50/60 dark:from-ukay-bgDark dark:to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="section-title">Happy Customers 💬</h2>
            <p className="section-subtitle">Tunay na reviews mula sa aming mga suki</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card p-6 card-hover"
              >
                <Quote className="w-8 h-8 text-terracotta-200 mb-4" />
                <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-5">
                  "{t.text}"
                </p>
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <div className="flex items-center gap-3 pt-4 border-t border-ukay-border dark:border-ukay-borderDk">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-terracotta-400 to-terracotta-600 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-gray-900 dark:text-white">{t.name}</p>
                    <p className="text-gray-400 text-xs">{t.location} · Bought: {t.bought}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};
