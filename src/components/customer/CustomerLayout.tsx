import React, { useState } from 'react';
import { Navbar, Nav, Container, NavDropdown, Offcanvas, Button, Row, Col } from 'react-bootstrap';
import { useAuthStore } from '../../stores/authStore';
import { useNavigate, useLocation } from 'react-router-dom';
import { User, Package, ShoppingCart, LogOut, Menu, X } from 'lucide-react';

interface CustomerLayoutProps {
  children: React.ReactNode;
}

const CustomerLayout: React.FC<CustomerLayoutProps> = ({ children }) => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();
  const [showOffcanvas, setShowOffcanvas] = useState(false);

  const handleSignOut = async () => {
    await logout();
    navigate('/login');
  };

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const handleNavClick = (path: string) => {
    navigate(path);
    setShowOffcanvas(false);
  };

  const NavItems = () => (
    <>
      <Nav.Link
        onClick={() => handleNavClick('/customer/profile')}
        className={isActive('/customer/profile') ? 'active' : ''}
      >
        <User size={16} className="me-2" />
        Perfil
      </Nav.Link>
      <Nav.Link
        onClick={() => handleNavClick('/customer/orders')}
        className={isActive('/customer/orders') ? 'active' : ''}
      >
        <Package size={16} className="me-2" />
        Mis Pedidos
      </Nav.Link>
      <Nav.Link
        onClick={() => handleNavClick('/customer/cart')}
        className={isActive('/customer/cart') ? 'active' : ''}
      >
        <ShoppingCart size={16} className="me-2" />
        Carrito
      </Nav.Link>
    </>
  );

  return (
    <div className="min-vh-100 bg-light">
      {/* Header */}
      <Navbar bg="white" expand="lg" className="shadow-sm border-bottom">
        <Container>
          <Navbar.Brand
            onClick={() => navigate('/')}
            style={{ cursor: 'pointer' }}
            className="fw-bold text-primary"
          >
            Tienda Online
          </Navbar.Brand>

          {/* Mobile menu button */}
          <Button
            variant="outline-primary"
            size="sm"
            className="d-lg-none"
            onClick={() => setShowOffcanvas(true)}
          >
            <Menu size={20} />
          </Button>

          {/* Desktop navigation */}
          <Navbar.Collapse className="d-none d-lg-block">
            <Nav className="ms-auto align-items-center">
              <NavItems />
              <NavDropdown
                title={
                  <div className="d-flex align-items-center">
                    <div
                      className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center me-2"
                      style={{ width: '32px', height: '32px', fontSize: '14px' }}
                    >
                      {(user?.name || 'U').charAt(0).toUpperCase()}
                    </div>
                    <span className="d-none d-xl-inline">{user?.name}</span>
                  </div>
                }
                align="end"
              >
                <NavDropdown.Item onClick={() => navigate('/customer/profile')}>
                  <User size={16} className="me-2" />
                  Mi Perfil
                </NavDropdown.Item>
                <NavDropdown.Divider />
                <NavDropdown.Item onClick={handleSignOut} className="text-danger">
                  <LogOut size={16} className="me-2" />
                  Cerrar Sesión
                </NavDropdown.Item>
              </NavDropdown>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Mobile Offcanvas Navigation */}
      <Offcanvas
        show={showOffcanvas}
        onHide={() => setShowOffcanvas(false)}
        placement="end"
        className="d-lg-none"
      >
        <Offcanvas.Header closeButton>
          <Offcanvas.Title className="fw-bold text-primary">Menú</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          <Nav className="flex-column">
            <NavItems />
            <hr />
            <div className="d-flex align-items-center mb-3">
              <div
                className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center me-3"
                style={{ width: '40px', height: '40px', fontSize: '16px' }}
              >
                {(user?.name || 'U').charAt(0).toUpperCase()}
              </div>
              <div>
                <div className="fw-semibold">{user?.name}</div>
                <small className="text-muted">{user?.email}</small>
              </div>
            </div>
            <Button
              variant="outline-danger"
              size="sm"
              onClick={handleSignOut}
              className="w-100"
            >
              <LogOut size={16} className="me-2" />
              Cerrar Sesión
            </Button>
          </Nav>
        </Offcanvas.Body>
      </Offcanvas>

      {/* Main Content */}
      <main className="py-4">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white border-top mt-auto py-4">
        <Container>
          <Row>
            <Col md={6} className="text-center text-md-start">
              <p className="text-muted mb-0">
                © 2024 Tienda Online. Todos los derechos reservados.
              </p>
            </Col>
            <Col md={6} className="text-center text-md-end">
              <p className="text-muted mb-0">
                ¿Necesitas ayuda? Contacta con nosotros
              </p>
            </Col>
          </Row>
        </Container>
      </footer>
    </div>
  );
};

export default CustomerLayout;
