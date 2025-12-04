import { useState } from 'react'
import { Container, Navbar, Nav, Button } from 'react-bootstrap'
import { Link, useLocation, Outlet } from 'react-router-dom'
import { 
  BarChart3, 
  ShoppingCart, 
  Package, 
  Users, 
  Settings, 
  Menu, 
  X,
  LogOut,
  Tag
} from 'lucide-react'
import { useAuthStore } from '../../stores/authStore'
import './AdminLayout.scss'

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()
  const { user, logout } = useAuthStore()

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen)

  const menuItems = [
    { path: '/admin/dashboard', label: 'Dashboard', icon: BarChart3 },
    { path: '/admin/orders', label: 'Pedidos', icon: ShoppingCart },
    { path: '/admin/products', label: 'Productos', icon: Package },
    { path: '/admin/offers', label: 'Ofertas', icon: Tag },
    { path: '/admin/users', label: 'Usuarios', icon: Users },
    { path: '/admin/settings', label: 'Configuración', icon: Settings },
  ]

  const handleLogout = async () => {
    try {
      await logout()
      window.location.href = '/admin/login'
    } catch (error) {
      console.error('Logout error:', error)
    }
  }

  return (
    <div className="d-flex min-vh-100 admin-layout">
      {/* Sidebar */}
      <div className={`admin-sidebar ${sidebarOpen ? 'd-block' : 'd-none'} d-md-block`} 
           style={{ width: '240px', minHeight: '100vh' }}>
        <div className="p-3 border-bottom border-secondary">
          <h5 className="mb-0 text-white">Panel Admin</h5>
          <small className="text-white-50">{user?.name}</small>
        </div>
        
        <Nav className="flex-column p-3">
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = location.pathname === item.path
            return (
              <Nav.Link
                key={item.path}
                as={Link}
                to={item.path}
                className={`d-flex align-items-center mb-2 nav-link ${isActive ? 'active' : ''}`}
                onClick={() => setSidebarOpen(false)}
              >
                <Icon size={18} className="me-2" />
                {item.label}
              </Nav.Link>
            )
          })}
        </Nav>

        <div className="p-3 mt-auto border-top border-secondary">
          <Button size="sm" className="w-100 btn-mango" onClick={handleLogout}>
            <LogOut size={16} className="me-2" />
            Cerrar Sesión
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-grow-1">
        {/* Top Navbar */}
        <Navbar expand="md" className="admin-topbar border-bottom shadow-sm">
          <Container fluid>
            <Button
              variant="light"
              size="sm"
              className="d-md-none"
              onClick={toggleSidebar}
            >
              {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </Button>
            
            <Navbar.Brand className="ms-2 ms-md-0 text-white">
              {menuItems.find(item => item.path === location.pathname)?.label || 'Dashboard'}
            </Navbar.Brand>

            <div className="d-flex align-items-center">
              <div className="d-none d-md-block text-end me-3 text-white">
                <div className="fw-semibold">{user?.name}</div>
                <small className="text-white-50">{user?.role}</small>
              </div>
            </div>
          </Container>
        </Navbar>

        {/* Page Content */}
        <Container fluid className="p-4">
          <Outlet />
        </Container>
      </div>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="d-md-none position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-50" 
          style={{ zIndex: 999 }}
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  )
}
