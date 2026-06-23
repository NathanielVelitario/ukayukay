export type ConditionGrade = 'A' | 'B' | 'C';

export type ProductCategory =
  | 'Tops'
  | 'Bottoms'
  | 'Dresses'
  | 'Outerwear'
  | 'Shoes'
  | 'Bags'
  | 'Accessories';

export type ProductSize = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL' | 'Free Size' | '36' | '37' | '38' | '39' | '40' | '41' | '42';

export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  category: ProductCategory;
  sizes: ProductSize[];
  condition: ConditionGrade;
  description: string;
  images: string[];
  tags: string[];
  isFeatured?: boolean;
  isNew?: boolean;
  stock: number;
  color: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize: ProductSize;
}

export interface WishlistItem {
  product: Product;
  addedAt: Date;
}

export interface ShippingAddress {
  fullName: string;
  phone: string;
  street: string;
  barangay: string;
  city: string;
  province: string;
  zipCode: string;
}

export type PaymentMethod = 'gcash' | 'maya' | 'cod' | 'card';

export interface Order {
  id: string;
  items: CartItem[];
  address: ShippingAddress;
  paymentMethod: PaymentMethod;
  subtotal: number;
  shippingFee: number;
  total: number;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered';
  createdAt: Date;
}

export interface FilterState {
  category: ProductCategory | 'All';
  sizes: ProductSize[];
  conditions: ConditionGrade[];
  priceRange: [number, number];
  searchQuery: string;
  sortBy: 'newest' | 'price-asc' | 'price-desc' | 'popular';
}
