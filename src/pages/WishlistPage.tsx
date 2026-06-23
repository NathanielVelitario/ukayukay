import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useWishlistStore } from '../store/wishlistStore';
import { useCartStore } from '../store/cartStore';
import { ProductCard } from '../components/ui/ProductCard';

export const WishlistPage: React.FC = () => {
  const { items, removeItem, clearWishlist } = useWishlistStore();
  const { addItem } = useCartStore();

  return (
    <main className="min-h-screen pt-20 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-display text-4xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
              My Wishlist
              <Heart className="w-8 h-8 text-terracotta-500 fill-terracotta-500" />
            </h1>
            <p className="text-gray-400 mt-1">{items.length} {items.length === 1 ? 'saved item' : 'saved items'}</p>
          </div>
          {items.length > 0 && (
            <button
              onClick={clearWishlist}
              id="clear-wishlist-btn"
              className="text-sm text-red-400 hover:text-red-600 transition-colors flex items-center gap-1.5"
            >
              <Trash2 className="w-4 h-4" />
              Clear all
            </button>
          )}
        </div>

        {items.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-32"
          >
            <div className="w-24 h-24 rounded-full bg-terracotta-50 flex items-center justify-center mx-auto mb-6">
              <Heart className="w-10 h-10 text-terracotta-300" />
            </div>
            <h2 className="font-display text-2xl font-bold text-gray-800 dark:text-white mb-2">
              No saved items yet
            </h2>
            <p className="text-gray-400 mb-8">
              Mag-heart ng mga gusto mo para hindi mawala! 💕
            </p>
            <Link to="/shop" className="btn-primary" id="wishlist-browse-btn">
              Browse Shop
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        ) : (
          <>
            {/* Move all to cart */}
            <div className="flex justify-end mb-6">
              <button
                id="move-all-to-cart-btn"
                onClick={() => {
                  items.forEach(p => addItem(p, p.sizes[0]));
                }}
                className="btn-primary text-sm"
              >
                <ShoppingBag className="w-4 h-4" />
                Move All to Cart
              </button>
            </div>

            <motion.div
              layout
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6"
            >
              <AnimatePresence>
                {items.map((product, index) => (
                  <motion.div
                    key={product.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ProductCard product={product} index={index} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </>
        )}
      </div>
    </main>
  );
};
