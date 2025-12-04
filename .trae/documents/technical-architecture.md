## 1. Architecture design

```mermaid
graph TD
    A[User Browser] --> B[React Frontend Application]
    B --> C[Axios HTTP Client]
    C --> D[Spring Boot Backend API]
    B --> E[Cart Context]
    B --> F[Auth Context]
    E --> G[Local Storage]
    F --> H[Session Storage]

    subgraph "Frontend Layer"
        B
        C
        E
        F
    end

    subgraph "Data Persistence"
        G
        H
    end

    subgraph "Backend Services"
        D
    end
```

## 2. Technology Description

- **Frontend**: React@18 + Bootstrap@5 + Axios
- **Initialization Tool**: vite-init
- **Backend**: Spring Boot (externo)
- **Estado Global**: React Context API
- **Estilos**: Bootstrap con customización SCSS
- **HTTP Client**: Axios para comunicación con backend

## 3. Route definitions

| Route | Purpose |
|-------|---------|
| / | Home page, muestra ofertas destacadas y productos principales |
| /shop | Tienda completa con catálogo de frutas y filtros |
| /product/:id | Detalle de producto individual con galería de imágenes |
| /cart | Vista completa del carrito con gestión de items |
| /checkout | Formulario de pago y envío para completar la compra |

## 4. API definitions

### 4.1 Productos API

```
GET /api/products
```

Request Parameters:
| Param Name | Param Type | isRequired | Description |
|------------|-------------|-------------|-------------|
| category | string | false | Filtrar por categoría de fruta |
| sort | string | false | Ordenar por precio o nombre |
| page | number | false | Número de página para paginación |
| limit | number | false | Cantidad de productos por página |

Response:
```json
{
  "products": [
    {
      "id": 1,
      "name": "Manzana Roja",
      "price": 2.50,
      "category": "frutas",
      "image": "/images/manzana.jpg",
      "stock": 100,
      "description": "Manzanas frescas de temporada"
    }
  ],
  "total": 1,
  "page": 1,
  "pages": 1
}
```

### 4.2 Producto Individual API

```
GET /api/products/:id
```

Response:
```json
{
  "id": 1,
  "name": "Manzana Roja",
  "price": 2.50,
  "category": "frutas",
  "images": ["/images/manzana1.jpg", "/images/manzana2.jpg"],
  "stock": 100,
  "description": "Manzanas frescas de temporada",
  "nutritional_info": "Rica en fibra y vitamina C"
}
```

### 4.3 Orden API

```
POST /api/orders
```

Request:
```json
{
  "items": [
    {
      "productId": 1,
      "quantity": 3,
      "price": 2.50
    }
  ],
  "shippingAddress": {
    "street": "Calle Principal 123",
    "city": "Ciudad",
    "postalCode": "12345"
  },
  "paymentInfo": {
    "method": "card",
    "cardNumber": "****1234"
  }
}
```

## 5. Component Architecture

```mermaid
graph TD
    A[App.jsx] --> B[MainLayout.jsx]
    B --> C[Navigation.jsx]
    B --> D[Pages]
    B --> E[Footer.jsx]
    
    D --> F[HomePage.jsx]
    D --> G[ShopPage.jsx]
    D --> H[ProductPage.jsx]
    D --> I[CartPage.jsx]
    D --> J[CheckoutPage.jsx]
    
    F --> K[ProductList.jsx]
    G --> K
    G --> L[ProductCard.jsx]
    
    I --> M[CartItem.jsx]
    I --> N[CartContext.jsx]
    
    H --> L
    H --> O[CartOffcanvas.jsx]
```

## 6. Estado Global

### 6.1 CartContext
Gestiona el estado del carrito de compras:
- `cartItems`: Array de productos en el carrito
- `addToCart(product, quantity)`: Agrega producto al carrito
- `removeFromCart(productId)`: Elimina producto del carrito
- `updateQuantity(productId, quantity)`: Actualiza cantidad
- `clearCart()`: Vacía el carrito completamente
- `getTotalPrice()`: Calcula el total del carrito

### 6.2 AuthContext
Maneja la autenticación del usuario:
- `user`: Información del usuario actual
- `login(credentials)`: Inicia sesión del usuario
- `logout()`: Cierra sesión
- `isAuthenticated`: Estado de autenticación

## 7. Estructura de Archivos

```
src/
├── assets/
│   ├── images/             # Fotos de frutas optimizadas
│   └── styles/
│       └── custom.scss     # Customización Bootstrap
├── components/
│   ├── common/             # Componentes globales
│   │   ├── Navigation.jsx  # Navbar responsive
│   │   └── Footer.jsx      # Footer con información
│   ├── product/            # Componentes de productos
│   │   ├── ProductCard.jsx # Tarjeta individual
│   │   └── ProductList.jsx # Grid de productos
│   ├── cart/               # Componentes del carrito
│   │   ├── CartOffcanvas.jsx # Panel lateral
│   │   └── CartItem.jsx    # Item individual
│   └── ui/                 # Componentes UI
│       └── Loading.jsx     # Spinner de carga
├── context/
│   ├── CartContext.jsx     # Estado del carrito
│   └── AuthContext.jsx     # Estado de autenticación
├── hooks/
│   └── useCart.js          # Hook personalizado
├── layouts/
│   └── MainLayout.jsx      # Layout principal
├── pages/
│   ├── HomePage.jsx        # Landing page
│   ├── ShopPage.jsx        # Catálogo completo
│   ├── ProductPage.jsx     # Detalle de producto
│   ├── CartPage.jsx        # Vista del carrito
│   └── CheckoutPage.jsx    # Formulario de pago
├── services/
│   └── api.js              # Configuración Axios
├── App.jsx                 # Enrutamiento principal
└── main.jsx                # Punto de entrada
```

## 8. Configuración de Bootstrap

### 8.1 Customización SCSS
```scss
// custom.scss
$primary: #28a745;    // Verde fresco
$secondary: #fd7e14;  // Naranja vibrante
$success: #20c997;
$info: #0dcaf0;
$warning: #ffc107;
$danger: #dc3545;

$theme-colors: (
  "primary": $primary,
  "secondary": $secondary,
  "success": $success,
  "info": $info,
  "warning": $warning,
  "danger": $danger
);

@import "~bootstrap/scss/bootstrap";
```

### 8.2 Configuración de Axios
```javascript
// services/api.js
import axios from 'axios';

const API_BASE_URL = process.env.VITE_API_URL || 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para manejo de errores
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);

export default api;
```