import { createClient } from '@supabase/supabase-js';
import { Database } from '../types/database';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});

// Auth helpers
export const signUp = async (email: string, password: string, fullName: string) => {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName,
      },
    },
  });
  
  return { data, error };
};

export const signIn = async (email: string, password: string) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  
  return { data, error };
};

export const signOut = async () => {
  const { error } = await supabase.auth.signOut();
  return { error };
};

export const getCurrentUser = async () => {
  const { data: { user }, error } = await supabase.auth.getUser();
  return { user, error };
};

// Items helpers
export const getItemsByZone = async (zoneId: string) => {
  const { data, error } = await supabase
    .from('items')
    .select(`
      *,
      users:seller_id (
        id,
        full_name,
        avatar_url,
        rating
      ),
      categories (
        name
      )
    `)
    .eq('zone_id', zoneId)
    .eq('status', 'available')
    .order('created_at', { ascending: false });
    
  return { data, error };
};

export const createItem = async (itemData: any) => {
  const { data, error } = await supabase
    .from('items')
    .insert([itemData])
    .select()
    .single();
    
  return { data, error };
};

// Conversations helpers
export const getUserConversations = async (userId: string) => {
  const { data, error } = await supabase
    .from('conversations')
    .select(`
      *,
      items (
        title,
        main_image_url,
        price
      ),
      buyer:buyer_id (
        full_name,
        avatar_url
      ),
      seller:seller_id (
        full_name,
        avatar_url
      ),
      messages (
        content,
        sent_at,
        is_read
      )
    `)
    .or(`buyer_id.eq.${userId},seller_id.eq.${userId}`)
    .order('last_message_at', { ascending: false });
    
  return { data, error };
};

// Favorites helpers
export const getFavorites = async (userId: string) => {
  const { data, error } = await supabase
    .from('favorites')
    .select(`
      *,
      items (
        *,
        users:seller_id (
          full_name,
          rating
        )
      )
    `)
    .eq('user_id', userId)
    .order('created_at', { ascending: false });
    
  return { data, error };
};

export const addToFavorites = async (userId: string, itemId: string) => {
  const { data, error } = await supabase
    .from('favorites')
    .insert([{ user_id: userId, item_id: itemId }])
    .select()
    .single();
    
  return { data, error };
};

export const removeFromFavorites = async (userId: string, itemId: string) => {
  const { error } = await supabase
    .from('favorites')
    .delete()
    .eq('user_id', userId)
    .eq('item_id', itemId);
    
  return { error };
};