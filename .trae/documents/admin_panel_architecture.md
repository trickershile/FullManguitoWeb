## 1. Architecture design

```mermaid
graph TD
  A[User Browser] --> B[React Frontend Application]
  B --> C[Supabase SDK]
  C --> D[Supabase Auth Service]
  C --> E[Supabase Database]
  C --> F[Supabase Storage]

  subgraph "Frontend Layer"
    B
  end

  subgraph "Service Layer (Provided by Supabase)"
    D
    E
    F
  end
```

## 2. Technology Description
- Frontend: React@18 + tailwindcss@3 + vite
- Initialization Tool: vite-init
- Backend: Supabase (BaaS)
- Database: PostgreSQL (via Supabase)
- Authentication: Supabase Auth
- File Storage: Supabase Storage

## 3. Route definitions
| Route | Purpose |
|-------|---------|
| /admin/login | Página de login para administradores |
| /admin/dashboard | Dashboard principal con métricas y resúmenes |
| /admin/orders | Gestión de pedidos con lista y detalles |
| /admin/orders/:id | Detalles específicos de un pedido |
| /admin/products | Catálogo y gestión de productos |
| /admin/products/new | Formulario para crear nuevo producto |
| /admin/products/:id/edit | Formulario para editar producto existente |
| /admin/users | Lista y gestión de usuarios del sistema |
| /admin/users/:id/edit | Edición de usuario específico |
| /admin/settings | Configuración del sistema y preferencias |

## 4. API definitions

### 4.1 Authentication APIs
```
POST /auth/v1/token
```
Request:
| Param Name | Param Type | isRequired | Description |
|------------|------------|------------|-------------|
| email | string | true | Email del administrador |
| password | string | true | Contraseña del administrador |

### 4.2 Orders Management APIs
```
GET /rest/v1/orders
```
Query Parameters:
| Param Name | Param Type | isRequired | Description |
|------------|------------|------------|-------------|
| status | string | false | Filtrar por estado del pedido |
| date_from | string | false | Fecha inicial (ISO 8601) |
| date_to | string | false | Fecha final (ISO 8601) |
| page | number | false | Número de página para paginación |
| limit | number | false | Cantidad de resultados por página |

```
PATCH /rest/v1/orders/:id
```
Request:
| Param Name | Param Type | isRequired | Description |
|------------|------------|------------|-------------|
| status | string | true | Nuevo estado del pedido |
| comments | string | false | Comentarios sobre el cambio |

### 4.3 Products Management APIs
```
GET /rest/v1/products
```
Query Parameters:
| Param Name | Param Type | isRequired | Description |
|------------|------------|------------|-------------|
| category | string | false | Filtrar por categoría |
| search | string | false | Búsqueda por nombre |
| low_stock | boolean | false | Mostrar solo productos con stock bajo |

```
POST /rest/v1/products
```
Request:
| Param Name | Param Type | isRequired | Description |
|------------|------------|------------|-------------|
| name | string | true | Nombre del producto |
| description | string | true | Descripción del producto |
| price | number | true | Precio unitario |
| category | string | true | Categoría del producto |
| stock | number | true | Cantidad en inventario |
| image_url | string | false | URL de la imagen del producto |

### 4.4 Users Management APIs
```
GET /rest/v1/users
```
Query Parameters:
| Param Name | Param Type | isRequired | Description |
|------------|------------|------------|-------------|
| role | string | false | Filtrar por rol de usuario |
| search | string | false | Búsqueda por nombre o email |
| status | string | false | Filtrar por estado activo/inactivo |

```
PATCH /rest/v1/users/:id/role
```
Request:
| Param Name | Param Type | isRequired | Description |
|------------|------------|------------|-------------|
| role | string | true | Nuevo rol del usuario |

## 5. Server architecture diagram
```mermaid
graph TD
  A[Client / Frontend] --> B[Supabase Client SDK]
  B --> C{Supabase Services}
  C --> D[Auth Service]
  C --> E[Database Service]
  C --> F[Storage Service]
  
  D --> G[PostgreSQL Users Table]
  E --> H[PostgreSQL Business Tables]
  F --> I[Object Storage]
  
  subgraph "Client Side"
    A
    B
  end
  
  subgraph "Supabase Infrastructure"
    C
    D
    E
    F
  end
  
  subgraph "Data Layer"
    G
    H
    I
  end
```

## 6. Data model

### 6.1 Data model definition
```mermaid
erDiagram
  USERS ||--o{ ORDERS : places
  USERS ||--o{ PRODUCTS : manages
  ORDERS ||--o{ ORDER_ITEMS : contains
  PRODUCTS ||--o{ ORDER_ITEMS : included_in
  USERS ||--o{ USER_ROLES : has_role

  USERS {
    uuid id PK
    string email UK
    string password_hash
    string name
    string role
    boolean is_active
    timestamp created_at
    timestamp updated_at
  }
  
  ORDERS {
    uuid id PK
    uuid user_id FK
    string order_number UK
    string status
    decimal total_amount
    json customer_info
    timestamp order_date
    timestamp updated_at
  }
  
  ORDER_ITEMS {
    uuid id PK
    uuid order_id FK
    uuid product_id FK
    integer quantity
    decimal unit_price
    decimal subtotal
  }
  
  PRODUCTS {
    uuid id PK
    string name
    string description
    string category
    decimal price
    integer stock
    string image_url
    boolean is_active
    uuid created_by FK
    timestamp created_at
    timestamp updated_at
  }
  
  USER_ROLES {
    uuid id PK
    string role_name UK
    json permissions
    string description
    boolean is_active
  }
```

### 6.2 Data Definition Language

Tabla de Usuarios (users)
```sql
-- crear tabla
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  name VARCHAR(100) NOT NULL,
  role VARCHAR(50) DEFAULT 'viewer' CHECK (role IN ('admin', 'manager', 'viewer')),
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- crear índices
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_users_active ON users(is_active);
```

Tabla de Pedidos (orders)
```sql
-- crear tabla
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  order_number VARCHAR(20) UNIQUE NOT NULL,
  status VARCHAR(50) DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'shipped', 'delivered', 'cancelled')),
  total_amount DECIMAL(10,2) NOT NULL,
  customer_info JSONB,
  order_date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- crear índices
CREATE INDEX idx_orders_user_id ON orders(user_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_date ON orders(order_date DESC);
```

Tabla de Productos (products)
```sql
-- crear tabla
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(200) NOT NULL,
  description TEXT,
  category VARCHAR(100) NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  stock INTEGER DEFAULT 0,
  image_url VARCHAR(500),
  is_active BOOLEAN DEFAULT true,
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- crear índices
CREATE INDEX idx_products_category ON products(category);
CREATE INDEX idx_products_active ON products(is_active);
CREATE INDEX idx_products_stock ON products(stock);
```

Tabla de Items de Pedido (order_items)
```sql
-- crear tabla
CREATE TABLE order_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID REFERENCES orders(id),
  product_id UUID REFERENCES products(id),
  quantity INTEGER NOT NULL,
  unit_price DECIMAL(10,2) NOT NULL,
  subtotal DECIMAL(10,2) NOT NULL
);

-- crear índices
CREATE INDEX idx_order_items_order_id ON order_items(order_id);
CREATE INDEX idx_order_items_product_id ON order_items(product_id);
```

-- Políticas de seguridad Supabase
```sql
-- Permisos básicos para rol anon (lectura limitada)
GRANT SELECT ON products TO anon;

-- Permisos completos para rol authenticated (admin/manager)
GRANT ALL PRIVILEGES ON users TO authenticated;
GRANT ALL PRIVILEGES ON orders TO authenticated;
GRANT ALL PRIVILEGES ON products TO authenticated;
GRANT ALL PRIVILEGES ON order_items TO authenticated;

-- Política RLS para orders (solo usuarios autenticados pueden ver todos los pedidos)
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Authenticated users can view all orders" ON orders
  FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can modify orders" ON orders
  FOR ALL USING (auth.role() = 'authenticated');
```