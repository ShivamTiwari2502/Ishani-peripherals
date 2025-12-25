
import { Product, Service } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'ThinkPad X1 Carbon Gen 9',
    category: 'Laptops',
    price: '₹1,07,999',
    image: 'https://picsum.photos/seed/laptop1/600/400',
    description: 'Powerful business laptop with Intel Core i7, 16GB RAM, 512GB SSD.',
    isRefurbished: true
  },
  {
    id: '2',
    name: 'Samsung 980 PRO 2TB SSD',
    category: 'Storage',
    price: '₹15,499',
    image: 'https://picsum.photos/seed/ssd1/600/400',
    description: 'PCIe 4.0 NVMe M.2 Internal SSD with blazing fast read speeds.'
  },
  {
    id: '3',
    name: 'NVIDIA RTX 4090 GPU',
    category: 'Components',
    price: '₹1,58,900',
    image: 'https://picsum.photos/seed/gpu1/600/400',
    description: 'The ultimate GeForce GPU. It brings an enormous leap in performance.'
  },
  {
    id: '4',
    name: 'Dell PowerEdge R750',
    category: 'Server',
    price: '₹3,75,000',
    image: 'https://picsum.photos/seed/server1/600/400',
    description: 'Enterprise-grade server with dual Intel Xeon processors for high performance.'
  },
  {
    id: '5',
    name: 'Hikvision 4K IP Camera',
    category: 'CCTV',
    price: '₹12,200',
    image: 'https://picsum.photos/seed/cctv1/600/400',
    description: 'Outdoor weatherproof smart security camera with night vision.'
  },
  {
    id: '6',
    name: '16GB DDR5 Server RAM',
    category: 'Components',
    price: '₹7,850',
    image: 'https://picsum.photos/seed/ram1/600/400',
    description: 'High-speed ECC registered server memory modules.'
  }
];

export const SERVICES: Service[] = [
  {
    id: 's1',
    title: 'CCTV & NVR Installation',
    description: 'Professional setup of residential and commercial surveillance systems.',
    icon: '📹'
  },
  {
    id: 's2',
    title: 'IT Hardware Maintenance',
    description: 'Periodic servicing and repairs for laptops, desktops, and servers.',
    icon: '🛠️'
  },
  {
    id: 's3',
    title: 'Wholesale Distribution',
    description: 'Bulk supply of IT components and accessories for retail businesses.',
    icon: '📦'
  },
  {
    id: 's4',
    title: 'Data Storage Solutions',
    description: 'Custom NAS and SAN configurations for robust business data management.',
    icon: '💾'
  }
];
