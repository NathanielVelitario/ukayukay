import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Star, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import { Product } from '../../types';
import { useCartStore } from '../../store/cartStore';
import { useWishlistStore } from '../../store/wishlistStore';

interface ProductCardProps {
  product: Product;
  index?: number;
}

const gradeColors = {
  A: 'badge-grade-a',
  B: 'badge-grade-b',
  C: 'badge-grade-c',
};

const gradeLabels = {
  A: '⭐ Grade A',
  B: '✨ Grade B',
  C: '💎 Grade C',
};

export const ProductCard: React.FC<ProductCardProps> = ({ product, index = 0 }) => {
  const { toggleItem, isWishlisted } = useWishlistStore();
  const { addItem, openDrawer } = useCartStore();
  const wishlisted = isWishlisted(product.id);
  const [addedFeedback, setAddedFeedback] = React.useState(false);

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const defaultSize = product.sizes[0];
    addItem(product, defaultSize);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1500);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleItem(product);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      className="group relative"
    >
      <Link to={`/product/${product.id}`} className="block" id={`product-card-${product.id}`}>
        {/* Image Container */}
        <div className="relative overflow-hidden rounded-3xl bg-gray-100 aspect-[3/4] mb-3">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />

          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {product.isNew && (
              <span className="px-2 py-0.5 rounded-full bg-terracotta-500 text-white text-xs font-bold flex items-center gap-1">
                <Zap className="w-3 h-3" />
                NEW
              </span>
            )}
            {discount && discount >= 20 && (
              <span className="px-2 py-0.5 rounded-full bg-forest-500 text-white text-xs font-bold">
                -{discount}%
              </span>
            )}
          </div>

          {/* Wishlist Button */}
          <button
            onClick={handleWishlist}
            id={`wishlist-${product.id}`}
            aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center
              transition-all duration-200 backdrop-blur-sm
              ${wishlisted
                ? 'bg-red-500 text-white shadow-lg'
                : 'bg-white/80 text-gray-600 hover:bg-red-50 hover:text-red-500'
              }`}
          >
            <Heart className={`w-4 h-4 ${wishlisted ? 'fill-white' : ''}`} />
          </button>

          {/* Quick Add Button */}
          <div className="absolute bottom-3 left-3 right-3 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
            <button
              onClick={handleQuickAdd}
              id={`quick-add-${product.id}`}
              className={`w-full py-2.5 rounded-2xl text-sm font-semibold transition-all duration-200 flex items-center justify-center gap-2
                ${addedFeedback
                  ? 'bg-forest-500 text-white'
                  : 'bg-white text-gray-900 hover:bg-terracotta-50 hover:text-terracotta-700'
                }`}
            >
              {addedFeedback ? (
                <>✓ Added!</>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4" />
                  Quick Add
                </>
              )}
            </button>
          </div>

          {/* Stock warning */}
          {product.stock === 1 && (
            <div className="absolute bottom-3 left-3 right-3 group-hover:hidden">
              <span className="block text-center bg-black/60 text-white text-xs font-semibold px-3 py-1.5 rounded-xl backdrop-blur-sm">
                Last 1 left!
              </span>
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="space-y-1.5 px-1">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <p className="text-xs text-gray-400 font-medium truncate">{product.brand}</p>
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white line-clamp-2 group-hover:text-terracotta-600 transition-colors">
                {product.name}
              </h3>
            </div>
            <span className={gradeColors[product.condition]}>
              {gradeLabels[product.condition].split(' ')[0]}
            </span>
          </div>

          {/* Sizes */}
          <div className="flex flex-wrap gap-1">
            {product.sizes.slice(0, 4).map((size) => (
              <span key={size} className="text-[11px] px-1.5 py-0.5 rounded-md bg-gray-100 dark:bg-gray-800 text-gray-500 font-medium">
                {size}
              </span>
            ))}
            {product.sizes.length > 4 && (
              <span className="text-[11px] px-1.5 py-0.5 rounded-md bg-gray-100 dark:bg-gray-800 text-gray-400">
                +{product.sizes.length - 4}
              </span>
            )}
          </div>

          {/* Price */}
          <div className="flex items-center gap-2">
            <span className="price-tag text-base">₱{product.price.toLocaleString()}</span>
            {product.originalPrice && (
              <span className="text-gray-400 text-xs line-through">
                ₱{product.originalPrice.toLocaleString()}
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
};
