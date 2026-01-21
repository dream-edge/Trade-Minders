-- Trade Minders Ltd - Supabase Database Schema
-- Run this in the Supabase SQL Editor

-- Enable RLS
alter default privileges in schema public grant all on tables to postgres, anon, authenticated, service_role;

-- Categories Table
create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  description text,
  image_url text,
  created_at timestamptz default now()
);

-- Products Table
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  description text,
  price decimal(10,2) not null,
  compare_at_price decimal(10,2),
  category_id uuid references public.categories(id),
  images text[] default '{}',
  stock int default 0,
  rating decimal(2,1) default 0,
  review_count int default 0,
  featured boolean default false,
  created_at timestamptz default now()
);

-- Orders Table
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id),
  status text default 'pending' check (status in ('pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled', 'refunded')),
  subtotal decimal(10,2),
  shipping decimal(10,2),
  total decimal(10,2),
  shipping_address jsonb,
  billing_address jsonb,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Order Items Table
create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid references public.orders(id) on delete cascade,
  product_id uuid references public.products(id),
  quantity int not null,
  price decimal(10,2) not null,
  selected_variants jsonb
);

-- Wishlist Table
create table if not exists public.wishlist (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  product_id uuid references public.products(id) on delete cascade,
  created_at timestamptz default now(),
  unique(user_id, product_id)
);

-- User Profiles Table (extends auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  first_name text,
  last_name text,
  phone text,
  avatar_url text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Addresses Table
create table if not exists public.addresses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  label text,
  first_name text not null,
  last_name text not null,
  company text,
  address_line_1 text not null,
  address_line_2 text,
  city text not null,
  state text,
  postal_code text not null,
  country text not null default 'United Kingdom',
  phone text,
  is_default boolean default false,
  created_at timestamptz default now()
);

-- Reviews Table
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  product_id uuid references public.products(id) on delete cascade,
  user_id uuid references auth.users(id) on delete cascade,
  rating int not null check (rating >= 1 and rating <= 5),
  title text,
  content text,
  created_at timestamptz default now()
);

-- Enable Row Level Security
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.wishlist enable row level security;
alter table public.profiles enable row level security;
alter table public.addresses enable row level security;
alter table public.reviews enable row level security;

-- RLS Policies

-- Categories: Public read
create policy "Categories are viewable by everyone" on public.categories
  for select using (true);

-- Products: Public read
create policy "Products are viewable by everyone" on public.products
  for select using (true);

-- Orders: Users can only see their own orders
create policy "Users can view own orders" on public.orders
  for select using (auth.uid() = user_id);

create policy "Users can insert own orders" on public.orders
  for insert with check (auth.uid() = user_id);

-- Order Items: Users can see items from their orders
create policy "Users can view own order items" on public.order_items
  for select using (
    order_id in (select id from public.orders where user_id = auth.uid())
  );

-- Wishlist: Users can manage their own wishlist
create policy "Users can view own wishlist" on public.wishlist
  for select using (auth.uid() = user_id);

create policy "Users can add to own wishlist" on public.wishlist
  for insert with check (auth.uid() = user_id);

create policy "Users can remove from own wishlist" on public.wishlist
  for delete using (auth.uid() = user_id);

-- Profiles: Users can view and edit their own profile
create policy "Users can view own profile" on public.profiles
  for select using (auth.uid() = id);

create policy "Users can update own profile" on public.profiles
  for update using (auth.uid() = id);

-- Addresses: Users can manage their own addresses
create policy "Users can view own addresses" on public.addresses
  for select using (auth.uid() = user_id);

create policy "Users can insert own addresses" on public.addresses
  for insert with check (auth.uid() = user_id);

create policy "Users can update own addresses" on public.addresses
  for update using (auth.uid() = user_id);

create policy "Users can delete own addresses" on public.addresses
  for delete using (auth.uid() = user_id);

-- Reviews: Public read, authenticated write
create policy "Reviews are viewable by everyone" on public.reviews
  for select using (true);

create policy "Authenticated users can create reviews" on public.reviews
  for insert with check (auth.uid() = user_id);

-- Trigger to create profile on user signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id)
  values (new.id);
  return new;
end;
$$ language plpgsql security definer;

create or replace trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Seed Categories
insert into public.categories (name, slug, description, image_url) values
  ('Clothing', 'clothing', 'Premium apparel for every occasion', 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=500&fit=crop'),
  ('Footwear', 'footwear', 'Step into elegance', 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=500&fit=crop'),
  ('Jewelry', 'jewelry', 'Timeless pieces that shine', 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=500&fit=crop'),
  ('Furniture', 'furniture', 'Elevate your living space', 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=500&fit=crop'),
  ('Lighting', 'lighting', 'Illuminate with style', 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=500&fit=crop'),
  ('Watches', 'watches', 'Precision meets luxury', 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=500&fit=crop'),
  ('Carpets', 'carpets', 'Comfort underfoot', 'https://images.unsplash.com/photo-1600166898405-da9535204843?w=400&h=500&fit=crop')
on conflict (slug) do nothing;

-- Seed Sample Products
insert into public.products (name, slug, description, price, compare_at_price, category_id, images, stock, rating, review_count, featured) values
  ('Luxury Gold Watch', 'luxury-gold-watch', 'Elegant timepiece with 18k gold finish and Swiss movement', 299.99, 399.99, (select id from public.categories where slug = 'watches'), array['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop'], 15, 4.8, 124, true),
  ('Designer Leather Bag', 'designer-leather-bag', 'Premium Italian leather handbag with gold hardware', 189.99, null, (select id from public.categories where slug = 'clothing'), array['https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=400&fit=crop'], 8, 4.9, 89, true),
  ('Crystal Pendant Necklace', 'crystal-pendant-necklace', 'Stunning Swarovski crystal pendant on sterling silver chain', 79.99, 129.99, (select id from public.categories where slug = 'jewelry'), array['https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=400&fit=crop'], 25, 4.7, 156, true),
  ('Modern Floor Lamp', 'modern-floor-lamp', 'Contemporary LED floor lamp with adjustable brightness', 149.99, null, (select id from public.categories where slug = 'lighting'), array['https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=400&fit=crop'], 12, 4.6, 67, false),
  ('Premium Running Shoes', 'premium-running-shoes', 'High-performance athletic footwear with memory foam', 159.99, 199.99, (select id from public.categories where slug = 'footwear'), array['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop'], 30, 4.8, 234, true),
  ('Velvet Accent Chair', 'velvet-accent-chair', 'Luxurious velvet accent chair with gold legs', 349.99, null, (select id from public.categories where slug = 'furniture'), array['https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop'], 5, 4.9, 45, true),
  ('Silk Evening Dress', 'silk-evening-dress', 'Elegant silk evening dress with flowing silhouette', 249.99, 349.99, (select id from public.categories where slug = 'clothing'), array['https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=400&fit=crop'], 10, 4.7, 78, false),
  ('Diamond Stud Earrings', 'diamond-stud-earrings', '0.5 carat diamond studs set in 14k white gold', 599.99, 799.99, (select id from public.categories where slug = 'jewelry'), array['https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&h=400&fit=crop'], 20, 4.9, 112, true),
  ('Persian Hand-Knotted Rug', 'persian-hand-knotted-rug', 'Authentic hand-knotted Persian wool rug', 899.99, null, (select id from public.categories where slug = 'carpets'), array['https://images.unsplash.com/photo-1600166898405-da9535204843?w=400&h=400&fit=crop'], 3, 5.0, 28, false),
  ('Smart Pendant Light', 'smart-pendant-light', 'WiFi-enabled pendant light with color changing LEDs', 129.99, 179.99, (select id from public.categories where slug = 'lighting'), array['https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=400&h=400&fit=crop'], 18, 4.5, 92, false),
  ('Leather Chelsea Boots', 'leather-chelsea-boots', 'Classic leather Chelsea boots with elastic sides', 189.99, null, (select id from public.categories where slug = 'footwear'), array['https://images.unsplash.com/photo-1638247025967-b4e38f787b76?w=400&h=400&fit=crop'], 22, 4.8, 156, true),
  ('Chronograph Sport Watch', 'chronograph-sport-watch', 'Water-resistant chronograph with tachymeter bezel', 249.99, 349.99, (select id from public.categories where slug = 'watches'), array['https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=400&h=400&fit=crop'], 14, 4.6, 89, false)
on conflict (slug) do nothing;
