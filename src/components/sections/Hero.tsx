import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Tag } from 'lucide-react';
import { motion } from 'framer-motion';

export const Hero: React.FC = () => {
  return (
    <section
      id="hero"
      className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-to-br from-terracotta-50 via-cream-50 to-forest-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900"
    >
      {/* Background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-terracotta-200/50 dark:bg-terracotta-900/20 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-forest-200/50 dark:bg-forest-900/20 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-cream-200/40 blur-3xl" />
        {/* Floating circles decoration */}
        <motion.div
          animate={{ y: [-10, 10, -10], rotate: [0, 5, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-20 right-[15%] w-16 h-16 rounded-full border-4 border-terracotta-200 dark:border-terracotta-800"
        />
        <motion.div
          animate={{ y: [10, -10, 10], rotate: [0, -5, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-32 left-[10%] w-10 h-10 rounded-full bg-forest-200/60 dark:bg-forest-800/40"
        />
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute top-1/3 left-[5%] w-6 h-6 rounded-full bg-cream-400/60"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid lg:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <div className="space-y-8">
          {/* Announcement Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-terracotta-100 dark:bg-terracotta-900/40 border border-terracotta-200 dark:border-terracotta-800"
          >
            <Sparkles className="w-4 h-4 text-terracotta-500" />
            <span className="text-terracotta-700 dark:text-terracotta-400 text-sm font-semibold">
              New arrivals every week! 🇵🇭
            </span>
          </motion.div>

          {/* Headline */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 dark:text-white leading-tight">
              Find Your{' '}
              <span className="relative inline-block">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-terracotta-500 to-terracotta-700">
                  Sulit
                </span>
                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  viewBox="0 0 200 8"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M1 5.5C50 1.5 100 7.5 199 3.5"
                    stroke="url(#grad)"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient id="grad" x1="0" y1="0" x2="200" y2="0">
                      <stop stopColor="#d9623a" />
                      <stop offset="1" stopColor="#c44e2c" />
                    </linearGradient>
                  </defs>
                </svg>
              </span>{' '}
              Style
            </h1>
            <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 dark:text-white leading-tight mt-2">
              Sa Ukay-Ukay!
            </h2>
          </motion.div>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-gray-600 dark:text-gray-300 text-lg md:text-xl leading-relaxed max-w-lg"
          >
            Premium pre-loved fashion for every Pilipino. 
            <strong className="text-gray-800 dark:text-white"> Grade A–C</strong> items carefully curated, 
            priced from <strong className="text-terracotta-600">₱120</strong> — sulit na, sustainable pa!
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap gap-4"
          >
            <Link to="/shop" id="hero-shop-btn" className="btn-primary text-base px-8 py-4">
              Shop Now
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/about" className="btn-secondary text-base px-8 py-4">
              Our Story
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-wrap gap-8 pt-4"
          >
            {[
              { value: '500+', label: 'Items Available' },
              { value: '₱120', label: 'Starting Price' },
              { value: '4.9★', label: 'Customer Rating' },
            ].map(({ value, label }) => (
              <div key={label}>
                <p className="font-display font-bold text-2xl text-gray-900 dark:text-white">{value}</p>
                <p className="text-gray-500 dark:text-gray-400 text-sm">{label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Product Cards Collage */}
        <div className="relative hidden lg:block h-[520px]">
          {/* Card 1 - main large */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
            animate={{ opacity: 1, scale: 1, rotate: -3 }}
            transition={{ delay: 0.3, type: 'spring' }}
            className="absolute left-0 top-0 w-56 h-72 rounded-3xl overflow-hidden shadow-card-hover"
          >
            <img
              src="https://picsum.photos/seed/ukay101/450/580"
              alt="Featured ukay item"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-3 left-3 right-3">
              <div className="glass rounded-2xl px-3 py-2">
                <p className="text-xs font-bold text-gray-800">Vintage Knit Polo</p>
                <p className="text-terracotta-600 font-bold text-sm">₱450</p>
              </div>
            </div>
          </motion.div>

          {/* Card 2 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
            animate={{ opacity: 1, scale: 1, rotate: 2 }}
            transition={{ delay: 0.4, type: 'spring' }}
            className="absolute right-0 top-8 w-48 h-64 rounded-3xl overflow-hidden shadow-card-hover"
          >
            <img
              src="https://picsum.photos/seed/ukay1001/450/580"
              alt="Featured ukay dress"
              className="w-full h-full object-cover"
            />
            <div className="absolute top-3 right-3">
              <span className="badge-grade-a">⭐ Grade A</span>
            </div>
          </motion.div>

          {/* Card 3 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -1 }}
            animate={{ opacity: 1, scale: 1, rotate: -1 }}
            transition={{ delay: 0.5, type: 'spring' }}
            className="absolute left-16 bottom-0 w-52 h-64 rounded-3xl overflow-hidden shadow-card-hover"
          >
            <img
              src="https://picsum.photos/seed/ukay1401/450/580"
              alt="Featured jacket"
              className="w-full h-full object-cover"
            />
            <div className="absolute top-3 left-3">
              <span className="px-2 py-0.5 rounded-full bg-terracotta-500 text-white text-xs font-bold">
                HOT 🔥
              </span>
            </div>
          </motion.div>

          {/* Floating price tag */}
          <motion.div
            animate={{ y: [-5, 5, -5] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute right-4 bottom-24 glass rounded-2xl px-4 py-3 shadow-card-hover"
          >
            <div className="flex items-center gap-2">
              <Tag className="w-4 h-4 text-terracotta-500" />
              <div>
                <p className="text-xs text-gray-500 font-medium">Starting from</p>
                <p className="font-display font-bold text-terracotta-600 text-lg">₱120</p>
              </div>
            </div>
          </motion.div>

          {/* Floating grade badge */}
          <motion.div
            animate={{ y: [5, -5, 5] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute left-2 bottom-16 glass rounded-2xl px-3 py-2 shadow-card"
          >
            <p className="text-xs text-gray-600 font-semibold">🌿 Sustainable fashion</p>
          </motion.div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 40 C360 0 1080 80 1440 20 L1440 60 L0 60 Z" className="fill-ukay-bg dark:fill-ukay-bgDark" />
        </svg>
      </div>
    </section>
  );
};
