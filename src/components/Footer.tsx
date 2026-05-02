import { MapPin, Phone, Mail, Facebook, Instagram, Twitter } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t border-[var(--glass-border)] bg-black/50 pt-16 pb-8 backdrop-blur-xl relative z-10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          <div>
            <h3 className="text-2xl font-bold mb-6 text-white tracking-tighter">AL-HAFIZ <span className="text-primary">COMPUTERS</span></h3>
            <p className="text-gray-400 mb-6 max-w-sm">
              Your Trusted Computer Store in Karachi. We provide top-tier laptops, custom gaming PCs, and high-quality accessories at unbeatable prices.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:text-primary hover:border-primary transition-colors"><Facebook size={20} /></a>
              <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:text-primary hover:border-primary transition-colors"><Instagram size={20} /></a>
              <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:text-primary hover:border-primary transition-colors"><Twitter size={20} /></a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link to="/" className="text-gray-400 hover:text-primary transition-colors">Home</Link></li>
              <li><Link to="/shop" className="text-gray-400 hover:text-primary transition-colors">Shop All Products</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-primary transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Categories</h4>
            <ul className="space-y-3">
              <li><Link to="/shop?category=Laptops" className="text-gray-400 hover:text-primary transition-colors">Laptops</Link></li>
              <li><Link to="/shop?category=Gaming PCs" className="text-gray-400 hover:text-primary transition-colors">Gaming PCs</Link></li>
              <li><Link to="/shop?category=Keyboards & Mouse" className="text-gray-400 hover:text-primary transition-colors">Accessories</Link></li>
              <li><Link to="/shop?category=Monitors" className="text-gray-400 hover:text-primary transition-colors">Monitors</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-primary shrink-0 mt-1" size={20} />
                <span className="text-gray-400">AQ Supermarket, Karachi, Pakistan</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-primary shrink-0" size={20} />
                <span className="text-gray-400">0307 2217870</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-primary shrink-0" size={20} />
                <span className="text-gray-400">thehafizstore@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Al-Hafiz Computers. All rights reserved.
          </p>
          <div className="flex gap-4 text-sm text-gray-500">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
