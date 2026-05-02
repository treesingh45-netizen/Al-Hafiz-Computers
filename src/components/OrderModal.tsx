import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShoppingBag } from 'lucide-react';
import { Product } from '../types';
import { formatPKR } from '../lib/utils';

interface OrderModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function OrderModal({ product, isOpen, onClose }: OrderModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    quantity: 1,
    paymentMethod: 'Cash on Delivery',
  });

  // Reset form when product changes or modal opens
  useEffect(() => {
    if (isOpen) {
      setFormData({
        name: '',
        phone: '',
        address: '',
        quantity: 1,
        paymentMethod: 'Cash on Delivery',
      });
    }
  }, [isOpen]);

  if (!product) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const phone = '923072217870'; // Al-Hafiz Computers WhatsApp Number
    
    const text = `Hello Al-Hafiz Computers,

I want to order:

Product: ${product.name}
Quantity: ${formData.quantity}
Total Price: ${formatPKR(product.price * formData.quantity)}

*Customer Details:*
Name: ${formData.name}
Phone: ${formData.phone}
Address: ${formData.address}

*Payment Method:*
${formData.paymentMethod}

${formData.paymentMethod === 'NayaPay / Bank Transfer' ? 'I will share the NayaPay payment screenshot shortly.' : ''}
${formData.paymentMethod === 'Credit / Debit Card' ? 'Please share the secure NayaPay invoice link so I can pay via Credit/Debit Card.' : ''}
Please confirm availability.`;

    const url = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
    onClose();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'quantity' ? parseInt(value) || 1 : value
    }));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100]"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg z-[101] p-4"
          >
            <div className="glass-card rounded-3xl overflow-hidden border border-white/10 flex flex-col max-h-[90vh]">
              <div className="flex items-center justify-between p-6 border-b border-white/10 bg-black/40">
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <ShoppingBag className="text-primary" size={24} /> Complete Your Order
                </h3>
                <button
                  onClick={onClose}
                  className="p-2 rounded-full hover:bg-white/10 transition-colors text-gray-400 hover:text-white"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="p-6 overflow-y-auto no-scrollbar">
                <div className="flex gap-4 mb-6 p-4 rounded-2xl bg-white/5 border border-white/5">
                  <img src={product.images[0] || product.imageUrl} alt={product.name} className="w-20 h-20 rounded-xl object-cover" />
                  <div>
                    <h4 className="font-semibold text-white line-clamp-2">{product.name}</h4>
                    <p className="text-primary font-mono font-bold mt-1">{formatPKR(product.price)}</p>
                  </div>
                </div>

                <form onSubmit={handleSubmit} id="order-form" className="space-y-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-400 mb-1">Full Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Ali Khan"
                      className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="col-span-2">
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-400 mb-1">Phone Number</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="e.g. 0300 0000000"
                        className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                      />
                    </div>
                    <div className="col-span-1">
                      <label htmlFor="quantity" className="block text-sm font-medium text-gray-400 mb-1">Quantity</label>
                      <input
                        type="number"
                        id="quantity"
                        name="quantity"
                        min="1"
                        max="10"
                        required
                        value={formData.quantity}
                        onChange={handleChange}
                        className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-center"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="address" className="block text-sm font-medium text-gray-400 mb-1">Delivery Address</label>
                    <textarea
                      id="address"
                      name="address"
                      required
                      rows={3}
                      value={formData.address}
                      onChange={handleChange}
                      placeholder="Enter your complete delivery address"
                      className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none"
                    ></textarea>
                  </div>
                  
                  <div>
                    <label htmlFor="paymentMethod" className="block text-sm font-medium text-gray-400 mb-1">Payment Method</label>
                    <select
                      id="paymentMethod"
                      name="paymentMethod"
                      required
                      value={formData.paymentMethod}
                      onChange={(e) => setFormData(prev => ({ ...prev, paymentMethod: e.target.value }))}
                      className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all appearance-none"
                    >
                      <option value="Cash on Delivery">Cash on Delivery (COD)</option>
                      <option value="NayaPay / Bank Transfer">NayaPay / Bank Transfer</option>
                      <option value="Credit / Debit Card">Credit / Debit Card</option>
                    </select>

                    {formData.paymentMethod === 'NayaPay / Bank Transfer' && (
                      <div className="mt-3 p-3 rounded-xl bg-primary/10 border border-primary/20 text-sm text-primary">
                        Details for NayaPay / Bank Transfer will be provided on WhatsApp.<br/>
                        <span className="text-gray-300">You will need to share the screenshot on WhatsApp to confirm the order.</span>
                      </div>
                    )}

                    {formData.paymentMethod === 'Credit / Debit Card' && (
                      <div className="mt-3 p-3 rounded-xl bg-blue-500/10 border border-blue-500/20 text-sm text-blue-400">
                        A secure NayaPay invoice link will be provided on WhatsApp to pay via Credit or Debit Card safely.
                      </div>
                    )}
                  </div>
                </form>
              </div>

              <div className="p-6 border-t border-white/10 bg-black/40 flex items-center justify-between mt-auto">
                <div>
                  <p className="text-gray-400 text-sm">Total Amount</p>
                  <p className="text-xl font-bold font-mono text-white">
                    {formatPKR(product.price * formData.quantity)}
                  </p>
                </div>
                <button
                  type="submit"
                  form="order-form"
                  className="btn-primary py-3 px-6"
                >
                  Send Order
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
