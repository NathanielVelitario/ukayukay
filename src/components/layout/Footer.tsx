import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, Mail, MapPin, Phone, Heart } from 'lucide-react';

const footerLinks = {
  Shop: [
    { label: 'All Items', to: '/shop' },
    { label: 'Tops', to: '/shop?category=Tops' },
    { label: 'Bottoms', to: '/shop?category=Bottoms' },
    { label: 'Dresses', to: '/shop?category=Dresses' },
    { label: 'Shoes', to: '/shop?category=Shoes' },
    { label: 'Bags', to: '/shop?category=Bags' },
  ],
  Info: [
    { label: 'About Us', to: '/about' },
    { label: 'How It Works', to: '/about#how-it-works' },
    { label: 'Condition Guide', to: '/about#condition-guide' },
    { label: 'Wishlist', to: '/wishlist' },
  ],
  Support: [
    { label: 'FAQ', to: '/about#faq' },
    { label: 'Shipping Info', to: '/about#shipping' },
    { label: 'Returns & Exchange', to: '/about#returns' },
    { label: 'Contact Us', to: '/about#contact' },
  ],
};

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-20">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-terracotta-400 to-terracotta-600 flex items-center justify-center">
                <span className="text-white text-lg font-display font-bold">T</span>
              </div>
              <span className="font-display font-bold text-xl text-white">
                TindaHang <span className="text-terracotta-400">Ukay</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs mb-6">
              Your go-to ukay-ukay destination for quality pre-loved fashion. 
              Sulit na presyo, premium na kalidad — para sa lahat ng Pilipino! 🇵🇭
            </p>

            {/* Contact */}
            <div className="space-y-2.5 mb-6">
              <div className="flex items-center gap-3 text-sm text-gray-400">
                <MapPin className="w-4 h-4 text-terracotta-400 flex-shrink-0" />
                <span>Quezon City, Metro Manila, Philippines</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-400">
                <Phone className="w-4 h-4 text-terracotta-400 flex-shrink-0" />
                <span>+63 917 123 4567</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-400">
                <Mail className="w-4 h-4 text-terracotta-400 flex-shrink-0" />
                <span>hello@tindahangukay.ph</span>
              </div>
            </div>

            {/* Socials */}
            <div className="flex items-center gap-3">
              {[
                { Icon: Instagram, href: '#', label: 'Instagram' },
                { Icon: Facebook, href: '#', label: 'Facebook' },
                { Icon: Twitter, href: '#', label: 'Twitter/X' },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-xl bg-gray-800 hover:bg-terracotta-600 flex items-center justify-center text-gray-400 hover:text-white transition-all duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
                {title}
              </h3>
              <ul className="space-y-2.5">
                {links.map(({ label, to }) => (
                  <li key={label}>
                    <Link
                      to={to}
                      className="text-gray-400 hover:text-terracotta-400 text-sm transition-colors duration-200"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Payment Methods */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <p className="text-gray-500 text-xs mb-4 uppercase tracking-wider">We Accept</p>
          <div className="flex flex-wrap gap-3">
            {[
              { name: 'GCash', color: 'from-blue-500 to-blue-600', emoji: '💙' },
              { name: 'Maya', color: 'from-green-500 to-green-600', emoji: '💚' },
              { name: 'Cash on Delivery', color: 'from-amber-500 to-amber-600', emoji: '💵' },
              { name: 'Credit Card', color: 'from-gray-600 to-gray-700', emoji: '💳' },
            ].map(({ name, color, emoji }) => (
              <div
                key={name}
                className={`px-3 py-1.5 rounded-lg bg-gradient-to-r ${color} text-white text-xs font-medium flex items-center gap-1.5`}
              >
                <span>{emoji}</span>
                <span>{name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} TindaHang Ukay. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm flex items-center gap-1.5">
            Made with <Heart className="w-3.5 h-3.5 text-terracotta-500 fill-terracotta-500" /> in the Philippines
          </p>
        </div>
      </div>
    </footer>
  );
};
