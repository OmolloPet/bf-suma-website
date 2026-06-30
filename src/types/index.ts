export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  short_description: string;
  price_usd: number;
  category: string;
  images: string[];
  stock_count: number;
  is_featured: boolean;
  rating: number;
  review_count: number;
  ingredients: string;
  created_at: string;
}

export interface CartItem {
  product_id: string;
  slug: string;
  name: string;
  price_usd: number;
  image: string;
  quantity: number;
}

export interface ShippingAddress {
  full_name: string;
  email: string;
  phone: string;
  country: string;
  address_line1: string;
  address_line2?: string;
  city: string;
  state?: string;
  postal_code: string;
}

export type PaymentMethod = 'stripe' | 'paypal' | 'mpesa';
export type PaymentStatus = 'pending' | 'paid' | 'failed';
export type FulfillmentStatus = 'pending' | 'processing' | 'shipped' | 'delivered';

export interface Order {
  id: string;
  user_id?: string;
  email: string;
  full_name: string;
  phone?: string;
  shipping_address: ShippingAddress;
  items: CartItem[];
  subtotal_usd: number;
  shipping_usd: number;
  total_usd: number;
  currency: string;
  total_in_currency: number;
  payment_method: PaymentMethod;
  payment_status: PaymentStatus;
  payment_reference?: string;
  fulfillment_status: FulfillmentStatus;
  tracking_number?: string;
  created_at: string;
}

export interface DistributorApplication {
  id?: string;
  full_name: string;
  email: string;
  phone: string;
  country: string;
  city?: string;
  occupation?: string;
  reason?: string;
  referral_code?: string;
  id_document_url?: string;
  status?: 'pending' | 'approved' | 'rejected';
  created_at?: string;
}

export interface Review {
  id: string;
  product_id: string;
  user_id?: string;
  rating: number;
  title: string;
  body: string;
  created_at: string;
}

export type CurrencyCode = 'USD' | 'KES' | 'EUR' | 'GBP' | 'UGX' | 'TZS' | 'ZAR';

export interface ExchangeRates {
  base: 'USD';
  rates: Record<CurrencyCode, number>;
  fetched_at: string;
}
