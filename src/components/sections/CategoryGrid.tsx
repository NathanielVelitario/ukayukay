import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Shirt, ShoppingBag, Footprints, Gem } from 'lucide-react';

const categoryData = [
  {
    name: 'Tops',
    count: 5,
    emoji: '👕',
    gradient: 'from-terracotta-400 to-terracotta-600',
    lightGrad: 'from-terracotta-50 to-terracotta-100',
    image: 'https://picsum.photos/seed/ukay301/400/300',
  },
  {
    name: 'Dresses',
    count: 4,
    emoji: '👗',
    gradient: 'from-pink-400 to-rose-500',
    lightGrad: 'from-pink-50 to-rose-100',
    image: 'https://picsum.photos/seed/ukay1001/400/300',
  },
  {
    name: 'Bottoms',
    count: 4,
    emoji: '👖',
    gradient: 'from-blue-400 to-blue-600',
    lightGrad: 'from-blue-50 to-blue-100',
    image: 'https://picsum.photos/seed/ukay601/400/300',
  },
  {
    name: 'Outerwear',
    count: 3,
    emoji: '🧥',
    gradient: 'from-amber-400 to-amber-600',
    lightGrad: 'from-amber-50 to-amber-100',
    image: 'https://picsum.photos/seed/ukay1401/400/300',
  },
  {
    name: 'Shoes',
    count: 4,
    emoji: '👟',
    gradient: 'from-forest-400 to-forest-600',
    lightGrad: 'from-forest-50 to-forest-100',
    image: 'https://picsum.photos/seed/ukay1701/400/300',
  },
  {
    name: 'Bags',
    count: 4,
    emoji: '👜',
    gradient: 'from-violet-400 to-violet-600',
    lightGrad: 'from-violet-50 to-violet-100',
    image: 'https://picsum.photos/seed/ukay2101/400/300',
  },
  {
    name: 'Accessories',
    count: 6,
    emoji: '💍',
    gradient: 'from-cream-500 to-cream-700',
    lightGrad: 'from-cream-50 to-cream-100',
    image: 'https://picsum.photos/seed/ukay2601/400/300',
  },
];

export const CategoryGrid: React.FC = () => {
  return (
    <section className="py-16 md:py-20 bg-gradient-to-b from-ukay-bg via-cream-50/50 to-ukay-bg dark:from-ukay-bgDark dark:via-gray-900 dark:to-ukay-bgDark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="section-title">Shop by Category</h2>
          <p className="section-subtitle">From tops to accessories — find exactly what you're looking for</p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {categoryData.map((cat, index) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.07, duration: 0.4 }}
            >
              <Link
                to={`/shop?category=${cat.name}`}
                id={`category-${cat.name.toLowerCase()}`}
                className="group relative block rounded-3xl overflow-hidden aspect-square shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1"
              >
                {/* Background image */}
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />

                {/* Gradient overlay */}
                <div className={`absolute inset-0 bg-gradient-to-t ${cat.gradient} opacity-60 group-hover:opacity-70 transition-opacity duration-300`} />

                {/* Content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center p-4">
                  <span className="text-3xl mb-2">{cat.emoji}</span>
                  <h3 className="font-display font-bold text-lg leading-tight">{cat.name}</h3>
                  <p className="text-white/80 text-xs mt-1">{cat.count} items</p>
                </div>

                {/* Arrow on hover */}
                <div className="absolute bottom-3 right-3 w-7 h-7 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
                  <ArrowRight className="w-3.5 h-3.5 text-white" />
                </div>
              </Link>
            </motion.div>
          ))}

          {/* View All */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: categoryData.length * 0.07 }}
          >
            <Link
              to="/shop"
              id="category-view-all"
              className="group flex flex-col items-center justify-center rounded-3xl aspect-square border-2 border-dashed border-terracotta-200 dark:border-terracotta-800 hover:border-terracotta-400 dark:hover:border-terracotta-600 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-full bg-terracotta-100 dark:bg-terracotta-900/40 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <ArrowRight className="w-5 h-5 text-terracotta-500" />
              </div>
              <p className="font-semibold text-sm text-terracotta-600 dark:text-terracotta-400">View All</p>
              <p className="text-xs text-gray-400 mt-0.5">30+ items</p>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
