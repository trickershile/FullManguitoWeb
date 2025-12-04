## 1. Product Overview
Panel de administración integral para gestionar operaciones de negocio incluyendo pedidos, productos, usuarios y métricas principales. Permite control total sobre el catálogo de productos, seguimiento de pedidos y administración de usuarios desde una interfaz centralizada.

Diseñado para administradores del sistema que necesitan gestionar eficientemente el negocio con herramientas de análisis y control.

## 2. Core Features

### 2.1 User Roles
| Role | Registration Method | Core Permissions |
|------|---------------------|------------------|
| Admin | Manual creation by system | Full access to all modules (dashboard, orders, products, users, settings) |
| Manager | Admin invitation | Access to dashboard, orders, products (limited user management) |
| Viewer | Admin invitation | Read-only access to dashboard and reports |

### 2.2 Feature Module
Nuestro panel de administración consta de las siguientes páginas principales:
1. **Dashboard**: métricas principales, gráficos de ventas, resumen de pedidos recientes.
2. **Gestión de Pedidos**: lista de pedidos, detalles de pedido, actualización de estados.
3. **Gestión de Productos**: catálogo de productos, formulario de producto, gestión de inventario.
4. **Gestión de Usuarios**: lista de usuarios, roles y permisos, edición de perfiles.
5. **Configuración**: ajustes del sistema, preferencias del panel.

### 2.3 Page Details
| Page Name | Module Name | Feature description |
|-----------|-------------|---------------------|
| Dashboard | Métricas principales | Mostrar total de ventas, pedidos pendientes, usuarios activos y productos en stock bajo mínimo. Actualización en tiempo real. |
| Dashboard | Gráficos de ventas | Visualizar gráfico de líneas con ventas por mes y gráfico circular de ventas por categoría. Filtros por fecha. |
| Dashboard | Tabla pedidos recientes | Listar últimos 10 pedidos con estado, cliente, monto y fecha. Enlaces rápidos a detalles. |
| Gestión de Pedidos | Lista de pedidos | Tabla paginada con filtros por estado, fecha y cliente. Búsqueda por número de pedido. |
| Gestión de Pedidos | Detalles de pedido | Mostrar información completa del pedido, productos incluidos, datos del cliente e historial de cambios. |
| Gestión de Pedidos | Actualización de estado | Permitir cambiar estado del pedido (pendiente, procesando, enviado, entregado, cancelado) con comentarios. |
| Gestión de Productos | Catálogo de productos | Tabla con imagen, nombre, categoría, precio, stock y estado. Búsqueda y filtros por categoría. |
| Gestión de Productos | Formulario de producto | Crear/editar producto con nombre, descripción, precio, categoría, imagen y stock inicial. Validación de campos. |
| Gestión de Productos | Gestión de inventario | Ajustar stock manualmente, ver historial de cambios, alertas de stock bajo. |
| Gestión de Usuarios | Lista de usuarios | Tabla con nombre, email, rol, fecha de registro y estado. Búsqueda por nombre o email. |
| Gestión de Usuarios | Edición de usuario | Modificar nombre, email, rol y estado. Cambio de contraseña administrativa. |
| Gestión de Usuarios | Gestión de roles | Asignar/remover permisos por rol, crear nuevos roles personalizados. |

## 3. Core Process
### Flujo de Administrador
1. Login con credenciales de administrador
2. Acceso al dashboard principal con métricas y resúmenes
3. Navegación lateral para acceder a diferentes módulos
4. Gestión de pedidos: visualizar, filtrar y actualizar estados
5. Gestión de productos: mantener catálogo actualizado
6. Gestión de usuarios: administrar accesos y permisos

### Flujo de Manager
1. Login con credenciales de manager
2. Acceso limitado al dashboard y módulos autorizados
3. Gestión de pedidos y productos sin acceso a usuarios

```mermaid
graph TD
  A[Login] --> B{Verificar Rol}
  B -->|Admin| C[Dashboard Completo]
  B -->|Manager| D[Dashboard Limitado]
  B -->|Viewer| E[Dashboard Solo Lectura]
  C --> F[Navegación Lateral]
  D --> F
  F --> G[Gestión Pedidos]
  F --> H[Gestión Productos]
  F --> I[Gestión Usuarios]
  F --> J[Configuración]
  G --> K[Detalles Pedido]
  H --> L[Formulario Producto]
  I --> M[Edición Usuario]
```

## 4. User Interface Design

### 4.1 Design Style
- **Colores primarios**: Azul profesional (#2563EB) con acentos verdes (#10B981) para acciones positivas
- **Colores secundarios**: Grises neutros (#6B7280, #9CA3AF) para textos y bordes
- **Estilo de botones**: Bordes redondeados (8px), sombra sutil, hover effects
- **Tipografía**: Inter o system fonts, tamaños 14-16px para texto, 18-20px para títulos
- **Layout**: Sidebar fijo izquierdo (240px), contenido principal adaptable, diseño card-based
- **Iconos**: Estilo lineal consistente, uso de emojis para estados (✅ ❌ ⚠️)

### 4.2 Page Design Overview
| Page Name | Module Name | UI Elements |
|-----------|-------------|-------------|
| Dashboard | Métricas principales | Cards horizontales con iconos, números grandes, colores según tipo de métrica. Layout grid responsive. |
| Dashboard | Gráficos de ventas | Gráfico de líneas interactivo con tooltips, selector de rango de fechas. Altura 300px. |
| Gestión de Pedidos | Tabla de pedidos | Tabla con filas alternadas, badges de color para estados, acciones en columna derecha. Paginación inferior. |
| Gestión de Productos | Formulario de producto | Dos columnas en desktop: imagen e info básica izquierda, detalles derecha. Upload drag & drop para imágenes. |
| Gestión de Usuarios | Lista de usuarios | Avatar circular, badges de rol con colores distintivos, toggle switch para estado activo/inactivo. |

### 4.3 Responsiveness
- Diseño desktop-first optimizado para pantallas de 1280px y superiores
- Sidebar colapsable en tablets (768px-1024px)
- Menú hamburger en móviles (<768px) con navegación overlay
- Tablas horizontales scrollables en dispositivos pequeños
- Formularios en columna única en móviles