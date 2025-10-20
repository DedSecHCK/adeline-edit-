import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Category = {
  id: string;
  name: string;
  slug: string;
  description: string;
  created_at: string;
};

export type Gallery = {
  id: string;
  category_id: string;
  title: string;
  description: string;
  thumbnail_url: string;
  is_featured: boolean;
  view_count: number;
  created_at: string;
  updated_at: string;
};

export type Photo = {
  id: string;
  gallery_id: string;
  url: string;
  caption: string;
  display_order: number;
  created_at: string;
};

export type SocialLink = {
  id: string;
  platform: string;
  url: string;
  icon_name: string;
  display_order: number;
  is_active: boolean;
  created_at: string;
};

export type StreamSettings = {
  id: string;
  platform: string;
  username: string;
  is_active: boolean;
  updated_at: string;
};
