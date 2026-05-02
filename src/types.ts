export type Category = 
  | 'Laptops'
  | 'Desktop PCs'
  | 'Gaming PCs'
  | 'Accessories'
  | 'Keyboards & Mouse'
  | 'Monitors'
  | 'Storage Devices'
  | 'Networking'
  | 'Printers';

export interface Product {
  id: string;
  name: string;
  price: number;
  category: Category;
  description: string;
  specs: string[];
  imageUrl: string;
  images: string[];
  isFeatured?: boolean;
}
