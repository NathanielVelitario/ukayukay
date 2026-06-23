import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronRight, Package, Smartphone, CreditCard, Banknote, Check, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCartStore } from '../store/cartStore';
import { ShippingAddress, PaymentMethod } from '../types';
import { SHIPPING_FEE, FREE_SHIPPING_THRESHOLD } from '../data/products';

const PROVINCES = [
  'Metro Manila', 'Cebu', 'Davao', 'Laguna', 'Cavite', 'Bulacan', 'Rizal',
  'Pampanga', 'Batangas', 'Negros Occidental', 'Iloilo', 'Pangasinan', 'Other'
];

type Step = 'shipping' | 'payment' | 'review' | 'success';

const paymentOptions: { id: PaymentMethod; label: string; icon: React.ReactNode; desc: string; color: string }[] = [
  {
    id: 'gcash',
    label: 'GCash',
    icon: <span className="text-2xl">💙</span>,
    desc: 'Pay via GCash e-wallet',
    color: 'border-blue-300 bg-blue-50',
  },
  {
    id: 'maya',
    label: 'Maya (PayMaya)',
    icon: <span className="text-2xl">💚</span>,
    desc: 'Pay via Maya e-wallet',
    color: 'border-green-300 bg-green-50',
  },
  {
    id: 'cod',
    label: 'Cash on Delivery',
    icon: <Banknote className="w-6 h-6 text-amber-500" />,
    desc: 'Pay when you receive your order',
    color: 'border-amber-300 bg-amber-50',
  },
  {
    id: 'card',
    label: 'Credit / Debit Card',
    icon: <CreditCard className="w-6 h-6 text-gray-500" />,
    desc: 'Visa, Mastercard, etc.',
    color: 'border-gray-300 bg-gray-50',
  },
];

const defaultAddress: ShippingAddress = {
  fullName: '',
  phone: '',
  street: '',
  barangay: '',
  city: '',
  province: '',
  zipCode: '',
};

export const CheckoutPage: React.FC = () => {
  const navigate = useNavigate();
  const { items, getSubtotal, getShippingFee, getTotal, clearCart } = useCartStore();
  const [step, setStep] = React.useState<Step>('shipping');
  const [address, setAddress] = React.useState<ShippingAddress>(defaultAddress);
  const [paymentMethod, setPaymentMethod] = React.useState<PaymentMethod | null>(null);
  const [errors, setErrors] = React.useState<Partial<Record<keyof ShippingAddress, string>>>({});
  const [orderNumber] = React.useState(() => `TUK-${Date.now().toString().slice(-6)}`);

  const subtotal = getSubtotal();
  const shippingFee = getShippingFee();
  const total = getTotal();

  if (items.length === 0 && step !== 'success') {
    return (
      <main className="min-h-screen pt-24 flex items-center justify-center">
        <div className="text-center">
          <p className="text-5xl mb-4">🛒</p>
          <h1 className="font-display text-2xl font-bold mb-3">Your cart is empty</h1>
          <Link to="/shop" className="btn-primary">Browse Shop</Link>
        </div>
      </main>
    );
  }

  const validateShipping = () => {
    const newErrors: typeof errors = {};
    if (!address.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!address.phone.match(/^(09|\+639)\d{9}$/)) newErrors.phone = 'Enter valid PH mobile (09XXXXXXXXX)';
    if (!address.street.trim()) newErrors.street = 'Street address is required';
    if (!address.barangay.trim()) newErrors.barangay = 'Barangay is required';
    if (!address.city.trim()) newErrors.city = 'City/Municipality is required';
    if (!address.province) newErrors.province = 'Province is required';
    if (!address.zipCode.match(/^\d{4}$/)) newErrors.zipCode = '4-digit zip code required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateShipping()) setStep('payment');
  };

  const handlePlaceOrder = () => {
    if (!paymentMethod) return;
    clearCart();
    setStep('success');
  };

  const steps: { id: Step; label: string }[] = [
    { id: 'shipping', label: 'Shipping' },
    { id: 'payment', label: 'Payment' },
    { id: 'review', label: 'Review' },
  ];

  return (
    <main className="min-h-screen pt-20 pb-16 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
        {step !== 'success' && (
          <>
            {/* Header */}
            <div className="flex items-center gap-3 mb-8">
              <Link to="/cart" className="text-gray-400 hover:text-terracotta-600 transition-colors text-sm">
                ← Back to Cart
              </Link>
              <ChevronRight className="w-4 h-4 text-gray-300" />
              <h1 className="font-display text-2xl font-bold text-gray-900 dark:text-white">Checkout</h1>
            </div>

            {/* Steps */}
            <div className="flex items-center justify-center gap-2 mb-10">
              {steps.map((s, i) => (
                <React.Fragment key={s.id}>
                  <button
                    onClick={() => {
                      if (s.id === 'shipping') setStep('shipping');
                      if (s.id === 'payment' && step === 'review') setStep('payment');
                    }}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                      step === s.id
                        ? 'bg-terracotta-500 text-white shadow-md'
                        : steps.indexOf({ id: step, label: '' } as any) > i
                        ? 'bg-forest-100 text-forest-700'
                        : 'bg-gray-200 dark:bg-gray-700 text-gray-500'
                    }`}
                    id={`step-${s.id}`}
                  >
                    <span className="w-5 h-5 rounded-full bg-white/30 flex items-center justify-center text-xs font-bold">
                      {i + 1}
                    </span>
                    {s.label}
                  </button>
                  {i < steps.length - 1 && <div className="w-8 h-px bg-gray-300 dark:bg-gray-600" />}
                </React.Fragment>
              ))}
            </div>
          </>
        )}

        <AnimatePresence mode="wait">
          {/* ── SHIPPING ── */}
          {step === 'shipping' && (
            <motion.div
              key="shipping"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="grid lg:grid-cols-3 gap-8"
            >
              <div className="lg:col-span-2">
                <div className="card p-6">
                  <h2 className="font-display font-bold text-xl text-gray-900 dark:text-white mb-6">
                    Shipping Address
                  </h2>
                  <form onSubmit={handleShippingSubmit} className="space-y-4" noValidate>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5" htmlFor="fullName">
                          Full Name *
                        </label>
                        <input
                          id="fullName"
                          type="text"
                          value={address.fullName}
                          onChange={e => setAddress(a => ({ ...a, fullName: e.target.value }))}
                          placeholder="Juan dela Cruz"
                          className={`input-field ${errors.fullName ? 'border-red-300 focus:ring-red-300' : ''}`}
                        />
                        {errors.fullName && <p className="text-red-500 text-xs mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" />{errors.fullName}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5" htmlFor="phone">
                          Mobile Number *
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          value={address.phone}
                          onChange={e => setAddress(a => ({ ...a, phone: e.target.value }))}
                          placeholder="09XX XXX XXXX"
                          className={`input-field ${errors.phone ? 'border-red-300 focus:ring-red-300' : ''}`}
                        />
                        {errors.phone && <p className="text-red-500 text-xs mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" />{errors.phone}</p>}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5" htmlFor="street">
                        Street Address / House No. *
                      </label>
                      <input
                        id="street"
                        type="text"
                        value={address.street}
                        onChange={e => setAddress(a => ({ ...a, street: e.target.value }))}
                        placeholder="123 Rizal St., Apt 4B"
                        className={`input-field ${errors.street ? 'border-red-300' : ''}`}
                      />
                      {errors.street && <p className="text-red-500 text-xs mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" />{errors.street}</p>}
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5" htmlFor="barangay">
                          Barangay *
                        </label>
                        <input
                          id="barangay"
                          type="text"
                          value={address.barangay}
                          onChange={e => setAddress(a => ({ ...a, barangay: e.target.value }))}
                          placeholder="Barangay San Antonio"
                          className={`input-field ${errors.barangay ? 'border-red-300' : ''}`}
                        />
                        {errors.barangay && <p className="text-red-500 text-xs mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" />{errors.barangay}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5" htmlFor="city">
                          City / Municipality *
                        </label>
                        <input
                          id="city"
                          type="text"
                          value={address.city}
                          onChange={e => setAddress(a => ({ ...a, city: e.target.value }))}
                          placeholder="Quezon City"
                          className={`input-field ${errors.city ? 'border-red-300' : ''}`}
                        />
                        {errors.city && <p className="text-red-500 text-xs mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" />{errors.city}</p>}
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5" htmlFor="province">
                          Province *
                        </label>
                        <select
                          id="province"
                          value={address.province}
                          onChange={e => setAddress(a => ({ ...a, province: e.target.value }))}
                          className={`input-field ${errors.province ? 'border-red-300' : ''}`}
                        >
                          <option value="">Select province</option>
                          {PROVINCES.map(p => <option key={p} value={p}>{p}</option>)}
                        </select>
                        {errors.province && <p className="text-red-500 text-xs mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" />{errors.province}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5" htmlFor="zipCode">
                          ZIP Code *
                        </label>
                        <input
                          id="zipCode"
                          type="text"
                          maxLength={4}
                          value={address.zipCode}
                          onChange={e => setAddress(a => ({ ...a, zipCode: e.target.value.replace(/\D/g, '') }))}
                          placeholder="1100"
                          className={`input-field ${errors.zipCode ? 'border-red-300' : ''}`}
                        />
                        {errors.zipCode && <p className="text-red-500 text-xs mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" />{errors.zipCode}</p>}
                      </div>
                    </div>

                    <button type="submit" id="continue-to-payment-btn" className="btn-primary w-full mt-2">
                      Continue to Payment
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </form>
                </div>
              </div>

              {/* Mini Order Summary */}
              <div className="card p-5 h-fit sticky top-24">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-4 text-sm uppercase tracking-wide">
                  Order Summary
                </h3>
                <div className="space-y-3 mb-4">
                  {items.map(item => (
                    <div key={`${item.product.id}-${item.selectedSize}`} className="flex gap-3 text-sm">
                      <div className="w-12 h-14 rounded-xl overflow-hidden flex-shrink-0">
                        <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-gray-800 dark:text-gray-200 line-clamp-1 text-xs">{item.product.name}</p>
                        <p className="text-gray-400 text-xs">Size: {item.selectedSize} × {item.quantity}</p>
                        <p className="price-tag text-sm font-bold">₱{(item.product.price * item.quantity).toLocaleString()}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="border-t border-ukay-border dark:border-ukay-borderDk pt-3 space-y-1.5 text-sm">
                  <div className="flex justify-between text-gray-500"><span>Subtotal</span><span>₱{subtotal.toLocaleString()}</span></div>
                  <div className="flex justify-between text-gray-500"><span>Shipping</span><span className={shippingFee === 0 ? 'text-forest-600 font-semibold' : ''}>{shippingFee === 0 ? 'FREE' : `₱${SHIPPING_FEE}`}</span></div>
                  <div className="flex justify-between font-bold text-gray-900 dark:text-white pt-1 border-t border-ukay-border dark:border-ukay-borderDk">
                    <span>Total</span>
                    <span className="price-tag">₱{total.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* ── PAYMENT ── */}
          {step === 'payment' && (
            <motion.div
              key="payment"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="max-w-xl mx-auto"
            >
              <div className="card p-6">
                <h2 className="font-display font-bold text-xl text-gray-900 dark:text-white mb-6">
                  Payment Method
                </h2>
                <div className="space-y-3 mb-6">
                  {paymentOptions.map(opt => (
                    <button
                      key={opt.id}
                      onClick={() => setPaymentMethod(opt.id)}
                      id={`payment-${opt.id}`}
                      className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 transition-all ${
                        paymentMethod === opt.id
                          ? `${opt.color} border-opacity-100 shadow-md`
                          : 'border-ukay-border dark:border-ukay-borderDk hover:border-terracotta-200 bg-white dark:bg-gray-800'
                      }`}
                    >
                      <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center flex-shrink-0">
                        {opt.icon}
                      </div>
                      <div className="text-left flex-1">
                        <p className="font-semibold text-gray-800 dark:text-gray-200">{opt.label}</p>
                        <p className="text-gray-400 text-xs">{opt.desc}</p>
                      </div>
                      {paymentMethod === opt.id && (
                        <div className="w-5 h-5 rounded-full bg-terracotta-500 flex items-center justify-center flex-shrink-0">
                          <Check className="w-3 h-3 text-white" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>

                {/* GCash / Maya instructions */}
                {(paymentMethod === 'gcash' || paymentMethod === 'maya') && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 rounded-2xl bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800 mb-5"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <Smartphone className="w-4 h-4 text-blue-600" />
                      <p className="text-blue-700 dark:text-blue-400 font-semibold text-sm">
                        {paymentMethod === 'gcash' ? 'GCash' : 'Maya'} Payment Instructions
                      </p>
                    </div>
                    <p className="text-blue-600 dark:text-blue-300 text-xs leading-relaxed">
                      After placing your order, you'll receive a payment link via SMS or email. 
                      Complete the payment within 24 hours to confirm your order.
                      <br /><br />
                      <strong>Account name:</strong> TindaHang Ukay<br />
                      <strong>Number:</strong> 09XX XXX XXXX
                    </p>
                  </motion.div>
                )}

                <div className="flex gap-3">
                  <button onClick={() => setStep('shipping')} className="btn-secondary flex-1">
                    ← Back
                  </button>
                  <button
                    onClick={() => paymentMethod && setStep('review')}
                    disabled={!paymentMethod}
                    id="continue-to-review-btn"
                    className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Review Order
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* ── REVIEW ── */}
          {step === 'review' && (
            <motion.div
              key="review"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="max-w-xl mx-auto space-y-5"
            >
              {/* Shipping Summary */}
              <div className="card p-5">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="font-semibold text-gray-900 dark:text-white">Shipping Address</h3>
                  <button onClick={() => setStep('shipping')} className="text-terracotta-600 text-sm font-medium hover:underline">Edit</button>
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-300 space-y-0.5">
                  <p className="font-medium text-gray-900 dark:text-white">{address.fullName}</p>
                  <p>{address.phone}</p>
                  <p>{address.street}, Brgy. {address.barangay}</p>
                  <p>{address.city}, {address.province} {address.zipCode}</p>
                </div>
              </div>

              {/* Payment Summary */}
              <div className="card p-5">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="font-semibold text-gray-900 dark:text-white">Payment Method</h3>
                  <button onClick={() => setStep('payment')} className="text-terracotta-600 text-sm font-medium hover:underline">Edit</button>
                </div>
                <p className="text-sm text-gray-700 dark:text-gray-300 font-medium">
                  {paymentOptions.find(o => o.id === paymentMethod)?.label}
                </p>
              </div>

              {/* Items */}
              <div className="card p-5">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Items ({items.length})</h3>
                <div className="space-y-3">
                  {items.map(item => (
                    <div key={`${item.product.id}-${item.selectedSize}`} className="flex gap-3 text-sm">
                      <div className="w-14 h-16 rounded-xl overflow-hidden flex-shrink-0">
                        <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-gray-800 dark:text-gray-200">{item.product.name}</p>
                        <p className="text-gray-400 text-xs">Size {item.selectedSize} · Qty {item.quantity}</p>
                        <p className="price-tag font-bold">₱{(item.product.price * item.quantity).toLocaleString()}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="border-t border-ukay-border dark:border-ukay-borderDk mt-4 pt-4 space-y-2 text-sm">
                  <div className="flex justify-between text-gray-500"><span>Subtotal</span><span>₱{subtotal.toLocaleString()}</span></div>
                  <div className="flex justify-between text-gray-500"><span>Shipping</span><span className={shippingFee === 0 ? 'text-forest-600 font-bold' : ''}>{shippingFee === 0 ? 'FREE' : `₱${SHIPPING_FEE}`}</span></div>
                  <div className="flex justify-between font-bold text-base text-gray-900 dark:text-white">
                    <span>Total</span>
                    <span className="price-tag text-xl">₱{total.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <button onClick={() => setStep('payment')} className="btn-secondary flex-1">← Back</button>
                <button onClick={handlePlaceOrder} id="place-order-btn" className="btn-primary flex-1">
                  Place Order 🎉
                </button>
              </div>
            </motion.div>
          )}

          {/* ── SUCCESS ── */}
          {step === 'success' && (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-lg mx-auto text-center py-16"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                className="w-24 h-24 rounded-full bg-gradient-to-br from-forest-400 to-forest-600 flex items-center justify-center mx-auto mb-8 shadow-xl"
              >
                <Check className="w-12 h-12 text-white" />
              </motion.div>

              <h1 className="font-display text-4xl font-bold text-gray-900 dark:text-white mb-3">
                Order Placed! 🎉
              </h1>
              <p className="text-gray-500 text-lg mb-2">
                Salamat sa iyong order, {address.fullName.split(' ')[0]}!
              </p>
              <p className="text-gray-400 mb-8">
                Order #{orderNumber} · We'll send a confirmation to your phone.
              </p>

              <div className="card p-6 text-left mb-8">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-4">What's next?</h3>
                <div className="space-y-3">
                  {[
                    { emoji: '📦', title: 'Order confirmed', desc: 'We\'ll verify your order within 1-2 hours' },
                    { emoji: '🚚', title: 'Shipping', desc: 'Your items will be packed and shipped in 1-3 business days' },
                    { emoji: '🏠', title: 'Delivery', desc: `Delivered to ${address.city} within 3-7 business days` },
                  ].map(({ emoji, title, desc }) => (
                    <div key={title} className="flex gap-3">
                      <span className="text-xl flex-shrink-0">{emoji}</span>
                      <div>
                        <p className="font-medium text-sm text-gray-800 dark:text-gray-200">{title}</p>
                        <p className="text-gray-400 text-xs">{desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-3">
                <Link to="/" className="btn-secondary flex-1" id="back-home-btn">Back to Home</Link>
                <Link to="/shop" className="btn-primary flex-1" id="continue-shopping-success-btn">
                  Shop More! 🛍️
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
};
