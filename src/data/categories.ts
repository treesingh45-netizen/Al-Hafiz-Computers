import { Category } from '../types';
import { Laptop, PcCase, Monitor, Mouse, HardDrive, Network, Printer, Headphones } from 'lucide-react';

export const CATEGORIES: { id: Category; label: string; icon: any }[] = [
  { id: 'Laptops', label: 'Laptops', icon: Laptop },
  { id: 'Desktop PCs', label: 'Workstations', icon: PcCase },
  { id: 'Gaming PCs', label: 'Gaming PCs', icon: PcCase },
  { id: 'Accessories', label: 'Accessories', icon: Headphones },
  { id: 'Keyboards & Mouse', label: 'Peripherals', icon: Mouse },
  { id: 'Monitors', label: 'Monitors', icon: Monitor },
  { id: 'Storage Devices', label: 'Storage', icon: HardDrive },
  { id: 'Networking', label: 'Networking', icon: Network },
  { id: 'Printers', label: 'Printers', icon: Printer },
];
