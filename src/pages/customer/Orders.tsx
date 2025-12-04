import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Badge, Button } from 'react-bootstrap';
import { useAuthStore } from '../../stores/authStore';
import { supabase, Order } from '../../lib/supabase';
import { useNavigate } from 'react-router-dom';
import { Package, Calendar, DollarSign, Eye } from 'lucide-react';
import CustomerLayout from '../../components/customer/CustomerLayout';
import { formatCLP } from '@/utils/currency';

const CustomerOrders: React.FC = () => {
  const { user, isAuthenticated } = useAuthStore();
  const navigate = useNavigate();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated || !user) {
      navigate('/login');
      return;
    }
    fetchOrders();
  }, [isAuthenticated, user, navigate]);

  const fetchOrders = async () => {
    try {
      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .eq('user_id', user?.id)
        .order('order_date', { ascending: false });

      if (error) throw error;
      setOrders(data || []);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      pending: { variant: 'warning', text: 'Pendiente' },
      processing: { variant: 'info', text: 'Procesando' },
      shipped: { variant: 'primary', text: 'Enviado' },
      delivered: { variant: 'success', text: 'Entregado' },
      cancelled: { variant: 'danger', text: 'Cancelado' }
    };
    
    const config = statusConfig[status as keyof typeof statusConfig] || { variant: 'secondary', text: status };
    return <Badge bg={config.variant}>{config.text}</Badge>;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatCurrency = (amount: number) => formatCLP(amount);

  if (loading) {
    return (
      <CustomerLayout>
        <Container className="py-5">
          <div className="text-center">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Cargando...</span>
            </div>
          </div>
        </Container>
      </CustomerLayout>
    );
  }

  return (
    <CustomerLayout>
      <Container className="py-4">
        <Row>
          <Col lg={12}>
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h2 className="h4 mb-0">
                <Package className="me-2" size={24} />
                Mis Pedidos
              </h2>
              <span className="text-muted">
                {orders.length} pedido{orders.length !== 1 ? 's' : ''}
              </span>
            </div>

            {orders.length === 0 ? (
              <Card className="text-center py-5">
                <Card.Body>
                  <Package size={48} className="text-muted mb-3" />
                  <h5 className="text-muted">No hay pedidos</h5>
                  <p className="text-muted mb-4">
                    Aún no has realizado ningún pedido.
                  </p>
                  <Button variant="primary" onClick={() => navigate('/')}>
                    Ir a la tienda
                  </Button>
                </Card.Body>
              </Card>
            ) : (
              <Row>
                {orders.map((order) => (
                  <Col lg={6} xl={4} key={order.id} className="mb-4">
                    <Card className="h-100 shadow-sm">
                      <Card.Header className="bg-light d-flex justify-content-between align-items-center">
                        <small className="text-muted font-monospace">
                          #{order.order_number}
                        </small>
                        {getStatusBadge(order.status)}
                      </Card.Header>
                      <Card.Body>
                        <div className="d-flex align-items-center mb-3">
                          <Calendar className="text-muted me-2" size={16} />
                          <span className="text-muted">
                            {formatDate(order.order_date)}
                          </span>
                        </div>
                        
                        <div className="d-flex align-items-center mb-3">
                          <DollarSign className="text-success me-2" size={16} />
                          <span className="fw-bold text-success">
                            {formatCurrency(order.total_amount)}
                          </span>
                        </div>

                        <div className="d-grid">
                          <Button
                            variant="outline-primary"
                            size="sm"
                            onClick={() => navigate(`/customer/orders/${order.id}`)}
                          >
                            <Eye size={16} className="me-1" />
                            Ver Detalles
                          </Button>
                        </div>
                      </Card.Body>
                    </Card>
                  </Col>
                ))}
              </Row>
            )}
          </Col>
        </Row>
      </Container>
    </CustomerLayout>
  );
};

export default CustomerOrders;
