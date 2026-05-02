import { useState, useMemo, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { Filter, Search, X } from 'lucide-react';
import { getAllProducts } from '../data/products';
import { CATEGORIES } from '../data/categories';
import ProductCard from '../components/ProductCard';
import OrderModal from '../components/OrderModal';
import { Category, Product } from '../types';

export default function Shop() {
  const allProducts = useMemo(() => getAllProducts(), []);
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const initialCategory = queryParams.get('category') as Category | null;

  const [activeCategory, setActiveCategory] = useState<Category | 'All'>(initialCategory || 'All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
  
  // Order Modal State
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Sync category with URL
  useEffect(() => {
    if (initialCategory) {
      setActiveCategory(initialCategory);
    }
  }, [initialCategory]);

  const filteredProducts = useMemo(() => {
    return allProducts.filter((product) => {
      const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            product.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [allProducts, activeCategory, searchQuery]);

  return (
    <div className="pt-28 pb-24 min-h-screen relative z-10">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Page Header */}
        <div className="mb-12">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold tracking-tight mb-4"
          >
            Shop <span className="text-primary">Products</span>
          </motion.h1>
          <p className="text-gray-400">Showing {filteredProducts.length} high-performance tech products.</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar / Filters (Desktop) */}
          <div className="hidden lg:block w-64 shrink-0">
            <div className="sticky top-32 glass-card p-6 rounded-2xl">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Filter size={20} className="text-primary" /> Filters
              </h3>
              
              <div className="mb-6 relative">
                <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                <input 
                  type="text" 
                  placeholder="Search products..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-black/50 border border-white/10 rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-primary transition-colors text-white"
                />
              </div>

              <div>
                <h4 className="font-semibold mb-4 text-gray-300 uppercase text-xs tracking-wider">Categories</h4>
                <div className="space-y-2">
                  <button
                    onClick={() => setActiveCategory('All')}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${activeCategory === 'All' ? 'bg-primary text-black font-semibold' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}
                  >
                    All Products
                  </button>
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setActiveCategory(cat.id)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${activeCategory === cat.id ? 'bg-primary text-black font-semibold' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Filter Toggle */}
          <div className="lg:hidden flex gap-4 mb-6">
             <div className="relative flex-grow">
                <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                <input 
                  type="text" 
                  placeholder="Search..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-black/50 border border-white/10 rounded-lg py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-primary transition-colors text-white"
                />
              </div>
            <button 
              onClick={() => setIsMobileFiltersOpen(true)}
              className="glass p-3 rounded-lg flex items-center justify-center border-white/10 hover:border-primary/50"
            >
              <Filter size={20} />
            </button>
          </div>

          {/* Product Grid */}
          <div className="flex-grow">
            {filteredProducts.length === 0 ? (
              <div className="glass-card p-12 text-center rounded-2xl">
                <div className="inline-flex w-16 h-16 bg-white/5 text-gray-400 rounded-full items-center justify-center mb-4">
                  <Search size={32} />
                </div>
                <h3 className="text-xl font-bold mb-2">No products found</h3>
                <p className="text-gray-400 mb-6">We couldn't find any products matching your current filters.</p>
                <button 
                  onClick={() => { setSearchQuery(''); setActiveCategory('All'); }}
                  className="btn-primary"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard 
                    key={product.id} 
                    product={product} 
                    onOrderClick={(product) => setSelectedProduct(product)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filters Modal */}
      {isMobileFiltersOpen && (
        <div className="fixed inset-0 z-50 flex bg-black/80 backdrop-blur-sm lg:hidden">
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            className="w-full max-w-sm ml-auto h-full bg-[#0a1428] border-l border-white/10 p-6 flex flex-col"
          >
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-bold">Filters</h3>
              <button 
                onClick={() => setIsMobileFiltersOpen(false)}
                className="p-2 hover:bg-white/10 rounded-full transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            <div className="flex-grow overflow-y-auto pr-2 no-scrollbar">
               <h4 className="font-semibold mb-4 text-gray-300 uppercase text-xs tracking-wider">Categories</h4>
                <div className="space-y-2">
                  <button
                    onClick={() => { setActiveCategory('All'); setIsMobileFiltersOpen(false); }}
                    className={`w-full text-left px-4 py-3 rounded-xl text-sm transition-colors ${activeCategory === 'All' ? 'bg-primary text-black font-semibold' : 'glass hover:bg-white/5 text-white'}`}
                  >
                    All Products
                  </button>
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => { setActiveCategory(cat.id); setIsMobileFiltersOpen(false); }}
                      className={`w-full text-left px-4 py-3 rounded-xl text-sm transition-colors ${activeCategory === cat.id ? 'bg-primary text-black font-semibold' : 'glass hover:bg-white/5 text-gray-300'}`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Global Order Modal for Shop Page */}
      <OrderModal 
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}
