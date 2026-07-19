export interface Product {
  id: string;
  _id?: string;
  name: string;
  category: 'shampoo' | 'conditioner' | 'hair-oil' | 'treatments';
  subCategory: string; // e.g. "Intensive Repair"
  price: number;
  primaryImage: string;
  secondaryImage: string;
  description: string;
  sizes: string[];
  isBestSeller?: boolean;
  benefits: string[];
  ingredients: string;
  rating?: number;
  reviewsCount?: number;
  hairTypes: ('curly' | 'coil' | 'straight' | 'wavy')[];
}

export interface CartItem {
  id: string; // unique item id: product.id + size
  product: Product;
  quantity: number;
  size: string;
}

export type ScreenState = 'home' | 'shampoo-collection' | 'hair-type-collection' | 'product-detail';

export interface FilterState {
  type: string;
  concern: string;
  priceRange: string;
  sortBy: string;
}

export interface User {
  _id?: string;
  id?: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  phone?: string;
  address?: string;
  avatar?: string;
}

export interface LoginCredentials {
  email: string;
  password?: string;
}

export interface RegisterCredentials {
  name: string;
  email: string;
  password?: string;
}
