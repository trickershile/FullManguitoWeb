import { useEffect, useState } from 'react'
import { Container, Card, Table, Badge, Form, Button, Row, Col } from 'react-bootstrap'
import { supabase, Order } from '@/lib/supabase'
import { formatCLP } from '@/utils/currency'

const STATUS_LABEL: Record<Order['status'], string> = {
  pending: 'Pendiente',
  processing: 'Procesando',
  shipped: 'Enviado',
  delivered: 'Entregado',
  cancelled: 'Cancelado',
}

const STATUS_BADGE: Record<Order['status'], string> = {
  pending: 'warning',
  processing: 'info',
  shipped: 'primary',
  delivered: 'success',
  cancelled: 'danger',
}

export default function Orders() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [statusFilter, setStatusFilter] = useState<'' | Order['status']>('')
  const [search, setSearch] = useState('')

  const fetchOrders = async () => {
    setLoading(true)
    let query = supabase.from('orders').select('*').order('order_date', { ascending: false })
    if (statusFilter) query = query.eq('status', statusFilter)
    const { data } = await query
    setOrders(data || [])
    setLoading(false)
  }

  useEffect(() => {
    fetchOrders()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statusFilter])

  const updateStatus = async (orderId: string, next: Order['status']) => {
    await supabase.from('orders').update({ status: next }).eq('id', orderId)
    fetchOrders()
  }

  const filtered = orders.filter(o =>
    search ? (o.order_number?.toLowerCase().includes(search.toLowerCase()) || (o.customer_info?.name || '').toLowerCase().includes(search.toLowerCase())) : true
  )

  return (
    <Container fluid>
      <Row className="mb-3 g-2">
        <Col md={3}>
          <Form.Select value={statusFilter} onChange={e => setStatusFilter(e.target.value as Order['status'] | '')}>
            <option value="">Todos los estados</option>
            <option value="pending">Pendiente</option>
            <option value="processing">Procesando</option>
            <option value="shipped">Enviado</option>
            <option value="delivered">Entregado</option>
            <option value="cancelled">Cancelado</option>
          </Form.Select>
        </Col>
        <Col md={4}>
          <Form.Control placeholder="Buscar por #pedido o cliente" value={search} onChange={e => setSearch(e.target.value)} />
        </Col>
        <Col md={2}>
          <Button variant="outline-secondary" onClick={fetchOrders} disabled={loading}>{loading ? 'Cargando...' : 'Actualizar'}</Button>
        </Col>
      </Row>

      <Card className="border-0 shadow-sm">
        <Card.Header className="bg-transparent">
          <h5 className="mb-0">Gestión de Pedidos</h5>
        </Card.Header>
        <Card.Body className="p-0">
          <Table responsive hover className="mb-0">
            <thead className="table-light">
              <tr>
                <th># Pedido</th>
                <th>Cliente</th>
                <th>Monto</th>
                <th>Estado</th>
                <th>Fecha</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(order => (
                <tr key={order.id}>
                  <td>#{order.order_number}</td>
                  <td>{order.customer_info?.name || 'N/A'}</td>
                  <td>{formatCLP(Number(order.total_amount))}</td>
                  <td><Badge bg={STATUS_BADGE[order.status]}>{STATUS_LABEL[order.status]}</Badge></td>
                  <td>{new Date(order.order_date).toLocaleDateString('es-ES')}</td>
                  <td className="d-flex gap-2">
                    <Form.Select size="sm" value={order.status} onChange={e => updateStatus(order.id, e.target.value as Order['status'])}>
                      {Object.keys(STATUS_LABEL).map(s => (
                        <option key={s} value={s}>{STATUS_LABEL[s as Order['status']]}</option>
                      ))}
                    </Form.Select>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
          {filtered.length === 0 && (
            <div className="text-center py-4 text-muted">No hay pedidos</div>
          )}
        </Card.Body>
      </Card>
    </Container>
  )
}
