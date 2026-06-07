export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5";
  };
  public: {
    Tables: {
      addresses: {
        Row: {
          address_line: string;
          city: string;
          created_at: string;
          full_name: string;
          id: string;
          is_default: boolean;
          mobile: string;
          pincode: string;
          state: string;
          updated_at: string;
          user_id: string;
        };
        Insert: {
          address_line: string;
          city: string;
          created_at?: string;
          full_name: string;
          id?: string;
          is_default?: boolean;
          mobile: string;
          pincode: string;
          state: string;
          updated_at?: string;
          user_id: string;
        };
        Update: {
          address_line?: string;
          city?: string;
          created_at?: string;
          full_name?: string;
          id?: string;
          is_default?: boolean;
          mobile?: string;
          pincode?: string;
          state?: string;
          updated_at?: string;
          user_id?: string;
        };
        Relationships: [];
      };
      artist_availability: {
        Row: {
          artist_id: string;
          blocked_date: string | null;
          created_at: string;
          id: string;
          note: string | null;
          working_hours: Json | null;
        };
        Insert: {
          artist_id: string;
          blocked_date?: string | null;
          created_at?: string;
          id?: string;
          note?: string | null;
          working_hours?: Json | null;
        };
        Update: {
          artist_id?: string;
          blocked_date?: string | null;
          created_at?: string;
          id?: string;
          note?: string | null;
          working_hours?: Json | null;
        };
        Relationships: [];
      };
      artist_profiles: {
        Row: {
          address: string | null;
          banner_image: string | null;
          bio: string | null;
          city: string | null;
          created_at: string;
          display_name: string | null;
          experience_years: number | null;
          id: string;
          profile_image: string | null;
          social_links: Json;
          specializations: string[];
          updated_at: string;
          user_id: string;
        };
        Insert: {
          address?: string | null;
          banner_image?: string | null;
          bio?: string | null;
          city?: string | null;
          created_at?: string;
          display_name?: string | null;
          experience_years?: number | null;
          id?: string;
          profile_image?: string | null;
          social_links?: Json;
          specializations?: string[];
          updated_at?: string;
          user_id: string;
        };
        Update: {
          address?: string | null;
          banner_image?: string | null;
          bio?: string | null;
          city?: string | null;
          created_at?: string;
          display_name?: string | null;
          experience_years?: number | null;
          id?: string;
          profile_image?: string | null;
          social_links?: Json;
          specializations?: string[];
          updated_at?: string;
          user_id?: string;
        };
        Relationships: [];
      };
      audit_logs: {
        Row: {
          action: string;
          actor_id: string | null;
          created_at: string;
          id: string;
          metadata: Json | null;
          target_id: string | null;
          target_type: string | null;
        };
        Insert: {
          action: string;
          actor_id?: string | null;
          created_at?: string;
          id?: string;
          metadata?: Json | null;
          target_id?: string | null;
          target_type?: string | null;
        };
        Update: {
          action?: string;
          actor_id?: string | null;
          created_at?: string;
          id?: string;
          metadata?: Json | null;
          target_id?: string | null;
          target_type?: string | null;
        };
        Relationships: [];
      };
      banners: {
        Row: {
          active: boolean;
          created_at: string;
          ends_at: string | null;
          id: string;
          image_url: string;
          link_url: string | null;
          placement: string;
          sort_order: number;
          starts_at: string | null;
          subtitle: string | null;
          title: string;
          updated_at: string;
        };
        Insert: {
          active?: boolean;
          created_at?: string;
          ends_at?: string | null;
          id?: string;
          image_url: string;
          link_url?: string | null;
          placement?: string;
          sort_order?: number;
          starts_at?: string | null;
          subtitle?: string | null;
          title: string;
          updated_at?: string;
        };
        Update: {
          active?: boolean;
          created_at?: string;
          ends_at?: string | null;
          id?: string;
          image_url?: string;
          link_url?: string | null;
          placement?: string;
          sort_order?: number;
          starts_at?: string | null;
          subtitle?: string | null;
          title?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      bookings: {
        Row: {
          amount_paid: number;
          artist_id: string | null;
          artist_name: string;
          booking_date: string;
          booking_number: string;
          booking_time: string | null;
          contact: string | null;
          created_at: string;
          currency: string;
          event_location: string | null;
          id: string;
          notes: string | null;
          package_id: string | null;
          service_package: string;
          status: Database["public"]["Enums"]["booking_status"];
          updated_at: string;
          user_id: string;
          vendor_artist_id: string | null;
        };
        Insert: {
          amount_paid?: number;
          artist_id?: string | null;
          artist_name: string;
          booking_date: string;
          booking_number?: string;
          booking_time?: string | null;
          contact?: string | null;
          created_at?: string;
          currency?: string;
          event_location?: string | null;
          id?: string;
          notes?: string | null;
          package_id?: string | null;
          service_package: string;
          status?: Database["public"]["Enums"]["booking_status"];
          updated_at?: string;
          user_id: string;
          vendor_artist_id?: string | null;
        };
        Update: {
          amount_paid?: number;
          artist_id?: string | null;
          artist_name?: string;
          booking_date?: string;
          booking_number?: string;
          booking_time?: string | null;
          contact?: string | null;
          created_at?: string;
          currency?: string;
          event_location?: string | null;
          id?: string;
          notes?: string | null;
          package_id?: string | null;
          service_package?: string;
          status?: Database["public"]["Enums"]["booking_status"];
          updated_at?: string;
          user_id?: string;
          vendor_artist_id?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "bookings_package_id_fkey";
            columns: ["package_id"];
            isOneToOne: false;
            referencedRelation: "service_packages";
            referencedColumns: ["id"];
          },
        ];
      };
      cart_items: {
        Row: {
          color: string | null;
          created_at: string;
          id: string;
          product_id: string;
          quantity: number;
          size: string | null;
          updated_at: string;
          user_id: string;
        };
        Insert: {
          color?: string | null;
          created_at?: string;
          id?: string;
          product_id: string;
          quantity?: number;
          size?: string | null;
          updated_at?: string;
          user_id: string;
        };
        Update: {
          color?: string | null;
          created_at?: string;
          id?: string;
          product_id?: string;
          quantity?: number;
          size?: string | null;
          updated_at?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "cart_items_product_id_fkey";
            columns: ["product_id"];
            isOneToOne: false;
            referencedRelation: "products";
            referencedColumns: ["id"];
          },
        ];
      };
      categories: {
        Row: {
          active: boolean;
          created_at: string;
          id: string;
          image_url: string | null;
          name: string;
          parent_id: string | null;
          slug: string;
          sort_order: number;
          type: string;
          updated_at: string;
        };
        Insert: {
          active?: boolean;
          created_at?: string;
          id?: string;
          image_url?: string | null;
          name: string;
          parent_id?: string | null;
          slug: string;
          sort_order?: number;
          type?: string;
          updated_at?: string;
        };
        Update: {
          active?: boolean;
          created_at?: string;
          id?: string;
          image_url?: string | null;
          name?: string;
          parent_id?: string | null;
          slug?: string;
          sort_order?: number;
          type?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "categories_parent_id_fkey";
            columns: ["parent_id"];
            isOneToOne: false;
            referencedRelation: "categories";
            referencedColumns: ["id"];
          },
        ];
      };
      commission_settings: {
        Row: {
          id: string;
          notes: string | null;
          percent: number;
          role: Database["public"]["Enums"]["app_role"];
          updated_at: string;
        };
        Insert: {
          id?: string;
          notes?: string | null;
          percent?: number;
          role: Database["public"]["Enums"]["app_role"];
          updated_at?: string;
        };
        Update: {
          id?: string;
          notes?: string | null;
          percent?: number;
          role?: Database["public"]["Enums"]["app_role"];
          updated_at?: string;
        };
        Relationships: [];
      };
      coupons: {
        Row: {
          active: boolean;
          code: string;
          created_at: string;
          description: string | null;
          discount_type: Database["public"]["Enums"]["coupon_discount_type"];
          discount_value: number;
          expires_at: string | null;
          id: string;
          min_order_amount: number;
          updated_at: string;
          usage_limit: number | null;
          used_count: number;
          vendor_id: string;
        };
        Insert: {
          active?: boolean;
          code: string;
          created_at?: string;
          description?: string | null;
          discount_type?: Database["public"]["Enums"]["coupon_discount_type"];
          discount_value?: number;
          expires_at?: string | null;
          id?: string;
          min_order_amount?: number;
          updated_at?: string;
          usage_limit?: number | null;
          used_count?: number;
          vendor_id: string;
        };
        Update: {
          active?: boolean;
          code?: string;
          created_at?: string;
          description?: string | null;
          discount_type?: Database["public"]["Enums"]["coupon_discount_type"];
          discount_value?: number;
          expires_at?: string | null;
          id?: string;
          min_order_amount?: number;
          updated_at?: string;
          usage_limit?: number | null;
          used_count?: number;
          vendor_id?: string;
        };
        Relationships: [];
      };
      notifications: {
        Row: {
          body: string | null;
          created_at: string;
          id: string;
          read: boolean;
          target_role: Database["public"]["Enums"]["app_role"] | null;
          title: string;
          type: Database["public"]["Enums"]["notification_type"];
          user_id: string;
        };
        Insert: {
          body?: string | null;
          created_at?: string;
          id?: string;
          read?: boolean;
          target_role?: Database["public"]["Enums"]["app_role"] | null;
          title: string;
          type?: Database["public"]["Enums"]["notification_type"];
          user_id: string;
        };
        Update: {
          body?: string | null;
          created_at?: string;
          id?: string;
          read?: boolean;
          target_role?: Database["public"]["Enums"]["app_role"] | null;
          title?: string;
          type?: Database["public"]["Enums"]["notification_type"];
          user_id?: string;
        };
        Relationships: [];
      };
      order_items: {
        Row: {
          created_at: string;
          id: string;
          order_id: string;
          price: number;
          product_id: string | null;
          product_image: string | null;
          product_name: string;
          quantity: number;
          vendor_id: string | null;
        };
        Insert: {
          created_at?: string;
          id?: string;
          order_id: string;
          price?: number;
          product_id?: string | null;
          product_image?: string | null;
          product_name: string;
          quantity?: number;
          vendor_id?: string | null;
        };
        Update: {
          created_at?: string;
          id?: string;
          order_id?: string;
          price?: number;
          product_id?: string | null;
          product_image?: string | null;
          product_name?: string;
          quantity?: number;
          vendor_id?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "order_items_order_id_fkey";
            columns: ["order_id"];
            isOneToOne: false;
            referencedRelation: "orders";
            referencedColumns: ["id"];
          },
        ];
      };
      order_tracking: {
        Row: {
          id: string;
          note: string | null;
          occurred_at: string;
          order_id: string;
          status: Database["public"]["Enums"]["order_status"];
        };
        Insert: {
          id?: string;
          note?: string | null;
          occurred_at?: string;
          order_id: string;
          status: Database["public"]["Enums"]["order_status"];
        };
        Update: {
          id?: string;
          note?: string | null;
          occurred_at?: string;
          order_id?: string;
          status?: Database["public"]["Enums"]["order_status"];
        };
        Relationships: [
          {
            foreignKeyName: "order_tracking_order_id_fkey";
            columns: ["order_id"];
            isOneToOne: false;
            referencedRelation: "orders";
            referencedColumns: ["id"];
          },
        ];
      };
      orders: {
        Row: {
          courier_partner: string | null;
          created_at: string;
          expected_delivery: string | null;
          id: string;
          order_number: string;
          placed_at: string;
          seller_name: string | null;
          shipping: number;
          shipping_address: Json | null;
          status: Database["public"]["Enums"]["order_status"];
          subtotal: number;
          total: number;
          tracking_id: string | null;
          updated_at: string;
          user_id: string;
          vendor_id: string | null;
        };
        Insert: {
          courier_partner?: string | null;
          created_at?: string;
          expected_delivery?: string | null;
          id?: string;
          order_number?: string;
          placed_at?: string;
          seller_name?: string | null;
          shipping?: number;
          shipping_address?: Json | null;
          status?: Database["public"]["Enums"]["order_status"];
          subtotal?: number;
          total?: number;
          tracking_id?: string | null;
          updated_at?: string;
          user_id: string;
          vendor_id?: string | null;
        };
        Update: {
          courier_partner?: string | null;
          created_at?: string;
          expected_delivery?: string | null;
          id?: string;
          order_number?: string;
          placed_at?: string;
          seller_name?: string | null;
          shipping?: number;
          shipping_address?: Json | null;
          status?: Database["public"]["Enums"]["order_status"];
          subtotal?: number;
          total?: number;
          tracking_id?: string | null;
          updated_at?: string;
          user_id?: string;
          vendor_id?: string | null;
        };
        Relationships: [];
      };
      platform_settings: {
        Row: {
          key: string;
          updated_at: string;
          value: Json;
        };
        Insert: {
          key: string;
          updated_at?: string;
          value?: Json;
        };
        Update: {
          key?: string;
          updated_at?: string;
          value?: Json;
        };
        Relationships: [];
      };
      products: {
        Row: {
          admin_status: string;
          brand: string | null;
          category: string;
          colors: string[];
          created_at: string;
          description: string | null;
          discount_price: number | null;
          featured: boolean;
          id: string;
          images: string[];
          low_stock_threshold: number;
          name: string;
          price: number;
          published: boolean;
          reserved_stock: number;
          sizes: string[];
          sku: string | null;
          status: Database["public"]["Enums"]["product_status"];
          stock: number;
          subcategory: string | null;
          tags: string[];
          updated_at: string;
          vendor_id: string;
          vendor_role: Database["public"]["Enums"]["app_role"];
          videos: string[];
        };
        Insert: {
          admin_status?: string;
          brand?: string | null;
          category: string;
          colors?: string[];
          created_at?: string;
          description?: string | null;
          discount_price?: number | null;
          featured?: boolean;
          id?: string;
          images?: string[];
          low_stock_threshold?: number;
          name: string;
          price?: number;
          published?: boolean;
          reserved_stock?: number;
          sizes?: string[];
          sku?: string | null;
          status?: Database["public"]["Enums"]["product_status"];
          stock?: number;
          subcategory?: string | null;
          tags?: string[];
          updated_at?: string;
          vendor_id: string;
          vendor_role?: Database["public"]["Enums"]["app_role"];
          videos?: string[];
        };
        Update: {
          admin_status?: string;
          brand?: string | null;
          category?: string;
          colors?: string[];
          created_at?: string;
          description?: string | null;
          discount_price?: number | null;
          featured?: boolean;
          id?: string;
          images?: string[];
          low_stock_threshold?: number;
          name?: string;
          price?: number;
          published?: boolean;
          reserved_stock?: number;
          sizes?: string[];
          sku?: string | null;
          status?: Database["public"]["Enums"]["product_status"];
          stock?: number;
          subcategory?: string | null;
          tags?: string[];
          updated_at?: string;
          vendor_id?: string;
          vendor_role?: Database["public"]["Enums"]["app_role"];
          videos?: string[];
        };
        Relationships: [];
      };
      profiles: {
        Row: {
          avatar_url: string | null;
          created_at: string;
          date_of_birth: string | null;
          email: string | null;
          email_verified: boolean;
          full_name: string | null;
          gender: string | null;
          id: string;
          mobile_verified: boolean;
          phone: string | null;
          status: string;
          updated_at: string;
          wallet_balance: number;
        };
        Insert: {
          avatar_url?: string | null;
          created_at?: string;
          date_of_birth?: string | null;
          email?: string | null;
          email_verified?: boolean;
          full_name?: string | null;
          gender?: string | null;
          id: string;
          mobile_verified?: boolean;
          phone?: string | null;
          status?: string;
          updated_at?: string;
          wallet_balance?: number;
        };
        Update: {
          avatar_url?: string | null;
          created_at?: string;
          date_of_birth?: string | null;
          email?: string | null;
          email_verified?: boolean;
          full_name?: string | null;
          gender?: string | null;
          id?: string;
          mobile_verified?: boolean;
          phone?: string | null;
          status?: string;
          updated_at?: string;
          wallet_balance?: number;
        };
        Relationships: [];
      };
      return_requests: {
        Row: {
          created_at: string;
          id: string;
          inspection_notes: string | null;
          order_id: string;
          order_item_id: string | null;
          reason: string;
          refund_amount: number | null;
          resolved_at: string | null;
          status: string;
          updated_at: string;
          user_id: string;
          vendor_id: string;
        };
        Insert: {
          created_at?: string;
          id?: string;
          inspection_notes?: string | null;
          order_id: string;
          order_item_id?: string | null;
          reason: string;
          refund_amount?: number | null;
          resolved_at?: string | null;
          status?: string;
          updated_at?: string;
          user_id: string;
          vendor_id: string;
        };
        Update: {
          created_at?: string;
          id?: string;
          inspection_notes?: string | null;
          order_id?: string;
          order_item_id?: string | null;
          reason?: string;
          refund_amount?: number | null;
          resolved_at?: string | null;
          status?: string;
          updated_at?: string;
          user_id?: string;
          vendor_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "return_requests_order_id_fkey";
            columns: ["order_id"];
            isOneToOne: false;
            referencedRelation: "orders";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "return_requests_order_item_id_fkey";
            columns: ["order_item_id"];
            isOneToOne: false;
            referencedRelation: "order_items";
            referencedColumns: ["id"];
          },
        ];
      };
      review_replies: {
        Row: {
          created_at: string;
          id: string;
          reply: string;
          review_id: string;
          updated_at: string;
          vendor_id: string;
        };
        Insert: {
          created_at?: string;
          id?: string;
          reply: string;
          review_id: string;
          updated_at?: string;
          vendor_id: string;
        };
        Update: {
          created_at?: string;
          id?: string;
          reply?: string;
          review_id?: string;
          updated_at?: string;
          vendor_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "review_replies_review_id_fkey";
            columns: ["review_id"];
            isOneToOne: false;
            referencedRelation: "reviews";
            referencedColumns: ["id"];
          },
        ];
      };
      reviews: {
        Row: {
          comment: string | null;
          created_at: string;
          id: string;
          images: string[] | null;
          rating: number;
          target_id: string;
          target_name: string | null;
          target_type: Database["public"]["Enums"]["review_target"];
          updated_at: string;
          user_id: string;
        };
        Insert: {
          comment?: string | null;
          created_at?: string;
          id?: string;
          images?: string[] | null;
          rating: number;
          target_id: string;
          target_name?: string | null;
          target_type: Database["public"]["Enums"]["review_target"];
          updated_at?: string;
          user_id: string;
        };
        Update: {
          comment?: string | null;
          created_at?: string;
          id?: string;
          images?: string[] | null;
          rating?: number;
          target_id?: string;
          target_name?: string | null;
          target_type?: Database["public"]["Enums"]["review_target"];
          updated_at?: string;
          user_id?: string;
        };
        Relationships: [];
      };
      service_packages: {
        Row: {
          artist_id: string;
          artists_count: number;
          category: string | null;
          created_at: string;
          description: string | null;
          duration_minutes: number;
          id: string;
          images: string[];
          included: string[];
          name: string;
          price: number;
          status: string;
          travel_charges: number;
          updated_at: string;
        };
        Insert: {
          artist_id: string;
          artists_count?: number;
          category?: string | null;
          created_at?: string;
          description?: string | null;
          duration_minutes?: number;
          id?: string;
          images?: string[];
          included?: string[];
          name: string;
          price?: number;
          status?: string;
          travel_charges?: number;
          updated_at?: string;
        };
        Update: {
          artist_id?: string;
          artists_count?: number;
          category?: string | null;
          created_at?: string;
          description?: string | null;
          duration_minutes?: number;
          id?: string;
          images?: string[];
          included?: string[];
          name?: string;
          price?: number;
          status?: string;
          travel_charges?: number;
          updated_at?: string;
        };
        Relationships: [];
      };
      support_tickets: {
        Row: {
          admin_response: string | null;
          category: Database["public"]["Enums"]["ticket_category"];
          created_at: string;
          description: string;
          id: string;
          status: Database["public"]["Enums"]["ticket_status"];
          subject: string;
          ticket_number: string;
          updated_at: string;
          user_id: string;
        };
        Insert: {
          admin_response?: string | null;
          category: Database["public"]["Enums"]["ticket_category"];
          created_at?: string;
          description: string;
          id?: string;
          status?: Database["public"]["Enums"]["ticket_status"];
          subject: string;
          ticket_number?: string;
          updated_at?: string;
          user_id: string;
        };
        Update: {
          admin_response?: string | null;
          category?: Database["public"]["Enums"]["ticket_category"];
          created_at?: string;
          description?: string;
          id?: string;
          status?: Database["public"]["Enums"]["ticket_status"];
          subject?: string;
          ticket_number?: string;
          updated_at?: string;
          user_id?: string;
        };
        Relationships: [];
      };
      user_roles: {
        Row: {
          created_at: string;
          id: string;
          role: Database["public"]["Enums"]["app_role"];
          user_id: string;
        };
        Insert: {
          created_at?: string;
          id?: string;
          role: Database["public"]["Enums"]["app_role"];
          user_id: string;
        };
        Update: {
          created_at?: string;
          id?: string;
          role?: Database["public"]["Enums"]["app_role"];
          user_id?: string;
        };
        Relationships: [];
      };
      vendor_applications: {
        Row: {
          aadhaar: string | null;
          address: string | null;
          admin_notes: string | null;
          bank_details: Json | null;
          business_name: string | null;
          city: string | null;
          created_at: string;
          description: string | null;
          document_urls: string[] | null;
          email: string | null;
          full_name: string | null;
          gst: string | null;
          id: string;
          pan: string | null;
          phone: string | null;
          portfolio_urls: string[] | null;
          rejection_reason: string | null;
          reviewed_at: string | null;
          reviewed_by: string | null;
          role: Database["public"]["Enums"]["app_role"];
          social_links: Json | null;
          status: Database["public"]["Enums"]["application_status"];
          submitted_at: string;
          updated_at: string;
          user_id: string;
        };
        Insert: {
          aadhaar?: string | null;
          address?: string | null;
          admin_notes?: string | null;
          bank_details?: Json | null;
          business_name?: string | null;
          city?: string | null;
          created_at?: string;
          description?: string | null;
          document_urls?: string[] | null;
          email?: string | null;
          full_name?: string | null;
          gst?: string | null;
          id?: string;
          pan?: string | null;
          phone?: string | null;
          portfolio_urls?: string[] | null;
          rejection_reason?: string | null;
          reviewed_at?: string | null;
          reviewed_by?: string | null;
          role: Database["public"]["Enums"]["app_role"];
          social_links?: Json | null;
          status?: Database["public"]["Enums"]["application_status"];
          submitted_at?: string;
          updated_at?: string;
          user_id: string;
        };
        Update: {
          aadhaar?: string | null;
          address?: string | null;
          admin_notes?: string | null;
          bank_details?: Json | null;
          business_name?: string | null;
          city?: string | null;
          created_at?: string;
          description?: string | null;
          document_urls?: string[] | null;
          email?: string | null;
          full_name?: string | null;
          gst?: string | null;
          id?: string;
          pan?: string | null;
          phone?: string | null;
          portfolio_urls?: string[] | null;
          rejection_reason?: string | null;
          reviewed_at?: string | null;
          reviewed_by?: string | null;
          role?: Database["public"]["Enums"]["app_role"];
          social_links?: Json | null;
          status?: Database["public"]["Enums"]["application_status"];
          submitted_at?: string;
          updated_at?: string;
          user_id?: string;
        };
        Relationships: [];
      };
      wallet_transactions: {
        Row: {
          amount: number;
          created_at: string;
          description: string | null;
          id: string;
          reference_id: string | null;
          type: Database["public"]["Enums"]["txn_type"];
          user_id: string;
        };
        Insert: {
          amount: number;
          created_at?: string;
          description?: string | null;
          id?: string;
          reference_id?: string | null;
          type: Database["public"]["Enums"]["txn_type"];
          user_id: string;
        };
        Update: {
          amount?: number;
          created_at?: string;
          description?: string | null;
          id?: string;
          reference_id?: string | null;
          type?: Database["public"]["Enums"]["txn_type"];
          user_id?: string;
        };
        Relationships: [];
      };
      wishlist: {
        Row: {
          created_at: string;
          id: string;
          item_id: string;
          item_image: string | null;
          item_name: string | null;
          item_price: number | null;
          item_type: Database["public"]["Enums"]["wishlist_type"];
          user_id: string;
        };
        Insert: {
          created_at?: string;
          id?: string;
          item_id: string;
          item_image?: string | null;
          item_name?: string | null;
          item_price?: number | null;
          item_type: Database["public"]["Enums"]["wishlist_type"];
          user_id: string;
        };
        Update: {
          created_at?: string;
          id?: string;
          item_id?: string;
          item_image?: string | null;
          item_name?: string | null;
          item_price?: number | null;
          item_type?: Database["public"]["Enums"]["wishlist_type"];
          user_id?: string;
        };
        Relationships: [];
      };
    };
    Views: {
      vendor_directory: {
        Row: {
          business_name: string | null;
          city: string | null;
          description: string | null;
          portfolio_urls: string[] | null;
          role: Database["public"]["Enums"]["app_role"] | null;
          social_links: Json | null;
          submitted_at: string | null;
          user_id: string | null;
        };
        Insert: {
          business_name?: string | null;
          city?: string | null;
          description?: string | null;
          portfolio_urls?: string[] | null;
          role?: Database["public"]["Enums"]["app_role"] | null;
          social_links?: Json | null;
          submitted_at?: string | null;
          user_id?: string | null;
        };
        Update: {
          business_name?: string | null;
          city?: string | null;
          description?: string | null;
          portfolio_urls?: string[] | null;
          role?: Database["public"]["Enums"]["app_role"] | null;
          social_links?: Json | null;
          submitted_at?: string | null;
          user_id?: string | null;
        };
        Relationships: [];
      };
    };
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"];
          _user_id: string;
        };
        Returns: boolean;
      };
    };
    Enums: {
      app_role: "customer" | "boutique" | "artist" | "seller" | "admin";
      application_status:
        | "draft"
        | "submitted"
        | "pending_review"
        | "under_verification"
        | "approved"
        | "rejected"
        | "suspended";
      booking_status:
        | "pending"
        | "confirmed"
        | "completed"
        | "cancelled"
        | "in_progress"
        | "rejected";
      coupon_discount_type: "percent" | "fixed";
      notification_type: "order" | "booking" | "promotion" | "offer" | "admin" | "payment";
      order_status:
        | "pending"
        | "accepted"
        | "confirmed"
        | "processing"
        | "packed"
        | "shipped"
        | "out_for_delivery"
        | "delivered"
        | "cancelled"
        | "returned";
      product_status: "draft" | "active" | "out_of_stock" | "archived";
      review_target: "product" | "boutique" | "artist" | "seller";
      ticket_category: "orders" | "payments" | "bookings" | "returns" | "account";
      ticket_status: "open" | "in_progress" | "resolved" | "closed";
      txn_type: "purchase" | "booking" | "refund" | "wallet_credit";
      wishlist_type: "product" | "boutique" | "artist" | "seller";
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">;

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">];

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] & DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I;
      }
      ? I
      : never
    : never;

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U;
      }
      ? U
      : never
    : never;

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never;

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never;

export const Constants = {
  public: {
    Enums: {
      app_role: ["customer", "boutique", "artist", "seller", "admin"],
      application_status: [
        "draft",
        "submitted",
        "pending_review",
        "under_verification",
        "approved",
        "rejected",
        "suspended",
      ],
      booking_status: ["pending", "confirmed", "completed", "cancelled", "in_progress", "rejected"],
      coupon_discount_type: ["percent", "fixed"],
      notification_type: ["order", "booking", "promotion", "offer", "admin", "payment"],
      order_status: [
        "pending",
        "accepted",
        "confirmed",
        "processing",
        "packed",
        "shipped",
        "out_for_delivery",
        "delivered",
        "cancelled",
        "returned",
      ],
      product_status: ["draft", "active", "out_of_stock", "archived"],
      review_target: ["product", "boutique", "artist", "seller"],
      ticket_category: ["orders", "payments", "bookings", "returns", "account"],
      ticket_status: ["open", "in_progress", "resolved", "closed"],
      txn_type: ["purchase", "booking", "refund", "wallet_credit"],
      wishlist_type: ["product", "boutique", "artist", "seller"],
    },
  },
} as const;
