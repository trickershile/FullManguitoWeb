import { Container, Table, Button, Form, Row, Col, Alert } from 'react-bootstrap'
import { useCartStore } from '@/stores/cartStore'
import { useNavigate } from 'react-router-dom'
import { formatCLP } from '@/utils/currency'

export default function Cart() {
  const { items, updateQty, removeItem, total } = useCartStore()
  const navigate = useNavigate()
  const isEmpty = items.length === 0
  return (
    <Container className="py-5">
      <h1 className="mb-3">Carrito</h1>
      {isEmpty ? (
        <Alert variant="info">Tu carrito está vacío.</Alert>
      ) : (
        <>
          <Table responsive hover className="mb-4">
            <thead className="table-light">
              <tr>
                <th>Producto</th>
                <th>Precio</th>
                <th>Cantidad</th>
                <th>Subtotal</th>
                <th>
                  <span className="visually-hidden">Acciones</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {items.map(i => (
                <tr key={i.product_id}>
                  <td className="d-flex align-items-center gap-2">
                    {i.image_url && (<img src={i.image_url} alt={i.name} style={{ width: 48, height: 48, objectFit: 'cover', borderRadius: 6 }} />)}
                    {i.name}
                  </td>
                  <td>{formatCLP(i.price)}</td>
                  <td style={{ maxWidth: 120 }}>
                    <Form.Control type="number" min={1} value={i.qty} onChange={e => updateQty(i.product_id, Number(e.target.value))} />
                  </td>
                  <td>{formatCLP(i.price * i.qty)}</td>
                  <td>
                    <Button variant="outline-danger" size="sm" onClick={() => removeItem(i.product_id)}>Eliminar</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>

          <Row className="align-items-center">
            <Col md={6} className="text-muted">Total: <strong>{formatCLP(total())}</strong></Col>
            <Col md={6} className="text-end">
              <Button variant="primary" onClick={() => navigate('/checkout')}>Proceder al pago</Button>
            </Col>
          </Row>
        </>
      )}
    </Container>
  )
}
