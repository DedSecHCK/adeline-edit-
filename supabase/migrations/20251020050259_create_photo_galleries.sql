-- Create Photo Gallery System
-- 
-- 1. New Tables
--    - categories: Normales, Estudio, Exhibición, Naturaleza, Emisiones
--    - galleries: Photo gallery collections
--    - photos: Individual photos in galleries
--    - social_links: Social media links
--    - stream_settings: Live stream configuration
--
-- 2. Security
--    - Enable RLS on all tables
--    - Public read access for all content
--
-- 3. Initial seed data for categories

-- Categories table
CREATE TABLE IF NOT EXISTS categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  slug text UNIQUE NOT NULL,
  description text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

-- Galleries table
CREATE TABLE IF NOT EXISTS galleries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id uuid REFERENCES categories(id) ON DELETE CASCADE,
  title text NOT NULL,
  description text DEFAULT '',
  thumbnail_url text NOT NULL,
  is_featured boolean DEFAULT false,
  view_count integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Photos table
CREATE TABLE IF NOT EXISTS photos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  gallery_id uuid REFERENCES galleries(id) ON DELETE CASCADE,
  url text NOT NULL,
  caption text DEFAULT '',
  display_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Social links table
CREATE TABLE IF NOT EXISTS social_links (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  platform text NOT NULL,
  url text NOT NULL,
  icon_name text NOT NULL,
  display_order integer DEFAULT 0,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

-- Stream settings table
CREATE TABLE IF NOT EXISTS stream_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  platform text NOT NULL,
  username text NOT NULL,
  is_active boolean DEFAULT true,
  updated_at timestamptz DEFAULT now()
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_galleries_category ON galleries(category_id);
CREATE INDEX IF NOT EXISTS idx_photos_gallery ON photos(gallery_id);
CREATE INDEX IF NOT EXISTS idx_categories_slug ON categories(slug);

-- Enable RLS
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE galleries ENABLE ROW LEVEL SECURITY;
ALTER TABLE photos ENABLE ROW LEVEL SECURITY;
ALTER TABLE social_links ENABLE ROW LEVEL SECURITY;
ALTER TABLE stream_settings ENABLE ROW LEVEL SECURITY;

-- Public read policies
CREATE POLICY "Public can view categories"
  ON categories FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Public can view galleries"
  ON galleries FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Public can view photos"
  ON photos FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Public can view social links"
  ON social_links FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Public can view stream settings"
  ON stream_settings FOR SELECT
  TO anon, authenticated
  USING (true);

-- Insert initial categories
INSERT INTO categories (name, slug, description) VALUES
  ('Normales', 'normales', 'Fotografías normales y cotidianas'),
  ('Estudio', 'estudio', 'Sesiones profesionales de estudio'),
  ('Exhibición', 'exhibicion', 'Fotografías de exhibición artística'),
  ('Naturaleza', 'naturaleza', 'Fotografías en exteriores y naturaleza'),
  ('Emisiones', 'emisiones', 'Contenido de transmisiones en vivo')
ON CONFLICT (slug) DO NOTHING;