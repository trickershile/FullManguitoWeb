## 1. Architecture design

```mermaid
graph TD
  A[User Browser] --> B[React Frontend Application]
  B --> C[Supabase SDK]
  C --> D[Supabase Auth]
  C --> E[Supabase Database]

  subgraph "Frontend Layer"
      B
  end

  subgraph "Service Layer (Provided by Supabase)"
      D
      E
  end
```

## 2. Technology Description
- Frontend: React@18 + tailwindcss@3 + vite
- Initialization Tool: vite-init
- Backend: Supabase (Auth + Database)

## 3. Route definitions
| Route | Purpose |
|-------|---------|
| /login | Página de autenticación para clientes |
| /perfil | Perfil del cliente con datos personales |
| /pedidos | Historial de pedidos del cliente |
| /pedidos/:id | Detalles de un pedido específico |

## 4. API definitions
### 4.1 Core API

Autenticación de cliente
```
POST /api/auth/login
```

Request:
| Param Name| Param Type  | isRequired  | Description |
|-----------|-------------|-------------|-------------|
| email     | string      | true        | Email del cliente |
| password  | string      | true        | Contraseña del cliente |

Response:
| Param Name| Param Type  | Description |
|-----------|-------------|-------------|
| user      | object      | Datos del usuario autenticado |
| session   | object      | Token de sesión |

## 5. Server architecture diagram
No aplica - Arquitectura serverless con Supabase

## 6. Data model

### 6.1 Data model definition
```mermaid
erDiagram
  CUSTOMERS ||--o{ ORDERS : places
  ORDERS ||--o{ ORDER_ITEMS : contains
  PRODUCTS ||--o{ ORDER_ITEMS : included

  CUSTOMERS {
      uuid id PK
      string email UK
      string password_hash
      string name
      string phone
      string address
      timestamp created_at
      timestamp updated_at
  }
  ORDERS {
      uuid id PK
      uuid customer_id FK
      string order_number UK
      decimal total_amount
      string status
      timestamp order_date
      timestamp delivery_date
  }
  ORDER_ITEMS {
      uuid id PK
      uuid order_id FK
      uuid product_id FK
      integer quantity
      decimal unit_price
  }
  PRODUCTS {
      uuid id PK
      string name
      string description
      decimal price
      boolean active
  }
```

### 6.2 Data Definition Language

Tabla de clientes (customers)
```sql
-- create table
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

-- create index
CREATE INDEX idx_customers_email ON customers(email);

-- grant permissions
GRANT SELECT ON customers TO anon;
GRANT ALL PRIVILEGES ON customers TO authenticated;
```

Tabla de pedidos (orders)
```sql
-- create table
CREATE TABLE orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id UUID REFERENCES customers(id),
    order_number VARCHAR(50) UNIQUE NOT NULL,
    total_amount DECIMAL(10,2) NOT NULL,
    status VARCHAR(50) DEFAULT 'pending',
    order_date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    delivery_date TIMESTAMP WITH TIME ZONE
);

-- create index
CREATE INDEX idx_orders_customer_id ON orders(customer_id);
CREATE INDEX idx_orders_order_date ON orders(order_date DESC);

-- grant permissions
GRANT SELECT ON orders TO anon;
GRANT ALL PRIVILEGES ON orders TO authenticated;
```

Tabla de items de pedido (order_items)
```sql
-- create table
CREATE TABLE order_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_id UUID REFERENCES orders(id),
    product_id UUID REFERENCES products(id),
    quantity INTEGER NOT NULL CHECK (quantity > 0),
    unit_price DECIMAL(10,2) NOT NULL
);

-- create index
CREATE INDEX idx_order_items_order_id ON order_items(order_id);

-- grant permissions
GRANT SELECT ON order_items TO anon;
GRANT ALL PRIVILEGES ON order_items TO authenticated;
```

Políticas de seguridad RLS
```sql
-- Customers solo pueden ver y editar su propio perfil
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own profile" ON customers FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON customers FOR UPDATE USING (auth.uid() = id);

-- Customers solo pueden ver sus propios pedidos
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own orders" ON orders FOR SELECT USING (auth.uid() = customer_id);

-- Customers pueden ver items de sus pedidos
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view order items" ON order_items FOR SELECT USING (
  EXISTS (
    SELECT 1 FROM orders 
    WHERE orders.id = order_items.order_id 
    AND orders.customer_id = auth.uid()
  )
);
```