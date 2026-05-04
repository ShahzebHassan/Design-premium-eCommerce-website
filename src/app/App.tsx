import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ShoppingCart,
  Smartphone,
  Shield,
  Truck,
  CreditCard,
  Star,
  Camera,
  Zap,
  Cpu,
  ChevronLeft,
  ChevronRight,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Youtube
} from 'lucide-react';
import { ImageWithFallback } from './components/figma/ImageWithFallback';

// Mock data for phones
const featuredPhones = [
  {
    id: 1,
    name: 'Galaxy Ultra S24',
    brand: 'Samsung',
    price: 1199,
    image: 'https://images.unsplash.com/photo-1519595498170-927012f9dc1e?w=800',
    specs: { camera: '200MP', battery: '5000mAh', chip: 'Snapdragon 8 Gen 3' }
  },
  {
    id: 2,
    name: 'iPhone 16 Pro Max',
    brand: 'Apple',
    price: 1299,
    image: 'https://images.unsplash.com/photo-1579102249559-5817795b848e?w=800',
    specs: { camera: '48MP', battery: '4422mAh', chip: 'A18 Pro' }
  },
  {
    id: 3,
    name: 'Pixel 9 Pro',
    brand: 'Google',
    price: 999,
    image: 'https://images.unsplash.com/photo-1758348844351-48e1ec64cd96?w=800',
    specs: { camera: '50MP', battery: '5050mAh', chip: 'Tensor G4' }
  },
  {
    id: 4,
    name: 'OnePlus 12 Pro',
    brand: 'OnePlus',
    price: 899,
    image: 'https://images.unsplash.com/photo-1594238543503-3a92f31d0fd4?w=800',
    specs: { camera: '50MP', battery: '5400mAh', chip: 'Snapdragon 8 Gen 3' }
  },
  {
    id: 5,
    name: 'Xiaomi 14 Ultra',
    brand: 'Xiaomi',
    price: 1099,
    image: 'https://images.unsplash.com/photo-1566483367254-a51d09fd9e5e?w=800',
    specs: { camera: '50MP', battery: '5000mAh', chip: 'Snapdragon 8 Gen 3' }
  },
  {
    id: 6,
    name: 'iPhone 16 Pro',
    brand: 'Apple',
    price: 1099,
    image: 'https://images.unsplash.com/photo-1769594362058-d561f024a235?w=800',
    specs: { camera: '48MP', battery: '3582mAh', chip: 'A18 Pro' }
  }
];

const brands = ['All', 'Apple', 'Samsung', 'Google', 'OnePlus', 'Xiaomi'];

const testimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    rating: 5,
    text: 'Absolutely amazing service! Got my new iPhone delivered within 24 hours. The unboxing experience was premium.'
  },
  {
    id: 2,
    name: 'Michael Chen',
    rating: 5,
    text: 'Best mobile phone store I\'ve ever purchased from. Genuine products, competitive prices, and excellent support.'
  },
  {
    id: 3,
    name: 'Emma Rodriguez',
    rating: 5,
    text: 'The warranty and after-sales service is exceptional. Highly recommend for anyone looking for premium smartphones.'
  }
];

export default function App() {
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [email, setEmail] = useState('');

  const filteredPhones = selectedBrand === 'All'
    ? featuredPhones
    : featuredPhones.filter(phone => phone.brand === selectedBrand);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Thank you for subscribing with ${email}!`);
    setEmail('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white overflow-hidden">

      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-white/5 border-b border-white/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <Smartphone className="w-8 h-8 text-blue-400" />
              <span className="text-xl tracking-tight">LUXEPHONE</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#home" className="hover:text-blue-400 transition-colors">Home</a>
              <a href="#phones" className="hover:text-blue-400 transition-colors">Phones</a>
              <a href="#about" className="hover:text-blue-400 transition-colors">About</a>
              <a href="#contact" className="hover:text-blue-400 transition-colors">Contact</a>
            </div>
            <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
              <ShoppingCart className="w-6 h-6" />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500 rounded-full blur-[128px] animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500 rounded-full blur-[128px] animate-pulse" style={{ animationDelay: '1s' }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-6xl md:text-7xl lg:text-8xl mb-6 bg-gradient-to-r from-white via-blue-100 to-purple-200 bg-clip-text text-transparent">
              The Future in Your Hands
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-lg">
              Discover the world's most advanced smartphones. Premium quality, cutting-edge technology, delivered to your door.
            </p>
            <div className="flex flex-wrap gap-4">
              <motion.a
                href="#phones"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl hover:shadow-lg hover:shadow-blue-500/50 transition-all"
              >
                Shop Now
              </motion.a>
              <motion.a
                href="#phones"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 hover:bg-white/20 transition-all"
              >
                Explore Models
              </motion.a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-3xl blur-2xl opacity-50" />
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1759588071895-da4ca38950dc?w=800"
                alt="Latest Smartphone"
                className="relative rounded-3xl w-full h-[600px] object-cover"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Phones Section */}
      <section id="phones" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl mb-4 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Featured Smartphones
            </h2>
            <p className="text-gray-400 text-lg">Handpicked premium devices for you</p>
          </motion.div>

          {/* Brand Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {brands.map((brand) => (
              <motion.button
                key={brand}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedBrand(brand)}
                className={`px-6 py-3 rounded-xl transition-all ${
                  selectedBrand === brand
                    ? 'bg-gradient-to-r from-blue-500 to-purple-600 shadow-lg shadow-blue-500/30'
                    : 'bg-white/10 backdrop-blur-sm border border-white/10 hover:bg-white/20'
                }`}
              >
                {brand}
              </motion.button>
            ))}
          </div>

          {/* Phone Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPhones.map((phone, index) => (
              <motion.div
                key={phone.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="group relative"
              >
                <div className="relative bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 overflow-hidden hover:border-blue-500/50 transition-all hover:shadow-2xl hover:shadow-blue-500/20">
                  <div className="aspect-square overflow-hidden bg-gradient-to-br from-slate-800 to-slate-900">
                    <ImageWithFallback
                      src={phone.image}
                      alt={phone.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-blue-400">{phone.brand}</span>
                      <span className="text-2xl">${phone.price}</span>
                    </div>
                    <h3 className="text-xl mb-4">{phone.name}</h3>
                    <div className="flex items-center gap-4 mb-4 text-sm text-gray-400">
                      <div className="flex items-center gap-1">
                        <Camera className="w-4 h-4" />
                        {phone.specs.camera}
                      </div>
                      <div className="flex items-center gap-1">
                        <Zap className="w-4 h-4" />
                        {phone.specs.battery}
                      </div>
                      <div className="flex items-center gap-1">
                        <Cpu className="w-4 h-4" />
                      </div>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl hover:shadow-lg hover:shadow-blue-500/50 transition-all"
                    >
                      Buy Now
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section id="about" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl mb-4">Why Choose LUXEPHONE</h2>
            <p className="text-gray-400 text-lg">Premium service, unmatched quality</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Truck, title: 'Fast Delivery', desc: '24-hour express shipping worldwide' },
              { icon: Shield, title: 'Warranty', desc: '2-year comprehensive warranty' },
              { icon: CreditCard, title: 'Secure Payment', desc: 'Encrypted & protected transactions' },
              { icon: Smartphone, title: 'Genuine Products', desc: '100% authentic smartphones' }
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="relative group"
              >
                <div className="p-8 bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 hover:border-blue-500/50 transition-all hover:shadow-xl hover:shadow-blue-500/10 text-center">
                  <div className="inline-flex p-4 bg-gradient-to-br from-blue-500/20 to-purple-600/20 rounded-2xl mb-4 group-hover:scale-110 transition-transform">
                    <feature.icon className="w-8 h-8 text-blue-400" />
                  </div>
                  <h3 className="text-xl mb-2">{feature.title}</h3>
                  <p className="text-gray-400">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Highlight Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-[200px]" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/30 to-purple-500/30 rounded-3xl blur-3xl" />
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1755625655192-bd311c5c5a20?w=800"
                alt="Flagship Phone"
                className="relative rounded-3xl w-full h-[600px] object-cover"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-blue-400 mb-2 block">FLAGSHIP DEVICE</span>
              <h2 className="text-5xl mb-6">Huawei Pura 70 Pro</h2>
              <p className="text-gray-300 text-lg mb-8">
                Experience unparalleled performance with the latest flagship technology.
                Ultra-high resolution camera, lightning-fast processor, and all-day battery life.
              </p>

              <div className="space-y-4 mb-8">
                {[
                  { label: 'Ultra HD Camera', value: '200MP Triple Lens System' },
                  { label: 'Display', value: '6.8" AMOLED 120Hz' },
                  { label: 'Battery', value: '5000mAh + 100W Fast Charge' },
                  { label: 'Processor', value: 'Kirin 9000S 5G' }
                ].map((spec) => (
                  <div key={spec.label} className="flex items-center justify-between p-4 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10">
                    <span className="text-gray-400">{spec.label}</span>
                    <span className="text-white">{spec.value}</span>
                  </div>
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl hover:shadow-lg hover:shadow-blue-500/50 transition-all"
              >
                Pre-Order Now - $1,299
              </motion.button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl mb-4">What Our Customers Say</h2>
            <p className="text-gray-400 text-lg">Trusted by thousands worldwide</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="p-8 bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 hover:border-blue-500/50 transition-all"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-300 mb-6 italic">"{testimonial.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600" />
                  <div>
                    <div className="text-white">{testimonial.name}</div>
                    <div className="text-sm text-gray-400">Verified Buyer</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20" />
        <div className="absolute inset-0 backdrop-blur-3xl" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Mail className="w-16 h-16 mx-auto mb-6 text-blue-400" />
            <h2 className="text-5xl mb-4">Stay Updated</h2>
            <p className="text-gray-300 text-lg mb-8">
              Get exclusive offers, early access to new releases, and tech insights delivered to your inbox.
            </p>

            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="flex-1 px-6 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl focus:outline-none focus:border-blue-500 transition-colors"
              />
              <motion.button
                type="submit"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl hover:shadow-lg hover:shadow-blue-500/50 transition-all whitespace-nowrap"
              >
                Subscribe
              </motion.button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="relative border-t border-white/10 bg-black/20 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Smartphone className="w-8 h-8 text-blue-400" />
                <span className="text-xl">LUXEPHONE</span>
              </div>
              <p className="text-gray-400 mb-4">
                Your premier destination for the world's finest smartphones.
              </p>
              <div className="flex gap-3">
                {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
                  <motion.a
                    key={i}
                    href="#"
                    whileHover={{ scale: 1.1, y: -2 }}
                    className="p-2 bg-white/10 rounded-lg hover:bg-blue-500/20 transition-colors"
                  >
                    <Icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="mb-4">Shop</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-blue-400 transition-colors">All Phones</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">New Arrivals</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Best Sellers</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Accessories</a></li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-blue-400 transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Warranty</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Returns</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">FAQ</a></li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4">Contact</h4>
              <ul className="space-y-3 text-gray-400">
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  <span>+1 (555) 123-4567</span>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  <span>hello@luxephone.com</span>
                </li>
                <li className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 mt-1" />
                  <span>123 Tech Boulevard<br />San Francisco, CA 94102</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-gray-400 text-sm">
            <p>&copy; 2026 LUXEPHONE. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-blue-400 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-blue-400 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-blue-400 transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
