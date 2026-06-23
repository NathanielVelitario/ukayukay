import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Recycle, Heart, Shield, Leaf, Star } from 'lucide-react';
import { motion } from 'framer-motion';

const teamMembers = [
  { name: 'Maria Santos', role: 'Founder & Chief Ukay-er', emoji: '👑', bio: 'Started TindaHang Ukay from a small tiangge stall in Cubao. Now delivering pre-loved fashion nationwide!' },
  { name: 'Jose Reyes', role: 'Lead Curator', emoji: '🔍', bio: 'Eyes for quality — Jose inspects every single item before it goes up on the site. Grade A certified!' },
  { name: 'Ana Cruz', role: 'Head of Packaging', emoji: '📦', bio: 'Ana ensures every order is packed with love, care, and eco-friendly materials para sa ating kalikasan.' },
];

const values = [
  { Icon: Recycle, title: 'Sustainability', desc: 'Every ukay purchase extends a garment\'s life and keeps it out of landfills. Fashion na may puso para sa kalikasan.', color: 'text-forest-600 bg-forest-50' },
  { Icon: Shield, title: 'Quality Assured', desc: 'Every item is carefully inspected and graded A, B, or C so you know exactly what you\'re getting.', color: 'text-blue-600 bg-blue-50' },
  { Icon: Heart, title: 'Community First', desc: 'We support local thrift culture and empower Filipinos to express their style without breaking the bank.', color: 'text-terracotta-600 bg-terracotta-50' },
  { Icon: Leaf, title: 'Eco Packaging', desc: 'Orders are shipped in recyclable and biodegradable materials. Sulit at sustainable!', color: 'text-amber-600 bg-amber-50' },
];

export const AboutPage: React.FC = () => {
  return (
    <main className="min-h-screen pt-20">
      {/* Hero */}
      <section className="relative overflow-hidden py-24 bg-gradient-to-br from-terracotta-50 via-cream-50 to-forest-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-terracotta-100/60 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-forest-100/60 blur-3xl" />
        </div>
        <div className="max-w-4xl mx-auto px-4 text-center relative">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-6xl mb-6 block">🇵🇭</span>
            <h1 className="font-display text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              Ang Aming Kwento
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed max-w-2xl mx-auto mb-8">
              TindaHang Ukay was born from a simple belief: 
              <strong className="text-terracotta-600"> great fashion shouldn't cost a fortune</strong>, 
              and pre-loved clothes deserve a second life.
            </p>
            <Link to="/shop" className="btn-primary text-lg px-8 py-4">
              Shop Our Collection
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section id="how-it-works" className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="section-title mb-6">From Tiangge to Your Doorstep</h2>
              <div className="space-y-4 text-gray-600 dark:text-gray-300 leading-relaxed">
                <p>
                  It started in 2019 when founder Maria Santos began selling pre-loved clothes 
                  at the Avenida tiangge in Manila. The response was overwhelming — Filipinos 
                  were hungry for quality ukay-ukay at fair prices.
                </p>
                <p>
                  Today, TindaHang Ukay is an online platform dedicated to bringing the best 
                  pre-loved fashion finds directly to your doorstep, anywhere in the Philippines.
                </p>
                <p>
                  <strong className="text-gray-800 dark:text-white">Our mission:</strong> Make sustainable 
                  fashion accessible to every Filipino — from Metro Manila to Mindanao.
                </p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square rounded-4xl overflow-hidden shadow-card-hover">
                <img
                  src="https://picsum.photos/seed/ukay_about1/600/600"
                  alt="TindaHang Ukay story"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 w-24 h-24 rounded-3xl overflow-hidden shadow-lg border-4 border-white dark:border-gray-900">
                <img src="https://picsum.photos/seed/ukay_about2/200/200" alt="detail" className="w-full h-full object-cover" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gradient-to-b from-ukay-bg to-cream-50/50 dark:from-ukay-bgDark dark:to-gray-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="section-title">How It Works</h2>
            <p className="section-subtitle">Buying ukay-ukay online, the easy way</p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { step: '01', emoji: '🔍', title: 'Browse & Filter', desc: 'Find items by category, size, condition grade, and price range.' },
              { step: '02', emoji: '❤️', title: 'Save to Wishlist', desc: 'Heart items you love and come back to them anytime.' },
              { step: '03', emoji: '🛍️', title: 'Add to Cart', desc: 'Select your size and add to cart. Fast checkout awaits!' },
              { step: '04', emoji: '🚚', title: 'Get Delivered', desc: 'Pay via GCash, Maya, COD, or card. Shipped nationwide!' },
            ].map(({ step, emoji, title, desc }, i) => (
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card p-6 text-center card-hover"
              >
                <div className="text-4xl mb-3">{emoji}</div>
                <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-terracotta-100 text-terracotta-600 text-xs font-bold mb-3">
                  {step}
                </div>
                <h3 className="font-display font-bold text-lg text-gray-900 dark:text-white mb-2">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Condition Guide */}
      <section id="condition-guide" className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="section-title">Our Condition Guide</h2>
            <p className="section-subtitle">We grade every item so you know what to expect</p>
          </motion.div>

          <div className="space-y-4">
            {[
              { grade: 'A', color: 'border-forest-300 bg-forest-50', badge: 'badge-grade-a', title: 'Grade A — Like New', desc: 'The cream of the crop. Items in Grade A condition show minimal to no signs of wear. They may come with original tags or packaging. These pieces could easily pass for brand new!', items: ['No visible stains', 'No fading or pilling', 'All buttons/zippers functional', 'May have original tags'] },
              { grade: 'B', color: 'border-amber-300 bg-amber-50', badge: 'badge-grade-b', title: 'Grade B — Good Condition', desc: 'Well-loved but still in great shape. Grade B items show some signs of use but are fully functional and presentable. Minor flaws are clearly disclosed.', items: ['Minor wear visible on close inspection', 'May have small flaw (noted in description)', 'Color remains vibrant', 'Fully wearable and functional'] },
              { grade: 'C', color: 'border-terracotta-300 bg-terracotta-50', badge: 'badge-grade-c', title: 'Grade C — Fair Condition', desc: 'The budget hunter\'s dream! Grade C items show visible wear but are still wearable and honestly priced. Great for everyday use or DIY upcycling.', items: ['Visible wear, fading, or marks', 'Priced to reflect condition', 'Great for casual use', 'DIY/upcycling potential'] },
            ].map(({ grade, color, badge, title, desc, items: points }, i) => (
              <motion.div
                key={grade}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`rounded-3xl border-2 ${color} p-6`}
              >
                <div className="flex items-start gap-4">
                  <span className={`${badge} text-sm py-1 px-3 flex-shrink-0`}>Grade {grade}</span>
                  <div>
                    <h3 className="font-display font-bold text-lg text-gray-900 dark:text-gray-800 mb-2">{title}</h3>
                    <p className="text-gray-600 text-sm mb-3 leading-relaxed">{desc}</p>
                    <ul className="grid sm:grid-cols-2 gap-1.5">
                      {points.map(p => (
                        <li key={p} className="flex items-center gap-2 text-xs text-gray-600">
                          <span className="text-forest-500 font-bold">✓</span>
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-gradient-to-b from-ukay-bg to-cream-50/50 dark:from-ukay-bgDark dark:to-gray-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="section-title">Our Values</h2>
            <p className="section-subtitle">What we stand for, every single day</p>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-6">
            {values.map(({ Icon, title, desc, color }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card p-6 flex gap-4 card-hover"
              >
                <div className={`w-12 h-12 rounded-2xl ${color} flex items-center justify-center flex-shrink-0`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-gray-900 dark:text-white mb-2">{title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="section-title">Meet the Team</h2>
            <p className="section-subtitle">The people behind your ukay-ukay experience</p>
          </motion.div>

          <div className="grid sm:grid-cols-3 gap-6">
            {teamMembers.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card p-6 text-center card-hover"
              >
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-terracotta-400 to-terracotta-600 flex items-center justify-center text-4xl mx-auto mb-4 shadow-md">
                  {member.emoji}
                </div>
                <h3 className="font-display font-bold text-lg text-gray-900 dark:text-white">{member.name}</h3>
                <p className="text-terracotta-500 text-sm font-medium mb-3">{member.role}</p>
                <p className="text-gray-500 text-sm leading-relaxed">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="py-20 bg-gradient-to-r from-terracotta-500 to-terracotta-700 text-white">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="font-display text-4xl font-bold mb-4">Ready to Find Your Next Find?</h2>
          <p className="text-white/80 text-lg mb-8">
            Join thousands of Filipinos na nag-i-ukay online. Sulit fashion starts here! 🛍️
          </p>
          <Link
            to="/shop"
            id="about-cta-btn"
            className="inline-flex items-center gap-2 bg-white text-terracotta-600 font-bold px-10 py-4 rounded-2xl hover:bg-cream-50 transition-colors shadow-xl text-lg"
          >
            Shop Now
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </main>
  );
};
