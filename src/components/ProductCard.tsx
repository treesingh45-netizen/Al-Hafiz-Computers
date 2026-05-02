import { motion } from 'motion/react';
import { Product } from '../types';
import { formatPKR } from '../lib/utils';
import { ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

interface ProductCardProps {
  product: Product;
  onOrderClick?: (product: Product) => void;
}

export default function ProductCard({ product, onOrderClick }: ProductCardProps) {
  return (
    <motion.div
      whileHover={{ y: -10, rotateX: 5, rotateY: 5 }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4 }}
      className="glass-card rounded-2xl overflow-hidden group perspective-1000 flex flex-col h-full"
    >
      <Link to={`/product/${product.id}`} className="block relative overflow-hidden aspect-square">
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
        <motion.img 
          initial={false}
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.6 }}
          src={product.imageUrl} 
          alt={product.name}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute top-4 left-4 z-20">
          <span className="bg-black/50 backdrop-blur-md text-xs font-semibold px-3 py-1 rounded-full border border-white/10 text-gray-300">
            {product.category}
          </span>
        </div>
      </Link>
      
      <div className="p-6 flex flex-col flex-grow relative z-20 bg-gradient-to-t from-[#0a1428] via-[#0a1428]/90 to-transparent -mt-10 pt-12">
        <Link to={`/product/${product.id}`} className="hover:text-primary transition-colors">
          <h3 className="text-xl font-bold mb-2 line-clamp-1">{product.name}</h3>
        </Link>
        <p className="text-gray-400 text-sm mb-4 line-clamp-2 flex-grow">{product.description}</p>
        
        <div className="flex items-center justify-between mt-auto">
          <div className="font-mono text-xl font-bold text-white">
            {formatPKR(product.price)}
          </div>
          <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={(e) => {
              e.preventDefault();
              if (onOrderClick) {
                onOrderClick(product);
              }
            }}
            className="w-12 h-12 rounded-full bg-primary/10 border border-primary text-primary flex items-center justify-center hover:bg-primary hover:text-black transition-colors shadow-[0_0_15px_rgba(0,255,136,0.15)] hover:shadow-[0_0_20px_rgba(0,255,136,0.4)]"
            title="Order on WhatsApp"
            aria-label="Order on WhatsApp"
          >
            <ShoppingBag size={20} />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
