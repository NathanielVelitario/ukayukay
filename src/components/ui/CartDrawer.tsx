import React from 'react';
import { Link } from 'react-router-dom';
import { X, ShoppingBag, Plus, Minus, Trash2, ArrowRight, Package } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCartStore } from '../../store/cartStore';
import { FREE_SHIPPING_THRESHOLD, SHIPPING_FEE } from '../../data/products';

export const CartDrawer: React.FC = () => {
  const { items, isDrawerOpen, closeDrawer, removeItem, updateQuantity, getSubtotal, getShippingFee, getTotal, getItemCount } = useCartStore();
  const subtotal = getSubtotal();
  const shippingFee = getShippingFee();
  const total = getTotal();
  const freeShippingRemaining = FREE_SHIPPING_THRESHOLD - subtotal;

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeDrawer}
            className="fixed inset-0 z-[70] bg-black/40 backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 350 }}
            className="fixed right-0 top-0 bottom-0 z-[80] w-full max-w-md bg-ukay-bg dark:bg-ukay-bgDark shadow-2xl flex flex-col"
            aria-label="Shopping cart"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-ukay-border dark:border-ukay-borderDk">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-5 h-5 text-terracotta-500" />
                <h2 className="font-display font-bold text-xl text-gray-900 dark:text-white">
                  My Cart
                </h2>
                <span className="bg-terracotta-100 text-terracotta-700 text-xs font-bold px-2 py-0.5 rounded-full">
                  {getItemCount()}
                </span>
              </div>
              <button
                id="close-cart-btn"
                onClick={closeDrawer}
                className="btn-ghost p-2"
                aria-label="Close cart"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Free Shipping Progress */}
            {freeShippingRemaining > 0 && items.length > 0 && (
              <div className="px-6 py-3 bg-forest-50 dark:bg-forest-950/30 border-b border-forest-100 dark:border-forest-900">
                <div className="flex justify-between text-xs text-forest-700 dark:text-forest-400 mb-1.5">
                  <span>Add ₱{freeShippingRemaining.toLocaleString()} more for free shipping!</span>
                  <span className="font-semibold">₱{FREE_SHIPPING_THRESHOLD.toLocaleString()}</span>
                </div>
                <div className="w-full h-1.5 bg-forest-200 dark:bg-forest-800 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-forest-500 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min((subtotal / FREE_SHIPPING_THRESHOLD) * 100, 100)}%` }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
              </div>
            )}

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center gap-4 py-16">
                  <div className="w-20 h-20 rounded-full bg-terracotta-50 flex items-center justify-center">
                    <ShoppingBag className="w-9 h-9 text-terracotta-300" />
                  </div>
                  <div>
                    <p className="font-display font-semibold text-gray-700 dark:text-gray-300 text-lg">
                      Your cart is empty
                    </p>
                    <p className="text-gray-400 text-sm mt-1">
                      Find your next ukay-ukay treasure!
                    </p>
                  </div>
                  <Link
                    to="/shop"
                    onClick={closeDrawer}
                    className="btn-primary text-sm"
                    id="cart-shop-link"
                  >
                    Browse Shop
                  </Link>
                </div>
              ) : (
                <AnimatePresence initial={false}>
                  {items.map((item) => (
                    <motion.div
                      key={`${item.product.id}-${item.selectedSize}`}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="flex gap-4 pb-4 border-b border-ukay-border dark:border-ukay-borderDk last:border-0"
                    >
                      {/* Image */}
                      <Link
                        to={`/product/${item.product.id}`}
                        onClick={closeDrawer}
                        className="w-20 h-24 rounded-2xl overflow-hidden flex-shrink-0 bg-gray-100"
                      >
                        <img
                          src={item.product.images[0]}
                          alt={item.product.name}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                        />
                      </Link>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <Link
                          to={`/product/${item.product.id}`}
                          onClick={closeDrawer}
                          className="font-semibold text-sm text-gray-900 dark:text-white hover:text-terracotta-600 line-clamp-2 block"
                        >
                          {item.product.name}
                        </Link>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs text-gray-400">Size: {item.selectedSize}</span>
                          <span className={`badge-grade-${item.product.condition.toLowerCase()}`}>
                            Grade {item.product.condition}
                          </span>
                        </div>
                        <p className="price-tag text-base mt-1">
                          ₱{item.product.price.toLocaleString()}
                        </p>

                        {/* Quantity + Remove */}
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-800 rounded-xl p-1">
                            <button
                              onClick={() => updateQuantity(item.product.id, item.selectedSize, item.quantity - 1)}
                              className="w-6 h-6 rounded-lg flex items-center justify-center hover:bg-white dark:hover:bg-gray-700 transition-colors"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-7 text-center text-sm font-semibold text-gray-800 dark:text-white">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.product.id, item.selectedSize, item.quantity + 1)}
                              className="w-6 h-6 rounded-lg flex items-center justify-center hover:bg-white dark:hover:bg-gray-700 transition-colors"
                              disabled={item.quantity >= item.product.stock}
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <button
                            onClick={() => removeItem(item.product.id, item.selectedSize)}
                            className="text-gray-400 hover:text-red-500 transition-colors p-1"
                            aria-label="Remove item"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>

            {/* Footer Summary */}
            {items.length > 0 && (
              <div className="px-6 py-5 border-t border-ukay-border dark:border-ukay-borderDk space-y-4 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-gray-600 dark:text-gray-400">
                    <span>Subtotal</span>
                    <span>₱{subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-gray-600 dark:text-gray-400">
                    <span className="flex items-center gap-1.5">
                      <Package className="w-3.5 h-3.5" />
                      Shipping
                    </span>
                    <span className={shippingFee === 0 ? 'text-forest-600 font-semibold' : ''}>
                      {shippingFee === 0 ? 'FREE' : `₱${SHIPPING_FEE}`}
                    </span>
                  </div>
                  <div className="flex justify-between font-bold text-base text-gray-900 dark:text-white pt-2 border-t border-ukay-border dark:border-ukay-borderDk">
                    <span>Total</span>
                    <span className="price-tag text-lg">₱{total.toLocaleString()}</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <Link
                    to="/checkout"
                    onClick={closeDrawer}
                    id="checkout-btn"
                    className="btn-primary w-full"
                  >
                    Checkout
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/cart"
                    onClick={closeDrawer}
                    className="btn-secondary w-full text-sm"
                    id="view-cart-btn"
                  >
                    View Full Cart
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
