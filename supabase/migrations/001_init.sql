-- Core tables (idempotent)
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  name VARCHAR(100) NOT NULL,
  role VARCHAR(50) DEFAULT 'viewer' CHECK (role IN ('admin','manager','viewer')),
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(200) NOT NULL,
  description TEXT,
  category VARCHAR(100) NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  stock INTEGER DEFAULT 0,
  image_url VARCHAR(500),
  is_active BOOLEAN DEFAULT true,
  created_by UUID,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  order_number VARCHAR(20) UNIQUE NOT NULL,
  status VARCHAR(50) DEFAULT 'pending' CHECK (status IN ('pending','processing','shipped','delivered','cancelled')),
  total_amount DECIMAL(10,2) NOT NULL,
  customer_info JSONB,
  order_date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Disable RLS for demo (enable and add policies for production)
ALTER TABLE users DISABLE ROW LEVEL SECURITY;
ALTER TABLE products DISABLE ROW LEVEL SECURITY;
ALTER TABLE orders DISABLE ROW LEVEL SECURITY;

-- Seed users (idempotent)
INSERT INTO users (email, password_hash, name, role)
VALUES
  ('admin@example.com','admin123','Administrador','admin'),
  ('manager@example.com','manager123','Gestor','manager'),
  ('viewer@example.com','viewer123','Cliente','viewer')
ON CONFLICT (email) DO NOTHING;

-- Seed products (idempotent)
INSERT INTO products (name, description, category, price, stock, image_url)
VALUES
  ('Mango','Mango fresco y dulce','Fruta',2.99,120,NULL),
  ('Manzana Roja','Manzana crujiente','Fruta',1.25,200,NULL),
  ('Plátano','Plátano maduro','Fruta',1.10,180,NULL),
  ('Fresas','Fresas frescas','Fruta',3.50,90,NULL)
ON CONFLICT DO NOTHING;

-- Seed orders (idempotent)
WITH viewer AS (SELECT id, name, email FROM users WHERE email='viewer@example.com')
INSERT INTO orders (user_id, order_number, status, total_amount, customer_info, order_date)
SELECT viewer.id, 'FM-0001', 'delivered', 15.80, jsonb_build_object('name', viewer.name, 'email', viewer.email), NOW() - INTERVAL '3 days'
FROM viewer
ON CONFLICT (order_number) DO NOTHING;

WITH viewer AS (SELECT id, name, email FROM users WHERE email='viewer@example.com')
INSERT INTO orders (user_id, order_number, status, total_amount, customer_info, order_date)
SELECT viewer.id, 'FM-0002', 'pending', 9.90, jsonb_build_object('name', viewer.name, 'email', viewer.email), NOW() - INTERVAL '1 days'
FROM viewer
ON CONFLICT (order_number) DO NOTHING;

