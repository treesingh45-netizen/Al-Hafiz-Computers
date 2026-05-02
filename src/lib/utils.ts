import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { Product } from '../types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Format price to PKR
export function formatPKR(price: number) {
  return new Intl.NumberFormat('en-PK', {
    style: 'currency',
    currency: 'PKR',
    maximumFractionDigits: 0,
  }).format(price);
}

// Generate WhatsApp order link
export function getWhatsAppOrderLink(product?: Product) {
  const phone = '923072217870';
  
  if (!product) {
    const text = 'Hello Al-Hafiz Computers,\n\nI want to make an inquiry about your products.';
    return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
  }

  const text = `Hello Al-Hafiz Computers,

I want to order:

Product: ${product.name}
Price: ${formatPKR(product.price)}

Name: [Your Name]
Phone: [Your Phone]
Address: [Your Address]

Please confirm availability.`;

  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}
