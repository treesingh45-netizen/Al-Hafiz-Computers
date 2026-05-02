import { Product } from '../types';

export const PRODUCTS: Product[] = [
  {
    id: 'lap-001',
    name: 'Dell XPS 15 9530',
    price: 450000,
    category: 'Laptops',
    description: 'A premium 15-inch laptop featuring an OLED display and powerful Intel Core i7 processor, perfect for creators.',
    specs: ['Intel Core i7-13700H', '16GB DDR5 RAM', '1TB NVMe SSD', 'NVIDIA RTX 4060', '15.6" 3.5K OLED Touch'],
    imageUrl: 'https://images.pexels.com/photos/1266982/pexels-photo-1266982.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/1266982/pexels-photo-1266982.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=800&q=80'
    ],
    isFeatured: true,
  },
  {
    id: 'lap-002',
    name: 'Lenovo Legion Pro 5i',
    price: 380000,
    category: 'Gaming PCs',
    description: 'High-performance gaming laptop with excellent thermal management and a high refresh rate screen.',
    specs: ['Intel Core i7-13700HX', '16GB DDR5', '1TB Gen4 SSD', 'RTX 4070 8GB', '16" WQXGA 240Hz'],
    imageUrl: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=800&q=80'],
    isFeatured: true,
  },
  {
    id: 'pc-001',
    name: 'Custom Beast RTX 4080 Build',
    price: 750000,
    category: 'Gaming PCs',
    description: 'A custom built PC featuring the latest NVIDIA RTX 4080, crafted for absolute maximum framerates in 4K.',
    specs: ['AMD Ryzen 7 7800X3D', '32GB DDR5 6000MHz', '2TB NVMe Gen4', 'NVIDIA RTX 4080 16GB', '850W Gold PSU', 'Liquid Cooled'],
    imageUrl: 'https://images.unsplash.com/photo-1587202372634-32705e3bf49c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1587202372634-32705e3bf49c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'],
    isFeatured: true,
  },
  {
    id: 'mon-001',
    name: 'Asus ROG Swift OLED PG27AQDM',
    price: 250000,
    category: 'Monitors',
    description: 'Stunning 1440p OLED monitor with 240Hz refresh rate. Provides infinite contrast and lowest response time.',
    specs: ['27" OLED Panel', '2560x1440', '240Hz Refresh Rate', '0.03ms Response Time', 'G-SYNC Compatible'],
    imageUrl: 'https://images.unsplash.com/photo-1616053359146-2b4a3a69623e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1616053359146-2b4a3a69623e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'],
    isFeatured: false,
  },
  {
    id: 'acc-001',
    name: 'Logitech G Pro X Superlight',
    price: 45000,
    category: 'Keyboards & Mouse',
    description: 'The ultimate wireless esports mouse. Ultra-lightweight and precise.',
    specs: ['< 63g weight', 'HERO 25K Sensor', 'LIGHTSPEED Wireless', 'Zero Additive PTFE Feet'],
    imageUrl: 'https://images.pexels.com/photos/18966470/pexels-photo-18966470.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: ['https://images.pexels.com/photos/18966470/pexels-photo-18966470.jpeg?auto=compress&cs=tinysrgb&w=800'],
    isFeatured: true,
  },
  {
    id: 'net-001',
    name: 'TP-Link Archer AX73 Wi-Fi 6 Router',
    price: 35000,
    category: 'Networking',
    description: 'Gigabit WiFi 6 Router perfect for 4K streaming and low-latency gaming.',
    specs: ['WiFi 6 Dual Band', '5400 Mbps', '6 Antennas', 'USB 3.0 Port'],
    imageUrl: 'https://images.unsplash.com/photo-1628205244583-1b777a82edac?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1628205244583-1b777a82edac?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'],
    isFeatured: false,
  },
  {
    id: 'stg-001',
    name: 'Samsung 990 PRO 2TB',
    price: 55000,
    category: 'Storage Devices',
    description: 'The ultimate SSD for PC and PS5, delivering massive speed.',
    specs: ['PCIe 4.0 NVMe', 'Read speeds up to 7450 MB/s', 'Write speeds up to 6900 MB/s', '2TB Capacity'],
    imageUrl: 'https://images.unsplash.com/photo-1597848212624-a19e5efd58fc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1597848212624-a19e5efd58fc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'],
    isFeatured: false,
  },
  {
    id: 'prn-001',
    name: 'HP LaserJet Pro MFP M428fdw',
    price: 120000,
    category: 'Printers',
    description: 'Wireless Black-and-White Laser Multifunction Printer.',
    specs: ['Print, Copy, Scan, Fax', 'Up to 40 ppm', 'Auto 2-sided printing', 'Wireless & Mobile Printing'],
    imageUrl: 'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'],
    isFeatured: false,
  }
];

// Helper to generate more products for UI display (since user wanted 300 products)
const FALLBACK_IMAGES = [
  'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1587202372634-32705e3bf49c?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1616053359146-2b4a3a69623e?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1593642702821-eb15baa7ac45?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1587831990711-23ca6441447b?auto=format&fit=crop&w=800&q=80'
];

export const getAllProducts = (): Product[] => {
  const all: Product[] = [...PRODUCTS];
  // Generate a bunch of dummy products to simulate 300 products
  for (let i = 0; i < 290; i++) {
    const baseProduct = PRODUCTS[i % PRODUCTS.length];
    const imageIndex = i % FALLBACK_IMAGES.length;
    all.push({
      ...baseProduct,
      id: `${baseProduct.id}-gen-${i}`,
      name: `${baseProduct.name} (Variant ${i + 1})`,
      price: baseProduct.price + (Math.floor(Math.random() * 10000) - 5000),
      isFeatured: false,
      imageUrl: FALLBACK_IMAGES[imageIndex],
      images: [FALLBACK_IMAGES[imageIndex]],
    });
  }
  return all;
};
