import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { getWhatsAppOrderLink } from '../lib/utils';

export default function Contact() {
  return (
    <div className="pt-28 pb-24 min-h-screen relative z-10">
      <div className="container mx-auto px-4 md:px-6">
        
        <div className="max-w-4xl mx-auto text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold tracking-tight mb-6"
          >
            Get in <span className="text-primary">Touch</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-400"
          >
            Visit our store at AQ Supermarket, or reach out to us via WhatsApp or Email for quick responses.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 max-w-6xl mx-auto">
          {/* Contact Details */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col gap-6"
          >
            <div className="glass-card p-8 rounded-3xl border-white/10 flex items-start gap-6 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110" />
              <div className="w-14 h-14 shrink-0 rounded-2xl bg-white/5 flex items-center justify-center text-primary relative z-10">
                <MapPin size={28} />
              </div>
              <div className="relative z-10">
                <h3 className="text-xl font-bold mb-2">Visit Our Store</h3>
                <p className="text-gray-400 mb-4">AQ Supermarket,<br />Karachi, Pakistan</p>
                <p className="text-sm text-primary font-medium flex items-center gap-2"><Clock size={16} /> Open Mon-Sat, 11am - 9pm</p>
              </div>
            </div>

            <div className="glass-card p-8 rounded-3xl border-white/10 flex items-start gap-6 relative overflow-hidden flex-grow">
               <div className="w-14 h-14 shrink-0 rounded-2xl bg-white/5 flex items-center justify-center text-primary relative z-10">
                <Phone size={28} />
              </div>
              <div className="relative z-10 flex flex-col items-start">
                <h3 className="text-xl font-bold mb-2">Call or WhatsApp</h3>
                <p className="text-gray-400 mb-4">We're available for calls and instant replies.</p>
                <div className="text-2xl font-mono font-bold text-white mb-6">0307 2217870</div>
                <a href="tel:+923072217870" className="btn-glass mb-3 w-full sm:w-auto">Call Now</a>
                <a href={getWhatsAppOrderLink()} target="_blank" rel="noopener noreferrer" className="btn-primary w-full sm:w-auto">Chat on WhatsApp</a>
              </div>
            </div>

            <div className="glass-card p-8 rounded-3xl border-white/10 flex items-start gap-6 relative overflow-hidden">
               <div className="w-14 h-14 shrink-0 rounded-2xl bg-white/5 flex items-center justify-center text-primary relative z-10">
                <Mail size={28} />
              </div>
              <div className="relative z-10">
                <h3 className="text-xl font-bold mb-2">Email Us</h3>
                <p className="text-gray-400 mb-4">Send us your queries.</p>
                <a href="mailto:thehafizstore@gmail.com" className="text-lg font-medium text-white hover:text-primary transition-colors hover:underline">
                  thehafizstore@gmail.com
                </a>
              </div>
            </div>
          </motion.div>

          {/* Map Area */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-card rounded-3xl overflow-hidden border-white/10 relative min-h-[400px]"
          >
            <div className="absolute inset-0 z-0 bg-[#0a1428]">
              {/* Fallback pattern for map */}
              <div className="w-full h-full opacity-10" style={{ backgroundImage: 'radial-gradient(#00ff88 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
            </div>
            
            {/* Google Maps iFrame */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14478.784405391512!2d67.01826131495907!3d24.874229615598!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33e421160166d%3A0xe54e1de18f9bd2c5!2sSaddar%20Town%2C%20Karachi%2C%20Karachi%20City%2C%20Sindh%2C%20Pakistan!5e0!3m2!1sen!2s!4v1683930392000!5m2!1sen!2s" 
              width="100%" 
              height="100%" 
              style={{ border: 0, position: 'absolute', inset: 0, filter: 'invert(90%) hue-rotate(180deg) contrast(150%) brightness(50%)' }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="z-10 absolute inset-0"
              title="Store Location"
            ></iframe>
            
            <div className="absolute bottom-6 left-6 right-6 z-20 glass p-6 rounded-2xl pointer-events-none border-primary/20 bg-black/60">
              <h4 className="font-bold text-white mb-1">Al-Hafiz Computers</h4>
              <p className="text-gray-400 text-sm">AQ Supermarket, Karachi</p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
