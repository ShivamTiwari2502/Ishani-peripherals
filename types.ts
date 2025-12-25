
export interface Product {
  id: string;
  name: string;
  category: 'Laptops' | 'Components' | 'Storage' | 'Server' | 'CCTV';
  price: string;
  image: string;
  description: string;
  isRefurbished?: boolean;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}
