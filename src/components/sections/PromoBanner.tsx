import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Recycle, Leaf, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export const PromoBanner: React.FC = () => {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Main wide banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-4xl bg-gradient-to-r from-terracotta-500 via-terracotta-600 to-terracotta-700 p-10 md:p-14 text-white"
        >
          {/* Decorative circles */}
          <div className="absolute -top-10 -right-10 w-48 h-48 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute -bottom-10 -left-10 w-64 h-64 rounded-full bg-black/10 blur-2xl" />
          <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-white/5" />

          <div className="relative grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-5 h-5" />
                <span className="text-white/80 text-sm font-semibold uppercase tracking-wider">
                  Limited Time Promo
                </span>
              </div>
              <h2 className="font-display text-4xl md:text-5xl font-bold mb-4 leading-tight">
                Libre Shipping sa ₱1,500+ Orders! 🚚
              </h2>
              <p className="text-white/80 text-lg mb-6">
                Mag-ipon ka na, tara na sa ukay-ukay! Free delivery 
                sa lahat ng orders na nagkakahalaga ng ₱1,500 pataas.
              </p>
              <Link
                to="/shop"
                id="promo-shop-btn"
                className="inline-flex items-center gap-2 bg-white text-terracotta-600 font-bold px-8 py-4 rounded-2xl hover:bg-cream-50 transition-colors shadow-lg"
              >
                Shop Now
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>

            <div className="hidden md:flex justify-center">
              <div className="relative">
                {/* Floating price pills */}
                {[
                  { label: 'Tops from', value: '₱180', pos: 'top-0 left-0', delay: 0 },
                  { label: 'Dresses from', value: '₱280', pos: 'top-8 right-0', delay: 0.2 },
                  { label: 'Shoes from', value: '₱180', pos: 'bottom-0 left-8', delay: 0.4 },
                  { label: 'Bags from', value: '₱150', pos: 'bottom-8 right-4', delay: 0.1 },
                ].map(({ label, value, pos, delay }) => (
                  <motion.div
                    key={label}
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: delay + 0.3, type: 'spring' }}
                    animate={{ y: [0, -6, 0] }}
                    style={{ animationDelay: `${delay}s`, animationDuration: '3s', animationIterationCount: 'infinite' }}
                    className={`absolute ${pos} glass rounded-2xl px-4 py-3 text-center shadow-lg`}
                  >
                    <p className="text-gray-500 text-xs">{label}</p>
                    <p className="text-gray-900 font-bold text-lg">{value}</p>
                  </motion.div>
                ))}
                <div className="w-48 h-48 rounded-full bg-white/20 flex items-center justify-center">
                  <span className="text-7xl animate-float">🛍️</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Two smaller banners */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Eco Banner */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-forest-500 to-forest-700 p-8 text-white"
          >
            <div className="absolute -right-8 -bottom-8 w-32 h-32 rounded-full bg-white/10" />
            <Recycle className="w-10 h-10 mb-4 text-forest-200" />
            <h3 className="font-display text-2xl font-bold mb-2">Shop Sustainable</h3>
            <p className="text-forest-100 text-sm mb-5 leading-relaxed">
              Every ukay purchase saves a garment from landfill. 
              Fashion na hindi nakakasama sa kalikasan. 🌿
            </p>
            <Link
              to="/about"
              id="eco-learn-more-btn"
              className="inline-flex items-center gap-2 text-sm font-semibold text-white border border-white/40 hover:bg-white/10 px-4 py-2.5 rounded-xl transition-colors"
            >
              Learn More
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          {/* Grade Guide */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-cream-400 to-cream-600 p-8"
          >
            <div className="absolute -right-8 -bottom-8 w-32 h-32 rounded-full bg-white/20" />
            <Leaf className="w-10 h-10 mb-4 text-cream-800" />
            <h3 className="font-display text-2xl font-bold mb-2 text-gray-900">
              Our Condition Guide
            </h3>
            <p className="text-gray-700 text-sm mb-5 leading-relaxed">
              All items are graded A, B, or C. 
              Grade A = like new. Grade C = great value with visible wear.
            </p>
            <div className="flex gap-2 flex-wrap">
              <span className="badge-grade-a">Grade A — Like new</span>
              <span className="badge-grade-b">Grade B — Good</span>
              <span className="badge-grade-c">Grade C — Fair</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
