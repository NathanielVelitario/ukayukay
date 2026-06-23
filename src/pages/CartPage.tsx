import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, Package, Tag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCartStore } from '../store/cartStore';
import { FREE_SHIPPING_THRESHOLD, SHIPPING_FEE } from '../data/products';

export const CartPage: React.FC = () => {
  const { items, removeItem, updateQuantity, getSubtotal, getShippingFee, getTotal, getItemCount, clearCart } = useCartStore();
  const subtotal = getSubtotal();
  const shippingFee = getShippingFee();
  const total = getTotal();
  const freeShippingRemaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  return (
    <main className="min-h-screen pt-20 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-display text-4xl font-bold text-gray-900 dark:text-white">
              Shopping Cart
            </h1>
            <p className="text-gray-400 mt-1">{getItemCount()} {getItemCount() === 1 ? 'item' : 'items'}</p>
          </div>
          {items.length > 0 && (
            <button
              onClick={clearCart}
              id="clear-cart-btn"
              className="text-sm text-red-400 hover:text-red-600 transition-colors flex items-center gap-1.5"
            >
              <Trash2 className="w-4 h-4" />
              Clear Cart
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
              <ShoppingBag className="w-10 h-10 text-terracotta-300" />
            </div>
            <h2 className="font-display text-2xl font-bold text-gray-800 dark:text-white mb-2">
              Your cart is empty
            </h2>
            <p className="text-gray-400 mb-8">
              Wala pa sa cart! Mag-ukay tayo! 🛍️
            </p>
            <Link to="/shop" className="btn-primary" id="cart-browse-btn">
              Browse Items
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Items List */}
            <div className="lg:col-span-2 space-y-4">
              {/* Free shipping progress */}
              {freeShippingRemaining > 0 ? (
                <div className="p-4 rounded-2xl bg-forest-50 dark:bg-forest-950/30 border border-forest-100 dark:border-forest-900">
                  <div className="flex justify-between text-sm text-forest-700 dark:text-forest-400 mb-2">
                    <span>Add <strong>₱{freeShippingRemaining.toLocaleString()}</strong> more for free shipping!</span>
                    <span>₱{FREE_SHIPPING_THRESHOLD.toLocaleString()}</span>
                  </div>
                  <div className="w-full h-2 bg-forest-200 dark:bg-forest-800 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-forest-500 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${(subtotal / FREE_SHIPPING_THRESHOLD) * 100}%` }}
                    />
                  </div>
                </div>
              ) : (
                <div className="p-4 rounded-2xl bg-forest-50 dark:bg-forest-950/30 border border-forest-200 flex items-center gap-3">
                  <Package className="w-5 h-5 text-forest-600" />
                  <p className="text-forest-700 dark:text-forest-400 font-semibold text-sm">
                    🎉 You qualify for FREE shipping!
                  </p>
                </div>
              )}

              <AnimatePresence initial={false}>
                {items.map((item) => (
                  <motion.div
                    key={`${item.product.id}-${item.selectedSize}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -20, height: 0 }}
                    className="card p-5 flex gap-5"
                  >
                    {/* Image */}
                    <Link
                      to={`/product/${item.product.id}`}
                      className="w-28 h-36 rounded-2xl overflow-hidden flex-shrink-0 bg-gray-100"
                    >
                      <img
                        src={item.product.images[0]}
                        alt={item.product.name}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </Link>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-xs text-gray-400 font-medium">{item.product.brand}</p>
                          <Link
                            to={`/product/${item.product.id}`}
                            className="font-semibold text-gray-900 dark:text-white hover:text-terracotta-600 transition-colors"
                          >
                            {item.product.name}
                          </Link>
                          <div className="flex items-center gap-2 mt-1.5">
                            <span className="text-xs text-gray-500 bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded-lg">
                              Size: {item.selectedSize}
                            </span>
                            <span className={`badge-grade-${item.product.condition.toLowerCase()}`}>
                              Grade {item.product.condition}
                            </span>
                          </div>
                        </div>
                        <button
                          onClick={() => removeItem(item.product.id, item.selectedSize)}
                          className="text-gray-300 hover:text-red-500 transition-colors flex-shrink-0 mt-1"
                          aria-label="Remove item"
                          id={`remove-${item.product.id}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between mt-4">
                        {/* Quantity */}
                        <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-800 rounded-xl p-1">
                          <button
                            onClick={() => updateQuantity(item.product.id, item.selectedSize, item.quantity - 1)}
                            className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-white dark:hover:bg-gray-700 transition-colors"
                            aria-label="Decrease"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-8 text-center font-bold text-sm">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.product.id, item.selectedSize, item.quantity + 1)}
                            disabled={item.quantity >= item.product.stock}
                            className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-white dark:hover:bg-gray-700 transition-colors disabled:opacity-40"
                            aria-label="Increase"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {/* Line total */}
                        <div className="text-right">
                          <p className="price-tag font-bold text-lg">
                            ₱{(item.product.price * item.quantity).toLocaleString()}
                          </p>
                          {item.quantity > 1 && (
                            <p className="text-gray-400 text-xs">₱{item.product.price.toLocaleString()} each</p>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {/* Continue Shopping */}
              <Link
                to="/shop"
                id="continue-shopping-btn"
                className="btn-ghost text-sm mt-2 w-fit"
              >
                ← Continue Shopping
              </Link>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="card p-6 sticky top-24">
                <h2 className="font-display font-bold text-xl text-gray-900 dark:text-white mb-5">
                  Order Summary
                </h2>

                <div className="space-y-3 text-sm mb-5">
                  <div className="flex justify-between text-gray-600 dark:text-gray-400">
                    <span>Subtotal ({getItemCount()} items)</span>
                    <span>₱{subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-gray-600 dark:text-gray-400">
                    <span className="flex items-center gap-1.5">
                      <Package className="w-3.5 h-3.5" />
                      Shipping Fee
                    </span>
                    <span className={shippingFee === 0 ? 'text-forest-600 font-semibold' : ''}>
                      {shippingFee === 0 ? 'FREE 🎉' : `₱${SHIPPING_FEE}`}
                    </span>
                  </div>
                  <div className="h-px bg-ukay-border dark:bg-ukay-borderDk" />
                  <div className="flex justify-between font-bold text-gray-900 dark:text-white text-base">
                    <span>Total</span>
                    <span className="price-tag text-xl">₱{total.toLocaleString()}</span>
                  </div>
                </div>

                <Link
                  to="/checkout"
                  id="proceed-checkout-btn"
                  className="btn-primary w-full mb-3"
                >
                  Proceed to Checkout
                  <ArrowRight className="w-4 h-4" />
                </Link>

                {/* Payment icons */}
                <div className="mt-4 pt-4 border-t border-ukay-border dark:border-ukay-borderDk">
                  <p className="text-xs text-gray-400 text-center mb-3">Secure payment via</p>
                  <div className="flex justify-center gap-2 flex-wrap">
                    {['💙 GCash', '💚 Maya', '💵 COD', '💳 Card'].map(m => (
                      <span key={m} className="text-xs bg-gray-100 dark:bg-gray-800 text-gray-500 px-2.5 py-1 rounded-lg font-medium">
                        {m}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
};
