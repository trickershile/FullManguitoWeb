## 1. Product Overview
FullManguito es una tienda en línea especializada en frutas frescas que permite a los usuarios explorar, seleccionar y comprar productos de manera conveniente. La plataforma conecta clientes con una variedad de frutas frescas de alta calidad, facilitando el proceso de compra desde la selección hasta el pago.

El producto resuelve la necesidad de acceso conveniente a frutas frescas, permitiendo a los usuarios comprar desde casa con opciones de entrega y pago seguro.

## 2. Core Features

### 2.1 User Roles
| Role | Registration Method | Core Permissions |
|------|---------------------|------------------|
| Visitante | Sin registro | Navegar productos, agregar al carrito |
| Usuario Registrado | Email y contraseña | Comprar productos, guardar historial, gestionar perfil |

### 2.2 Feature Module
Nuestra tienda de frutas consiste en las siguientes páginas principales:
1. **Página de Inicio**: Presentación de ofertas destacadas y productos principales.
2. **Tienda**: Catálogo completo con filtros por tipo de fruta y búsqueda.
3. **Detalle de Producto**: Información detallada de cada fruta con imágenes y descripción.
4. **Carrito de Compras**: Vista completa del carrito antes de proceder al pago.
5. **Checkout**: Formulario de pago y envío para completar la compra.

### 2.3 Page Details
| Page Name | Module Name | Feature description |
|-----------|-------------|---------------------|
| Home Page | Hero Section | Mostrar ofertas destacadas con carrusel de imágenes y llamadas a la acción. |
| Home Page | Productos Destacados | Mostrar grid de frutas populares con precios y botón de agregar al carrito. |
| Shop Page | Filtros de Búsqueda | Permitir filtrar por categoría de fruta y ordenar por precio o nombre. |
| Shop Page | Grid de Productos | Mostrar catálogo completo con paginación y tarjetas de producto. |
| Product Page | Galería de Imágenes | Mostrar múltiples vistas de la fruta con zoom y descripción detallada. |
| Product Page | Selector de Cantidad | Permitir seleccionar cantidad antes de agregar al carrito. |
| Cart Page | Resumen de Compra | Mostrar lista de productos, cantidades, precios y total general. |
| Cart Page | Gestión de Items | Permitir modificar cantidades o eliminar productos del carrito. |
| Checkout Page | Formulario de Envío | Capturar dirección de entrega y datos del cliente. |
| Checkout Page | Formulario de Pago | Procesar información de pago de forma segura. |

## 3. Core Process
### Flujo de Usuario Regular
1. El usuario accede a la página de inicio y explora las ofertas destacadas
2. Navega al catálogo completo para ver todas las frutas disponibles
3. Selecciona una fruta específica para ver detalles e imágenes
4. Agrega productos al carrito desde cualquier página de productos
5. Revisa el carrito completo antes de proceder al pago
6. Completa el formulario de checkout con información de envío y pago
7. Recibe confirmación de pedido

### Flujo de Gestión del Carrito
1. El carrito se actualiza en tiempo real con cada adición/eliminación
2. Se mantiene persistente durante la sesión del usuario
3. Se puede acceder desde cualquier página mediante el ícono del carrito
4. El panel lateral muestra un resumen rápido sin salir de la página actual

```mermaid
graph TD
  A[Home Page] --> B[Shop Page]
  B --> C[Product Page]
  C --> D[Cart Offcanvas]
  D --> E[Cart Page]
  E --> F[Checkout Page]
  A --> C
  B --> D
```

## 4. User Interface Design

### 4.1 Design Style
- **Colores Primarios**: Verde fresco (#28a745) representando frescura de frutas
- **Colores Secundarios**: Naranja vibrante (#fd7e14) para acentos y CTAs
- **Estilo de Botones**: Botones redondeados con sombra sutil para profundidad
- **Tipografía**: Fuente sans-serif moderna (Bootstrap default) con jerarquía clara
- **Diseño de Layout**: Basado en tarjetas (card-based) con grid responsivo
- **Iconos**: Utilizar Bootstrap Icons con estilo consistente y colores de marca

### 4.2 Page Design Overview
| Page Name | Module Name | UI Elements |
|-----------|-------------|-------------|
| Home Page | Hero Section | Carrusel Bootstrap con imágenes de frutas, overlay de texto con CTAs prominentes. |
| Home Page | Productos Destacados | Grid de 3 columnas en desktop, tarjetas con imagen, nombre, precio y botón de agregar. |
| Shop Page | Filtros | Barra lateral con checkboxes de categoría y dropdown de ordenamiento. |
| Shop Page | Product Grid | Layout de 4 columnas, tarjetas con hover effect y badge de disponibilidad. |
| Product Page | Galería | Carousel de imágenes con thumbnails, zoom hover effect. |
| Product Page | Info Producto | Título grande, precio destacado, selector de cantidad con stepper. |
| Cart Page | Items List | Tabla responsiva con imagen miniatura, nombre, cantidad editable, precio. |
| Cart Page | Resumen | Card sticky con subtotal, envío, total y botón de checkout. |
| Checkout Page | Formularios | Form dividido en secciones con validación en tiempo real y progress indicator. |

### 4.3 Responsiveness
El diseño es desktop-first con adaptación completa para tablets y móviles. Utiliza el sistema de grid de Bootstrap con breakpoints responsivos. Los elementos táctiles están optimizados con tamaños mínimos de 44px para áreas de clic en dispositivos móviles.