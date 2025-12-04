import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Badge, Button, Table, Alert } from 'react-bootstrap';
import { useAuthStore } from '../../stores/authStore';
import { supabase, Order, OrderItem } from '../../lib/supabase';
import { useNavigate, useParams } from 'react-router-dom';
import { Package, Calendar, DollarSign, User, MapPin, ArrowLeft, Truck } from 'lucide-react';
import CustomerLayout from '../../components/customer/CustomerLayout';
import { formatCLP } from '@/utils/currency';

const CustomerOrderDetails: React.FC = () => {
  const { user, isAuthenticated } = useAuthStore();
  const navigate = useNavigate();
  const { orderId } = useParams<{ orderId: string }>();
  const [order, setOrder] = useState<(Order & { items: OrderItem[] }) | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isAuthenticated || !user) {
      navigate('/login');
      return;
    }
    if (orderId) {
      fetchOrderDetails();
    }
  }, [isAuthenticated, user, navigate, orderId]);

  const fetchOrderDetails = async () => {
    try {
      const { data: orderData, error: orderError } = await supabase
        .from('orders')
        .select('*')
        .eq('id', orderId)
        .eq('user_id', user?.id)
        .single();

      if (orderError) throw orderError;
      if (!orderData) throw new Error('Order not found');

      const { data: itemsData, error: itemsError } = await supabase
        .from('order_items')
        .select('*')
        .eq('order_id', orderId);

      if (itemsError) throw itemsError;

      setOrder({
        ...(orderData as Order),
        items: (itemsData as OrderItem[]) || []
      });
    } catch (error) {
      console.error('Error fetching order details:', error);
      setError(error instanceof Error ? error.message : 'Error loading order details');
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      pending: { variant: 'warning', text: 'Pendiente', icon: Package },
      processing: { variant: 'info', text: 'Procesando', icon: Package },
      shipped: { variant: 'primary', text: 'Enviado', icon: Truck },
      delivered: { variant: 'success', text: 'Entregado', icon: Package },
      cancelled: { variant: 'danger', text: 'Cancelado', icon: Package }
    };
    
    const config = statusConfig[status as keyof typeof statusConfig] || { variant: 'secondary', text: status, icon: Package };
    const Icon = config.icon;
    
    return (
      <Badge bg={config.variant} className="d-flex align-items-center">
        <Icon size={14} className="me-1" />
        {config.text}
      </Badge>
    );
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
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

  if (error || !order) {
    return (
      <CustomerLayout>
        <Container className="py-5">
          <Alert variant="danger" className="text-center">
            <Alert.Heading>Error</Alert.Heading>
            <p>{error || 'No se pudo cargar el pedido'}</p>
            <Button variant="outline-primary" onClick={() => navigate('/customer/orders')}>
              Volver a mis pedidos
            </Button>
          </Alert>
        </Container>
      </CustomerLayout>
    );
  }

  return (
    <CustomerLayout>
      <Container className="py-4">
        <Row>
          <Col lg={12}>
            <div className="d-flex align-items-center mb-4">
              <Button
                variant="outline-secondary"
                size="sm"
                onClick={() => navigate('/customer/orders')}
                className="me-3"
              >
                <ArrowLeft size={16} className="me-1" />
                Volver
              </Button>
              <h2 className="h4 mb-0">
                <Package className="me-2" size={24} />
                Detalles del Pedido
              </h2>
            </div>

            <Row>
              {/* Order Information */}
              <Col lg={8}>
                <Card className="mb-4">
                  <Card.Header className="bg-light">
                    <div className="d-flex justify-content-between align-items-center">
                      <h5 className="mb-0">
                        <small className="text-muted font-monospace me-2">
                          #{order.order_number}
                        </small>
                        Información del Pedido
                      </h5>
                      {getStatusBadge(order.status)}
                    </div>
                  </Card.Header>
                  <Card.Body>
                    <Row>
                      <Col md={6}>
                        <div className="d-flex align-items-center mb-3">
                          <Calendar className="text-muted me-2" size={16} />
                          <div>
                            <small className="text-muted d-block">Fecha de Pedido</small>
                            <span>{formatDate(order.order_date)}</span>
                          </div>
                        </div>
                      </Col>
                      <Col md={6}>
                        <div className="d-flex align-items-center mb-3">
                          <DollarSign className="text-success me-2" size={16} />
                          <div>
                            <small className="text-muted d-block">Total del Pedido</small>
                            <span className="fw-bold text-success">
                              {formatCurrency(order.total_amount)}
                            </span>
                          </div>
                        </div>
                      </Col>
                    </Row>

                    <div className="d-flex align-items-center">
                      <MapPin className="text-muted me-2" size={16} />
                      <div>
                        <small className="text-muted d-block">Dirección de Envío</small>
                        <span>{order.customer_info?.address || 'Sin dirección registrada'}</span>
                      </div>
                    </div>
                  </Card.Body>
                </Card>

                {/* Order Items */}
                <Card>
                  <Card.Header className="bg-light">
                    <h5 className="mb-0">Productos</h5>
                  </Card.Header>
                  <Card.Body className="p-0">
                    <Table responsive className="mb-0">
                      <thead className="table-light">
                        <tr>
                          <th>Producto</th>
                          <th className="text-center">Cantidad</th>
                          <th className="text-end">Precio Unitario</th>
                          <th className="text-end">Total</th>
                        </tr>
                      </thead>
                      <tbody>
                        {order.items.map((item) => (
                          <tr key={item.id}>
                            <td>
                              <div className="d-flex align-items-center">
                                <Package size={16} className="text-muted me-2" />
                                <span>{item.product_id || 'Producto'}</span>
                              </div>
                            </td>
                            <td className="text-center">
                              <Badge bg="secondary">{item.quantity}</Badge>
                            </td>
                            <td className="text-end">
                              {formatCurrency(item.unit_price)}
                            </td>
                            <td className="text-end fw-bold">
                              {formatCurrency(item.subtotal)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </Table>
                  </Card.Body>
                </Card>
              </Col>

              {/* Order Summary */}
              <Col lg={4}>
                <Card>
                  <Card.Header className="bg-light">
                    <h5 className="mb-0">Resumen del Pedido</h5>
                  </Card.Header>
                  <Card.Body>
                    <div className="d-flex justify-content-between mb-2">
                      <span>Subtotal:</span>
                      <span>{formatCurrency(order.items.reduce((sum, item) => sum + item.subtotal, 0))}</span>
                    </div>
                    <div className="d-flex justify-content-between mb-2">
                      <span>Envío:</span>
                      <span className="text-muted">Gratis</span>
                    </div>
                    <hr />
                    <div className="d-flex justify-content-between fw-bold">
                      <span>Total:</span>
                      <span className="text-success">{formatCurrency(order.total_amount)}</span>
                    </div>
                  </Card.Body>
                </Card>

                {/* Customer Information */}
                <Card className="mt-3">
                  <Card.Header className="bg-light">
                    <h6 className="mb-0">Información del Cliente</h6>
                  </Card.Header>
                  <Card.Body>
                    <div className="d-flex align-items-center mb-2">
                      <User size={16} className="text-muted me-2" />
                      <span>{user?.name}</span>
                    </div>
                    <div className="d-flex align-items-center">
                      <MapPin size={16} className="text-muted me-2" />
                      <span>{order.customer_info?.address || ''}</span>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          </Col>
        </Row>
      </Container>
    </CustomerLayout>
  );
};

export default CustomerOrderDetails;
