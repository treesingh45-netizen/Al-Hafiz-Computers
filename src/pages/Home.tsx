import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'motion/react';
import ProductCard from '../components/ProductCard';
import OrderModal from '../components/OrderModal';
import { Product } from '../types';
import { PRODUCTS } from '../data/products';
import { CATEGORIES } from '../data/categories';
import { ArrowRight, ShieldCheck, Zap, Truck, Star } from 'lucide-react';
import { getWhatsAppOrderLink } from '../lib/utils';

export default function Home() {
  const featuredProducts = PRODUCTS.filter(p => p.isFeatured).slice(0, 4);
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "end start"] });
  const mdY = useTransform(scrollYProgress, [0, 1], [100, -100]);
  
  // Order Modal State
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  return (
    <div className="flex flex-col min-h-screen pt-20" ref={containerRef}>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        
        <div className="container mx-auto px-4 md:px-6 relative z-10 pointer-events-none mt-10 lg:mt-0">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="max-w-3xl">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass border-primary/20 bg-primary/5 text-primary text-sm font-medium mb-6">
                  <Zap size={16} /> <span>Next-Gen Computer Shopping Experience</span>
                </div>
              </motion.div>
              
              <motion.h1 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight"
              >
                Your <span className="text-glow text-primary">Trusted</span> Computer<br/>Store in Karachi
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl leading-relaxed"
              >
                Power your tech lifestyle with premium laptops, custom gaming rigs, and high-performance accessories at unbeatable prices.
              </motion.p>
              
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="flex flex-wrap items-center gap-4 pointer-events-auto"
              >
                <Link to="/shop" className="btn-primary">
                  Shop Now <ArrowRight size={20} />
                </Link>
                <a href={getWhatsAppOrderLink()} target="_blank" rel="noopener noreferrer" className="btn-glass">
                  Order on WhatsApp
                </a>
              </motion.div>
            </div>
            
            <div className="hidden lg:block relative pointer-events-auto perspective-1000">
              <motion.div
                initial={{ opacity: 0, scale: 0.8, rotateY: -15 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0, y: [-15, 15, -15] }}
                transition={{ 
                  opacity: { duration: 1 },
                  scale: { duration: 1 },
                  rotateY: { duration: 1 },
                  y: { repeat: Infinity, duration: 6, ease: "easeInOut" }
                }}
                className="relative z-10"
              >
                <img 
                  src="https://images.unsplash.com/photo-1587202372634-32705e3bf49c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                  alt="Premium Custom PC" 
                  className="rounded-3xl border border-white/10 shadow-[0_0_60px_rgba(0,255,136,0.15)] object-cover aspect-[4/3] w-full"
                />
                
                {/* Floating badge */}
                <motion.div 
                  animate={{ y: [0, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 1 }}
                  className="absolute -bottom-6 -left-6 glass-card px-6 py-4 rounded-2xl flex items-center gap-4 border border-primary/20 backdrop-blur-xl"
                >
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary shadow-[0_0_15px_var(--primary-glow)]">
                    <Zap size={24} />
                  </div>
                  <div>
                    <p className="text-white font-bold">Custom Builds</p>
                    <p className="text-primary text-sm font-semibold">Ready in 24h</p>
                  </div>
                </motion.div>
                
                {/* Secondary badge */}
                <motion.div 
                  animate={{ y: [0, 10, 0] }}
                  transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 2 }}
                  className="absolute -top-6 -right-6 glass-card p-4 rounded-2xl border border-white/10 backdrop-blur-xl shadow-xl flex items-center justify-center gap-3"
                >
                  <ShieldCheck className="text-primary" size={24} />
                  <span className="font-bold text-gray-200">100% Genuine</span>
                </motion.div>
                
              </motion.div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary/20 blur-[120px] rounded-full z-0" />
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#050a15] to-transparent z-10 pointer-events-none" />
      </section>

      {/* Categories Grid */}
      <section className="py-24 relative z-10">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-end justify-between mb-12"
          >
            <div>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Explore <span className="text-primary">Categories</span></h2>
              <p className="text-gray-400 max-w-xl">Find exactly what you are looking for from our wide range of products.</p>
            </div>
            <Link to="/shop" className="hidden md:flex items-center gap-2 text-primary hover:text-white transition-colors font-semibold">
              View All <ArrowRight size={20} />
            </Link>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
            {CATEGORIES.slice(0, 5).map((category, idx) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <Link to={`/shop?category=${encodeURIComponent(category.id)}`} className="glass-card p-6 rounded-2xl flex flex-col items-center justify-center gap-4 hover:border-primary/50 group h-full">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 group-hover:bg-primary group-hover:text-black transition-all duration-300">
                    <category.icon size={32} />
                  </div>
                  <span className="font-semibold text-center">{category.label}</span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 relative z-10 bg-black/30 border-y border-white/5">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Featured <span className="text-primary">Products</span></h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Discover our hand-picked selection of top-tier technology.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onOrderClick={(p) => setSelectedProduct(p)}
              />
            ))}
          </div>
          
          <div className="mt-12 text-center">
             <Link to="/shop" className="btn-glass inline-flex">
              View Complete Catalog
            </Link>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-24 relative z-10 overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div 
               style={{ y: mdY }}
               className="relative rounded-3xl overflow-hidden aspect-square border border-white/10"
            >
              <img 
                src="https://images.unsplash.com/photo-1593640408182-31c70c8268f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
                alt="Store Interior" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent mix-blend-overlay" />
              
              <div className="absolute bottom-6 left-6 right-6 glass p-6 rounded-2xl flex items-center gap-4">
                 <div className="flex -space-x-4">
                   {[1,2,3,4].map(i => (
                     <img key={i} src={`https://i.pravatar.cc/100?img=${i+10}`} alt="Customer" className="w-12 h-12 rounded-full border-2 border-black" />
                   ))}
                 </div>
                 <div>
                   <div className="flex text-[#FFD700]">
                     {[...Array(5)].map((_,i) => <Star key={i} size={16} fill="currentColor" />)}
                   </div>
                   <p className="text-sm font-semibold mt-1">Trusted by 10,000+ Customers</p>
                 </div>
              </div>
            </motion.div>

            <div>
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl md:text-5xl font-bold tracking-tight mb-6"
              >
                Why Choose <span className="text-primary">Al-Hafiz</span>?
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-gray-400 mb-10 text-lg"
              >
                Located in the heart of Karachi at AQ Supermarket, we've built a reputation for providing authentic tech products, expert advice, and unmatched customer service.
              </motion.p>
              
              <div className="space-y-6">
                {[
                  { icon: ShieldCheck, title: "Authentic Products", desc: "100% genuine products with official warranty." },
                  { icon: Zap, title: "Best Prices", desc: "Competitive market rates on all laptops and PCs." },
                  { icon: Truck, title: "Fast Delivery", desc: "Quick and secure delivery across Pakistan." }
                ].map((feature, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + (idx * 0.1) }}
                    className="flex gap-4 p-4 rounded-xl glass hover:bg-white/5 transition-colors"
                  >
                    <div className="w-12 h-12 shrink-0 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                      <feature.icon size={24} />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold mb-1">{feature.title}</h4>
                      <p className="text-gray-400 text-sm">{feature.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Global Order Modal */}
      <OrderModal 
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}
