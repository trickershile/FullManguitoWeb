import { Container, Row, Col, Card, Form, Button, Alert, Toast } from 'react-bootstrap'
import { useState } from 'react'
import { useCartStore } from '@/stores/cartStore'
import { supabase, isUuid } from '@/lib/supabase'
import { formatCLP } from '@/utils/currency'
import { regionesChile } from '@/data/chile-regiones-comunas'
import { useNavigate } from 'react-router-dom'

export default function Checkout() {
  const { items, total, clear } = useCartStore()
  const navigate = useNavigate()
  const [toastShow, setToastShow] = useState(false)
  const [toastMsg, setToastMsg] = useState<string | null>(null)
  const subtotal = total()
  const iva = Number((subtotal * 0.19).toFixed(2))
  const totalConIva = Number((subtotal + iva).toFixed(2))

  const regiones = regionesChile.map(r => r.region)
  const comunasByRegion = Object.fromEntries(regionesChile.map(r => [r.region, r.comunas])) as Record<string, string[]>
  const defaultRegion = 'Región Metropolitana de Santiago'
  const [region, setRegion] = useState<string>(defaultRegion)
  const [comuna, setComuna] = useState<string>((comunasByRegion[defaultRegion] || [])[0] || '')

  const handleOrder = async (e: React.FormEvent) => {
    e.preventDefault()
    if (items.length === 0) return
    const form = e.currentTarget as HTMLFormElement
    const fd = new FormData(form)
    const customer = {
      name: String(fd.get('name') || ''),
      email: String(fd.get('email') || ''),
      phone: String(fd.get('phone') || ''),
      address: String(fd.get('address') || ''),
      region,
      comuna
    }
    const payment = String(fd.get('payment') || 'card')

    const order_number = `FM-${Date.now().toString().slice(-6)}`
    const { data: order, error: orderErr } = await supabase
      .from('orders')
      .insert([{ order_number, status: 'pending', total_amount: totalConIva, customer_info: customer }])
      .select('*')
      .maybeSingle()
    if (orderErr || !order) {
      alert(orderErr?.message || 'No se pudo crear la orden')
      return
    }
    const rows = items.map(i => ({ 
      order_id: order.id, 
      product_id: isUuid(i.product_id) ? i.product_id : null, 
      quantity: i.qty, 
      unit_price: i.price, 
      subtotal: i.price * i.qty 
    }))
    const { error: itemsErr } = await supabase.from('order_items').insert(rows)
    if (itemsErr) {
      alert(itemsErr.message)
      return
    }
    clear()
    setToastMsg(`Orden ${order_number} creada correctamente`)
    setToastShow(true)
    setTimeout(() => navigate('/'), 1500)
  }

  if (items.length === 0) return (
    <Container className="py-5"><Alert variant="info">Tu carrito está vacío.</Alert></Container>
  )

  return (
    <Container className="py-5">
      <Row>
        <Col md={7}>
          <Card className="border-0 shadow-sm mb-3">
            <Card.Header className="bg-transparent"><h5 className="mb-0">Información de envío</h5></Card.Header>
            <Card.Body>
              <Form onSubmit={handleOrder}>
                <Row className="g-3">
                  <Col md={6}><Form.Group><Form.Label>Nombre</Form.Label><Form.Control name="name" required /></Form.Group></Col>
                  <Col md={6}><Form.Group><Form.Label>Email</Form.Label><Form.Control type="email" name="email" required /></Form.Group></Col>
                  <Col md={6}><Form.Group><Form.Label>Teléfono</Form.Label><Form.Control name="phone" /></Form.Group></Col>
                  <Col md={6}><Form.Group><Form.Label>Dirección</Form.Label><Form.Control name="address" required /></Form.Group></Col>
                  <Col md={6}><Form.Group><Form.Label>Región</Form.Label><Form.Select value={region} onChange={e => { setRegion(e.target.value); const cs = comunasByRegion[e.target.value] || []; setComuna(cs[0] || '') }}>
                    {regiones.map(r => (<option key={r} value={r}>{r}</option>))}
                  </Form.Select></Form.Group></Col>
                  <Col md={6}><Form.Group><Form.Label>Comuna</Form.Label><Form.Select value={comuna} onChange={e => setComuna(e.target.value)}>
                    {(comunasByRegion[region] || []).map(c => (<option key={c} value={c}>{c}</option>))}
                  </Form.Select></Form.Group></Col>
                  <Col md={6}><Form.Group><Form.Label>Método de pago</Form.Label><Form.Select name="payment" defaultValue="card"><option value="card">Tarjeta</option><option value="transfer">Transferencia</option></Form.Select></Form.Group></Col>
                  <Col md={12} className="text-end"><Button type="submit" variant="primary">Confirmar pedido</Button></Col>
                </Row>
              </Form>
            </Card.Body>
          </Card>
        </Col>
        <Col md={5}>
          <Card className="border-0 shadow-sm">
            <Card.Header className="bg-transparent"><h5 className="mb-0">Resumen</h5></Card.Header>
            <Card.Body>
              <ul className="list-unstyled">
                {items.map(i => (
                  <li key={i.product_id} className="d-flex justify-content-between mb-2">
                    <span>{i.name} x {i.qty}</span>
                    <span>{formatCLP(i.price * i.qty)}</span>
                  </li>
                ))}
              </ul>
              <hr />
              <div className="d-flex justify-content-between">
                <span>Subtotal</span><span>{formatCLP(subtotal)}</span>
              </div>
              <div className="d-flex justify-content-between">
                <span>IVA (19%)</span><span>{formatCLP(iva)}</span>
              </div>
              <div className="d-flex justify-content-between fw-semibold mt-2">
                <span>Total</span><span>{formatCLP(totalConIva)}</span>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <div className="position-fixed bottom-0 end-0 p-3" style={{ zIndex: 1080 }}>
        <Toast onClose={() => setToastShow(false)} show={toastShow} delay={2000} autohide bg="light">
          <Toast.Header closeButton>
            <i className="bi bi-bag-check me-2"></i>
            <strong className="me-auto">Pedido</strong>
            <small>Ahora</small>
          </Toast.Header>
          <Toast.Body>{toastMsg}</Toast.Body>
        </Toast>
      </div>
    </Container>
  )
}
