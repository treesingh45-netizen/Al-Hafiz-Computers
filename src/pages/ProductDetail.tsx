import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ShoppingBag, ArrowLeft, CheckCircle2, ShieldCheck } from 'lucide-react';
import { getAllProducts } from '../data/products';
import { formatPKR } from '../lib/utils';
import { useState, useMemo } from 'react';
import OrderModal from '../components/OrderModal';

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const product = useMemo(() => getAllProducts().find((p) => p.id === id), [id]);
  const [activeImage, setActiveImage] = useState(0);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen pt-32 pb-24 flex flex-col items-center justify-center relative z-10 text-center">
        <h1 className="text-4xl font-bold mb-4">Product Not Found</h1>
        <p className="text-gray-400 mb-8">The product you are looking for does not exist.</p>
        <Link to="/shop" className="btn-primary">Back to Shop</Link>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-24 min-h-screen relative z-10">
      <div className="container mx-auto px-4 md:px-6">
        <Link to="/shop" className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8 group">
          <motion.div whileHover={{ x: -5 }} className="flex items-center gap-2">
            <ArrowLeft size={20} /> Back to Shop
          </motion.div>
        </Link>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Images Gallery */}
          <div className="space-y-4">
            <motion.div 
               initial={{ opacity: 0, scale: 0.95 }}
               animate={{ opacity: 1, scale: 1 }}
               className="glass-card rounded-3xl overflow-hidden aspect-square border-white/10"
            >
              <img 
                src={product.images[activeImage] || product.imageUrl} 
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </motion.div>
            
            {product.images.length > 1 && (
              <div className="flex gap-4 overflow-x-auto pb-2 no-scrollbar">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImage(idx)}
                    className={`w-24 h-24 shrink-0 rounded-2xl overflow-hidden border-2 transition-all ${
                      activeImage === idx ? 'border-primary shadow-[0_0_15px_var(--primary-glow)]' : 'border-transparent opacity-50 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt={`Gallery ${idx}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <motion.div 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
            >
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-white/5 border border-white/10 text-gray-300 text-sm font-medium mb-4">
                {product.category}
              </div>
              <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">{product.name}</h1>
              <div className="text-3xl font-mono font-bold text-primary mb-6">
                {formatPKR(product.price)}
              </div>
              
              <p className="text-lg text-gray-400 mb-8 leading-relaxed">
                {product.description}
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                <button 
                  onClick={() => setIsOrderModalOpen(true)}
                  className="btn-primary py-4 px-8 text-lg"
                >
                  <ShoppingBag size={24} /> Order on WhatsApp
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                <div className="flex items-center gap-3 text-sm text-gray-300 bg-white/5 p-4 rounded-xl border border-white/5">
                   <ShieldCheck className="text-primary" size={24} /> Authentic Product
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-300 bg-white/5 p-4 rounded-xl border border-white/5">
                   <CheckCircle2 className="text-primary" size={24} /> In Stock confirmation
                </div>
              </div>

              {/* Specifications */}
              <div className="pt-8 border-t border-white/10">
                <h3 className="text-xl font-bold mb-6">Specifications</h3>
                <ul className="space-y-4">
                  {product.specs.map((spec, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0 shadow-[0_0_8px_var(--primary-glow)]" />
                      <span className="text-gray-300">{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
      
      <OrderModal 
        product={product} 
        isOpen={isOrderModalOpen} 
        onClose={() => setIsOrderModalOpen(false)} 
      />
    </div>
  );
}
