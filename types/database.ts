export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          email: string;
          full_name: string;
          avatar_url: string | null;
          phone: string | null;
          created_at: string;
          updated_at: string;
          is_active: boolean;
          rating: number;
          total_reviews: number;
          current_zone_id: string | null;
          latitude: number | null;
          longitude: number | null;
          address: string | null;
          notification_settings: any;
          privacy_settings: any;
        };
        Insert: {
          id?: string;
          email: string;
          full_name: string;
          avatar_url?: string | null;
          phone?: string | null;
          created_at?: string;
          updated_at?: string;
          is_active?: boolean;
          rating?: number;
          total_reviews?: number;
          current_zone_id?: string | null;
          latitude?: number | null;
          longitude?: number | null;
          address?: string | null;
          notification_settings?: any;
          privacy_settings?: any;
        };
        Update: {
          id?: string;
          email?: string;
          full_name?: string;
          avatar_url?: string | null;
          phone?: string | null;
          created_at?: string;
          updated_at?: string;
          is_active?: boolean;
          rating?: number;
          total_reviews?: number;
          current_zone_id?: string | null;
          latitude?: number | null;
          longitude?: number | null;
          address?: string | null;
          notification_settings?: any;
          privacy_settings?: any;
        };
      };
      zones: {
        Row: {
          id: string;
          name: string;
          city: string;
          state: string;
          country: string;
          boundary_coordinates: any;
          center_latitude: number;
          center_longitude: number;
          population: number | null;
          area_km2: number | null;
          timezone: string;
          created_at: string;
          is_active: boolean;
        };
        Insert: {
          id?: string;
          name: string;
          city: string;
          state: string;
          country: string;
          boundary_coordinates: any;
          center_latitude: number;
          center_longitude: number;
          population?: number | null;
          area_km2?: number | null;
          timezone?: string;
          created_at?: string;
          is_active?: boolean;
        };
        Update: {
          id?: string;
          name?: string;
          city?: string;
          state?: string;
          country?: string;
          boundary_coordinates?: any;
          center_latitude?: number;
          center_longitude?: number;
          population?: number | null;
          area_km2?: number | null;
          timezone?: string;
          created_at?: string;
          is_active?: boolean;
        };
      };
      categories: {
        Row: {
          id: string;
          name: string;
          description: string | null;
          icon_name: string | null;
          parent_id: string | null;
          sort_order: number;
          is_active: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          description?: string | null;
          icon_name?: string | null;
          parent_id?: string | null;
          sort_order?: number;
          is_active?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          description?: string | null;
          icon_name?: string | null;
          parent_id?: string | null;
          sort_order?: number;
          is_active?: boolean;
          created_at?: string;
        };
      };
      items: {
        Row: {
          id: string;
          seller_id: string;
          category_id: string;
          zone_id: string;
          title: string;
          description: string;
          price: number;
          currency: string;
          condition: string;
          images: any;
          main_image_url: string | null;
          status: string;
          is_negotiable: boolean;
          quantity: number;
          pickup_latitude: number | null;
          pickup_longitude: number | null;
          pickup_address: string | null;
          preferred_meeting_points: any;
          views_count: number;
          favorites_count: number;
          created_at: string;
          updated_at: string;
          expires_at: string | null;
          tags: any;
          brand: string | null;
          model: string | null;
        };
        Insert: {
          id?: string;
          seller_id: string;
          category_id: string;
          zone_id: string;
          title: string;
          description: string;
          price: number;
          currency?: string;
          condition: string;
          images?: any;
          main_image_url?: string | null;
          status?: string;
          is_negotiable?: boolean;
          quantity?: number;
          pickup_latitude?: number | null;
          pickup_longitude?: number | null;
          pickup_address?: string | null;
          preferred_meeting_points?: any;
          views_count?: number;
          favorites_count?: number;
          created_at?: string;
          updated_at?: string;
          expires_at?: string | null;
          tags?: any;
          brand?: string | null;
          model?: string | null;
        };
        Update: {
          id?: string;
          seller_id?: string;
          category_id?: string;
          zone_id?: string;
          title?: string;
          description?: string;
          price?: number;
          currency?: string;
          condition?: string;
          images?: any;
          main_image_url?: string | null;
          status?: string;
          is_negotiable?: boolean;
          quantity?: number;
          pickup_latitude?: number | null;
          pickup_longitude?: number | null;
          pickup_address?: string | null;
          preferred_meeting_points?: any;
          views_count?: number;
          favorites_count?: number;
          created_at?: string;
          updated_at?: string;
          expires_at?: string | null;
          tags?: any;
          brand?: string | null;
          model?: string | null;
        };
      };
      favorites: {
        Row: {
          id: string;
          user_id: string;
          item_id: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          item_id: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          item_id?: string;
          created_at?: string;
        };
      };
      conversations: {
        Row: {
          id: string;
          item_id: string;
          buyer_id: string;
          seller_id: string;
          status: string;
          last_message_at: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          item_id: string;
          buyer_id: string;
          seller_id: string;
          status?: string;
          last_message_at?: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          item_id?: string;
          buyer_id?: string;
          seller_id?: string;
          status?: string;
          last_message_at?: string;
          created_at?: string;
        };
      };
      messages: {
        Row: {
          id: string;
          conversation_id: string;
          sender_id: string;
          content: string;
          message_type: string;
          offer_amount: number | null;
          offer_status: string | null;
          is_read: boolean;
          sent_at: string;
          edited_at: string | null;
          image_url: string | null;
          thumbnail_url: string | null;
        };
        Insert: {
          id?: string;
          conversation_id: string;
          sender_id: string;
          content: string;
          message_type?: string;
          offer_amount?: number | null;
          offer_status?: string | null;
          is_read?: boolean;
          sent_at?: string;
          edited_at?: string | null;
          image_url?: string | null;
          thumbnail_url?: string | null;
        };
        Update: {
          id?: string;
          conversation_id?: string;
          sender_id?: string;
          content?: string;
          message_type?: string;
          offer_amount?: number | null;
          offer_status?: string | null;
          is_read?: boolean;
          sent_at?: string;
          edited_at?: string | null;
          image_url?: string | null;
          thumbnail_url?: string | null;
        };
      };
      meetings: {
        Row: {
          id: string;
          conversation_id: string;
          item_id: string;
          buyer_id: string;
          seller_id: string;
          proposed_datetime: string;
          confirmed_datetime: string | null;
          meeting_latitude: number;
          meeting_longitude: number;
          meeting_address: string;
          location_name: string | null;
          status: string;
          final_price: number | null;
          buyer_confirmed: boolean;
          seller_confirmed: boolean;
          buyer_attended: boolean | null;
          seller_attended: boolean | null;
          notes: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          conversation_id: string;
          item_id: string;
          buyer_id: string;
          seller_id: string;
          proposed_datetime: string;
          confirmed_datetime?: string | null;
          meeting_latitude: number;
          meeting_longitude: number;
          meeting_address: string;
          location_name?: string | null;
          status?: string;
          final_price?: number | null;
          buyer_confirmed?: boolean;
          seller_confirmed?: boolean;
          buyer_attended?: boolean | null;
          seller_attended?: boolean | null;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          conversation_id?: string;
          item_id?: string;
          buyer_id?: string;
          seller_id?: string;
          proposed_datetime?: string;
          confirmed_datetime?: string | null;
          meeting_latitude?: number;
          meeting_longitude?: number;
          meeting_address?: string;
          location_name?: string | null;
          status?: string;
          final_price?: number | null;
          buyer_confirmed?: boolean;
          seller_confirmed?: boolean;
          buyer_attended?: boolean | null;
          seller_attended?: boolean | null;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      reviews: {
        Row: {
          id: string;
          meeting_id: string;
          reviewer_id: string;
          reviewed_id: string;
          rating: number;
          comment: string | null;
          review_type: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          meeting_id: string;
          reviewer_id: string;
          reviewed_id: string;
          rating: number;
          comment?: string | null;
          review_type: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          meeting_id?: string;
          reviewer_id?: string;
          reviewed_id?: string;
          rating?: number;
          comment?: string | null;
          review_type?: string;
          created_at?: string;
        };
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
  };
}