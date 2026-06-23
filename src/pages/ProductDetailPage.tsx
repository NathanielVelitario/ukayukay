import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Heart, ShoppingBag, ArrowLeft, ChevronLeft, ChevronRight,
  Share2, Star, Package, Shield, Truck, RefreshCw, Check
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { getProductById, products } from '../data/products';
import { useCartStore } from '../store/cartStore';
import { useWishlistStore } from '../store/wishlistStore';
import { ProductSize } from '../types';
import { ProductCard } from '../components/ui/ProductCard';

const gradeInfo = {
  A: { label: 'Grade A — Like New', color: 'text-forest-600 bg-forest-50 border-forest-200', desc: 'No visible wear, no flaws. Might have original tags.' },
  B: { label: 'Grade B — Good Condition', color: 'text-amber-700 bg-amber-50 border-amber-200', desc: 'Minor signs of use. All functional, may have small flaw.' },
  C: { label: 'Grade C — Fair Condition', color: 'text-terracotta-600 bg-terracotta-50 border-terracotta-200', desc: 'Visible wear priced to reflect. Great value find!' },
};

export const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const product = getProductById(id!);

  const [selectedImage, setSelectedImage] = React.useState(0);
  const [selectedSize, setSelectedSize] = React.useState<ProductSize | null>(null);
  const [quantity, setQuantity] = React.useState(1);
  const [showSizeError, setShowSizeError] = React.useState(false);
  const [added, setAdded] = React.useState(false);

  const { addItem } = useCartStore();
  const { toggleItem, isWishlisted } = useWishlistStore();

  if (!product) {
    return (
      <main className="min-h-screen pt-24 flex items-center justify-center">
        <div className="text-center">
          <p className="text-6xl mb-4">😢</p>
          <h1 className="font-display text-2xl font-bold text-gray-900 mb-2">Product not found</h1>
          <Link to="/shop" className="btn-primary mt-4">Back to Shop</Link>
        </div>
      </main>
    );
  }

  const wishlisted = isWishlisted(product.id);
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    if (!selectedSize) {
      setShowSizeError(true);
      return;
    }
    setShowSizeError(false);
    addItem(product, selectedSize, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title: product.name, url: window.location.href });
    } else {
      navigator.clipboard.writeText(window.location.href);
    }
  };

  return (
    <main className="min-h-screen pt-20 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-400 mb-8" aria-label="Breadcrumb">
          <button onClick={() => navigate(-1)} className="flex items-center gap-1 hover:text-terracotta-600 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
          <span>/</span>
          <Link to="/shop" className="hover:text-terracotta-600 transition-colors">Shop</Link>
          <span>/</span>
          <Link to={`/shop?category=${product.category}`} className="hover:text-terracotta-600 transition-colors">{product.category}</Link>
          <span>/</span>
          <span className="text-gray-600 dark:text-gray-300 truncate max-w-xs">{product.name}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-12 xl:gap-20">
          {/* Images */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="relative rounded-4xl overflow-hidden aspect-[4/5] bg-gray-100 group">
              <AnimatePresence mode="wait">
                <motion.img
                  key={selectedImage}
                  src={product.images[selectedImage]}
                  alt={`${product.name} - Image ${selectedImage + 1}`}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.3 }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>

              {/* Nav arrows */}
              {product.images.length > 1 && (
                <>
                  <button
                    onClick={() => setSelectedImage((i) => (i - 1 + product.images.length) % product.images.length)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center shadow-md hover:bg-white transition-colors opacity-0 group-hover:opacity-100"
                    id="prev-image-btn"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="w-5 h-5 text-gray-700" />
                  </button>
                  <button
                    onClick={() => setSelectedImage((i) => (i + 1) % product.images.length)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center shadow-md hover:bg-white transition-colors opacity-0 group-hover:opacity-100"
                    id="next-image-btn"
                    aria-label="Next image"
                  >
                    <ChevronRight className="w-5 h-5 text-gray-700" />
                  </button>
                </>
              )}

              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {product.isNew && (
                  <span className="px-3 py-1 rounded-full bg-terracotta-500 text-white text-xs font-bold">NEW</span>
                )}
                {discount && (
                  <span className="px-3 py-1 rounded-full bg-forest-500 text-white text-xs font-bold">-{discount}%</span>
                )}
              </div>
            </div>

            {/* Thumbnail Row */}
            {product.images.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    id={`thumb-${idx}`}
                    className={`w-20 h-24 rounded-2xl overflow-hidden flex-shrink-0 transition-all ${
                      selectedImage === idx
                        ? 'ring-2 ring-terracotta-500 ring-offset-2'
                        : 'opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            {/* Header */}
            <div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm text-gray-400 font-medium mb-1">{product.brand}</p>
                  <h1 className="font-display text-3xl font-bold text-gray-900 dark:text-white leading-tight">
                    {product.name}
                  </h1>
                </div>
                <div className="flex gap-2 flex-shrink-0">
                  <button
                    onClick={() => toggleItem(product)}
                    id="detail-wishlist-btn"
                    className={`w-11 h-11 rounded-2xl flex items-center justify-center transition-all ${
                      wishlisted
                        ? 'bg-red-500 text-white shadow-md'
                        : 'bg-gray-100 dark:bg-gray-800 text-gray-600 hover:bg-red-50 hover:text-red-500'
                    }`}
                    aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                  >
                    <Heart className={`w-5 h-5 ${wishlisted ? 'fill-white' : ''}`} />
                  </button>
                  <button
                    onClick={handleShare}
                    id="share-btn"
                    className="w-11 h-11 rounded-2xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-600 hover:bg-gray-200 transition-colors"
                    aria-label="Share product"
                  >
                    <Share2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-3 mt-4">
                <span className="font-display font-bold text-4xl text-terracotta-600">
                  ₱{product.price.toLocaleString()}
                </span>
                {product.originalPrice && (
                  <span className="text-gray-400 text-lg line-through">
                    ₱{product.originalPrice.toLocaleString()}
                  </span>
                )}
                {discount && (
                  <span className="px-2 py-0.5 rounded-lg bg-forest-100 text-forest-700 text-sm font-bold">
                    Save {discount}%
                  </span>
                )}
              </div>
            </div>

            {/* Condition Grade */}
            <div className={`flex items-start gap-3 p-4 rounded-2xl border ${gradeInfo[product.condition].color}`}>
              <Shield className="w-5 h-5 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-sm">{gradeInfo[product.condition].label}</p>
                <p className="text-xs mt-0.5 opacity-80">{gradeInfo[product.condition].desc}</p>
              </div>
            </div>

            {/* Color */}
            <div>
              <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Color: <span className="text-gray-900 dark:text-white">{product.color}</span>
              </p>
            </div>

            {/* Size Selector */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">Select Size</p>
                {showSizeError && (
                  <p className="text-red-500 text-xs animate-pulse">Please select a size</p>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => { setSelectedSize(size); setShowSizeError(false); }}
                    id={`size-${size}`}
                    className={`px-4 py-2.5 rounded-xl border-2 text-sm font-semibold transition-all ${
                      selectedSize === size
                        ? 'bg-terracotta-500 border-terracotta-500 text-white shadow-md'
                        : showSizeError
                        ? 'border-red-200 text-gray-600 hover:border-terracotta-300'
                        : 'border-ukay-border dark:border-ukay-borderDk text-gray-600 dark:text-gray-300 hover:border-terracotta-300'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div>
              <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">Quantity</p>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-800 rounded-xl p-1.5">
                  <button
                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                    className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-white dark:hover:bg-gray-700 transition-colors font-bold"
                    id="qty-minus-btn"
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <span className="w-10 text-center font-bold text-gray-800 dark:text-white">{quantity}</span>
                  <button
                    onClick={() => setQuantity(q => Math.min(product.stock, q + 1))}
                    className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-white dark:hover:bg-gray-700 transition-colors font-bold"
                    disabled={quantity >= product.stock}
                    id="qty-plus-btn"
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
                <p className="text-sm text-gray-400">
                  {product.stock === 1 ? '⚠️ Last 1 in stock!' : `${product.stock} available`}
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-2">
              <button
                onClick={handleAddToCart}
                id="add-to-cart-btn"
                className={`btn-primary flex-1 text-base py-4 ${added ? '!bg-forest-500 !shadow-none' : ''}`}
              >
                {added ? (
                  <><Check className="w-5 h-5" />Added to Cart!</>
                ) : (
                  <><ShoppingBag className="w-5 h-5" />Add to Cart</>
                )}
              </button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-3 pt-2">
              {[
                { Icon: Truck, label: 'Free shipping', sublabel: 'on ₱1,500+' },
                { Icon: Shield, label: 'Buyer protection', sublabel: 'Quality assured' },
                { Icon: RefreshCw, label: 'Easy returns', sublabel: 'Within 7 days' },
              ].map(({ Icon, label, sublabel }) => (
                <div key={label} className="text-center p-3 rounded-2xl bg-gray-50 dark:bg-gray-800">
                  <Icon className="w-5 h-5 text-terracotta-500 mx-auto mb-1.5" />
                  <p className="text-xs font-semibold text-gray-700 dark:text-gray-300">{label}</p>
                  <p className="text-[10px] text-gray-400">{sublabel}</p>
                </div>
              ))}
            </div>

            {/* Description */}
            <div className="pt-2">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Description</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">{product.description}</p>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {product.tags.map(tag => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 text-xs"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-20">
            <h2 className="section-title mb-2">You May Also Like</h2>
            <p className="section-subtitle mb-8">More from {product.category}</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {relatedProducts.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
};
