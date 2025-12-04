import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom"
import { useAuthStore } from "./stores/authStore"
import MainLayout from "@/layouts/MainLayout"
import Home from "@/pages/Home"
import Shop from "@/pages/Shop"
import Cart from "@/pages/Cart"
import Deliveries from "@/pages/Deliveries"
import Contact from "@/pages/Contact"
import ClientLogin from "@/pages/Login"
import AdminLogin from "@/pages/admin/Login"
import AdminLayout from "@/components/admin/AdminLayout"
import Dashboard from "@/pages/admin/Dashboard"
import Orders from "@/pages/admin/Orders"
import ProductsAdmin from "@/pages/admin/Products"
import UsersAdmin from "@/pages/admin/Users"
import Checkout from "@/pages/Checkout"
// Customer login uses existing ClientLogin
import CustomerProfile from "@/pages/customer/Profile"
import CustomerOrders from "@/pages/customer/Orders"
import CustomerOrderDetails from "@/pages/customer/OrderDetails"
import Favorites from "@/pages/Favorites"
import Offers from "@/pages/Offers"
import OffersAdmin from "@/pages/admin/Offers"

// Protected Route component
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAuthStore()
  
  if (isLoading) {
    return (
      <div className="min-vh-100 d-flex align-items-center justify-content-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Cargando...</span>
        </div>
      </div>
    )
  }
  
  return isAuthenticated ? <>{children}</> : <Navigate to="/admin/login" replace />
}

// Customer Protected Route component
function CustomerProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAuthStore()
  
  if (isLoading) {
    return (
      <div className="min-vh-100 d-flex align-items-center justify-content-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Cargando...</span>
        </div>
      </div>
    )
  }
  
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" replace />
}

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<MainLayout><Home /></MainLayout>} />
        <Route path="/shop" element={<MainLayout><Shop /></MainLayout>} />
        <Route path="/cart" element={<MainLayout><Cart /></MainLayout>} />
        <Route path="/checkout" element={<MainLayout><Checkout /></MainLayout>} />
        <Route path="/deliveries" element={<MainLayout><Deliveries /></MainLayout>} />
        <Route path="/contact" element={<MainLayout><Contact /></MainLayout>} />
        <Route path="/favorites" element={<CustomerProtectedRoute><MainLayout><Favorites /></MainLayout></CustomerProtectedRoute>} />
        <Route path="/login" element={<MainLayout><ClientLogin /></MainLayout>} />
        <Route path="/register" element={<MainLayout><div className="container py-5 text-center"><h1>Registrarse</h1><p>Próximamente</p></div></MainLayout>} />
        
        {/* Customer Routes */}
        <Route path="/customer/login" element={<MainLayout><ClientLogin /></MainLayout>} />
        <Route path="/customer/profile" element={<CustomerProtectedRoute><CustomerProfile /></CustomerProtectedRoute>} />
        <Route path="/customer/orders" element={<CustomerProtectedRoute><CustomerOrders /></CustomerProtectedRoute>} />
        <Route path="/customer/orders/:orderId" element={<CustomerProtectedRoute><CustomerOrderDetails /></CustomerProtectedRoute>} />
        
        {/* Admin Routes */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="/admin/*" element={<ProtectedRoute><AdminLayout /></ProtectedRoute>}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="orders" element={<Orders />} />
          <Route path="products" element={<ProductsAdmin />} />
          <Route path="offers" element={<OffersAdmin />} />
          <Route path="users" element={<UsersAdmin />} />
          <Route path="settings" element={<div className="container py-5"><h1>Configuración</h1><p>Próximamente</p></div>} />
        </Route>
      </Routes>
    </Router>
  )
}
