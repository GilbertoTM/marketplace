export interface User {
  id: string;
  email: string;
  full_name: string;
  avatar_url?: string;
  phone?: string;
  current_zone_id?: string;
  latitude?: number;
  longitude?: number;
  address?: string;
  rating: number;
  total_reviews: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Zone {
  id: string;
  name: string;
  city: string;
  state: string;
  country: string;
  center_latitude: number;
  center_longitude: number;
  is_active: boolean;
}

export interface Category {
  id: string;
  name: string;
  description?: string;
  icon_name?: string;
  parent_id?: string;
  sort_order: number;
  is_active: boolean;
}

export interface Item {
  id: string;
  seller_id: string;
  category_id: string;
  zone_id: string;
  title: string;
  description: string;
  price: number;
  currency: string;
  condition: 'new' | 'like_new' | 'good' | 'fair' | 'poor';
  images: string[];
  main_image_url?: string;
  status: 'available' | 'pending' | 'sold' | 'removed';
  is_negotiable: boolean;
  quantity: number;
  pickup_latitude?: number;
  pickup_longitude?: number;
  pickup_address?: string;
  views_count: number;
  favorites_count: number;
  created_at: string;
  updated_at: string;
  expires_at?: string;
  tags: string[];
  brand?: string;
  model?: string;
}

export interface Conversation {
  id: string;
  item_id: string;
  buyer_id: string;
  seller_id: string;
  status: 'active' | 'archived' | 'blocked';
  last_message_at: string;
  created_at: string;
}

export interface Message {
  id: string;
  conversation_id: string;
  sender_id: string;
  content: string;
  message_type: 'text' | 'image' | 'offer' | 'system';
  offer_amount?: number;
  offer_status?: 'pending' | 'accepted' | 'rejected' | 'expired';
  is_read: boolean;
  sent_at: string;
  image_url?: string;
  thumbnail_url?: string;
}

export interface Meeting {
  id: string;
  conversation_id: string;
  item_id: string;
  buyer_id: string;
  seller_id: string;
  proposed_datetime: string;
  confirmed_datetime?: string;
  meeting_latitude: number;
  meeting_longitude: number;
  meeting_address: string;
  location_name?: string;
  status: 'proposed' | 'confirmed' | 'completed' | 'cancelled' | 'no_show';
  final_price?: number;
  buyer_confirmed: boolean;
  seller_confirmed: boolean;
  notes?: string;
  created_at: string;
  updated_at: string;
}

export interface Review {
  id: string;
  meeting_id: string;
  reviewer_id: string;
  reviewed_id: string;
  rating: number;
  comment?: string;
  review_type: 'as_buyer' | 'as_seller';
  created_at: string;
}