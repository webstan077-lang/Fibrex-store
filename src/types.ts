export type CurrencyCode = 'NGN' | 'USD' | 'EUR' | 'GBP' | 'CAD';

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  name: string;
  rate: number; // relative to USD base = 1
  flag: string;
}

export interface Product {
  id: string;
  title: string;
  category: string;
  price: number; // in USD base unit, converted dynamically
  originalPrice: number;
  image: string;
  additionalImages?: string[];
  rating: number;
  reviewsCount: number;
  soldCount: string;
  stockLeft?: number;
  claimedPercent?: number;
  badge?: string;
  isLightningDeal?: boolean;
  isClearance?: boolean;
  isBestSeller?: boolean;
  isTopRated?: boolean;
  isNewArrival?: boolean;
  sizes?: string[];
  colors?: { name: string; hex: string; img?: string }[];
  description: string;
  features: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize?: string;
  selectedColor?: string;
}

export interface Category {
  id: string;
  name: string;
  iconName: string;
  subcategories: string[];
  bannerImg?: string;
}

export interface UserReview {
  id: string;
  author: string;
  rating: number;
  date: string;
  title: string;
  content: string;
  verified: boolean;
  helpfulCount: number;
  fit?: string;
  images?: string[];
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  currency: CurrencyCode;
  date: string;
  status: 'Processing' | 'Shipped' | 'Delivered' | 'Returned';
  shippingAddress: {
    fullName: string;
    street: string;
    city: string;
    state: string;
    zip: string;
    country: string;
  };
}
