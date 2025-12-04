-- Tabla de clientes (customers)
CREATE TABLE customers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    name VARCHAR(100) NOT NULL,
    phone VARCHAR(20),
    address TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- crear índice
CREATE INDEX idx_customers_email ON customers(email);

-- Tabla de pedidos (orders)
CREATE TABLE customer_orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id UUID REFERENCES customers(id),
    order_number VARCHAR(50) UNIQUE NOT NULL,
    total_amount DECIMAL(10,2) NOT NULL,
    status VARCHAR(50) DEFAULT 'pending',
    order_date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    delivery_date TIMESTAMP WITH TIME ZONE
);

-- crear índice
CREATE INDEX idx_customer_orders_customer_id ON customer_orders(customer_id);
CREATE INDEX idx_customer_orders_order_date ON customer_orders(order_date DESC);

-- Tabla de items de pedido (order_items)
CREATE TABLE customer_order_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_id UUID REFERENCES customer_orders(id),
    product_id UUID,
    quantity INTEGER NOT NULL CHECK (quantity > 0),
    unit_price DECIMAL(10,2) NOT NULL
);

-- crear índice
CREATE INDEX idx_customer_order_items_order_id ON customer_order_items(order_id);

-- Políticas de seguridad Supabase
GRANT SELECT ON customers TO anon;
GRANT ALL PRIVILEGES ON customers TO authenticated;
GRANT SELECT ON customer_orders TO anon;
GRANT ALL PRIVILEGES ON customer_orders TO authenticated;
GRANT SELECT ON customer_order_items TO anon;
GRANT ALL PRIVILEGES ON customer_order_items TO authenticated;

-- Políticas de seguridad RLS
-- Customers solo pueden ver y editar su propio perfil
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own profile" ON customers FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON customers FOR UPDATE USING (auth.uid() = id);

-- Customers solo pueden ver sus propios pedidos
ALTER TABLE customer_orders ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own orders" ON customer_orders FOR SELECT USING (auth.uid() = customer_id);

-- Customers pueden ver items de sus pedidos
ALTER TABLE customer_order_items ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view order items" ON customer_order_items FOR SELECT USING (
  EXISTS (
    SELECT 1 FROM customer_orders 
    WHERE customer_orders.id = customer_order_items.order_id 
    AND customer_orders.customer_id = auth.uid()
  )
);