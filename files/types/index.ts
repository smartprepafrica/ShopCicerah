export interface User {
  id: string
  email: string
  full_name?: string
  phone_number?: string
  role: 'customer' | 'admin'
  avatar_url?: string
  created_at: string
  updated_at: string
}

export interface Category {
  id: string
  name: string
  slug: string
  description?: string
  icon_url?: string
  image_url?: string
  is_active: boolean
  sort_order: number
  created_at: string
  updated_at: string
}

export interface Product {
  id: string
  name: string
  slug: string
  short_description?: string
  full_description?: string
  category_id: string
  brand?: string
  sku: string
  price: number
  compare_at_price?: number
  stock_quantity: number
  featured: boolean
  rating: number
  review_count: number
  weight?: number
  dimensions?: string
  status: 'draft' | 'active' | 'out_of_stock'
  images?: ProductImage[]
  tags?: string[]
  created_at: string
  updated_at: string
}

export interface ProductImage {
  id: string
  product_id: string
  image_url: string
  alt_text?: string
  sort_order: number
  created_at: string
}

export interface Address {
  id: string
  user_id: string
  full_name: string
  phone_number: string
  state: string
  city: string
  area?: string
  street_address: string
  landmark?: string
  is_default: boolean
  address_type: 'residential' | 'commercial'
  created_at: string
  updated_at: string
}

export interface CartItem {
  id: string
  user_id: string
  product_id: string
  quantity: number
  product?: Product
  created_at: string
  updated_at: string
}

export interface Order {
  id: string
  order_number: string
  user_id: string
  customer_email: string
  customer_phone: string
  shipping_address_id?: string
  subtotal: number
  shipping_cost: number
  discount_amount: number
  total_amount: number
  status: 'pending' | 'paid' | 'processing' | 'shipped' | 'delivered' | 'cancelled' | 'refunded'
  payment_method?: string
  delivery_notes?: string
  items?: OrderItem[]
  created_at: string
  updated_at: string
}

export interface OrderItem {
  id: string
  order_id: string
  product_id: string
  product_name: string
  product_price: number
  quantity: number
  subtotal: number
  created_at: string
}

export interface Payment {
  id: string
  order_id: string
  paystack_reference?: string
  amount: number
  currency: string
  status: 'pending' | 'success' | 'failed' | 'cancelled'
  created_at: string
  updated_at: string
}

export interface Banner {
  id: string
  title: string
  description?: string
  image_url: string
  link_url?: string
  position: 'hero' | 'promo' | 'flash_deals'
  is_active: boolean
  sort_order: number
  start_date?: string
  end_date?: string
  created_at: string
  updated_at: string
}

export interface Review {
  id: string
  product_id: string
  user_id: string
  rating: number
  title?: string
  comment?: string
  is_verified_purchase: boolean
  helpful_count: number
  created_at: string
  updated_at: string
}

export interface Wishlist {
  id: string
  user_id: string
  product_id: string
  product?: Product
  created_at: string
}

// API Response types
export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  limit: number
  total_pages: number
}