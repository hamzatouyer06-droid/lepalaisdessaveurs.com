-- Supabase / Postgres schema (simple)

CREATE TABLE users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE,
  name text,
  phone text,
  role text DEFAULT 'customer'
);

CREATE TABLE dishes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text,
  description text,
  price integer
);

CREATE TABLE menus (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  menu_date date,
  entree_id uuid REFERENCES dishes(id),
  plat1_id uuid REFERENCES dishes(id),
  plat2_id uuid REFERENCES dishes(id),
  dessert_id uuid REFERENCES dishes(id),
  published boolean DEFAULT false
);

CREATE TABLE orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name text,
  customer_phone text,
  total integer,
  payment_method text,
  status text DEFAULT 'reçu',
  created_at timestamptz DEFAULT now()
);

CREATE TABLE order_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid REFERENCES orders(id),
  dish_id uuid REFERENCES dishes(id),
  qty integer
);
