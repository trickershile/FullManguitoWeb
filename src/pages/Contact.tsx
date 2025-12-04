import { Container, Row, Col, Form, Button, Toast } from 'react-bootstrap'
import { useState } from 'react'

export default function Contact() {
  const [toastMsg, setToastMsg] = useState<string | null>(null)
  const [toastShow, setToastShow] = useState(false)
  const showToast = (msg: string) => {
    setToastMsg(msg)
    setToastShow(true)
  }
  return (
    <Container className="py-5">
      <Row>
        <Col md={8} className="mx-auto">
          <h1 className="mb-3 text-center">Contáctanos</h1>
          <p className="text-muted text-center">Déjanos tus datos y tu sugerencia. Más adelante enviaremos estos mensajes al administrador por correo o WhatsApp.</p>
          <form
            className="mt-3"
            onSubmit={(e) => {
              e.preventDefault()
              const form = e.currentTarget as HTMLFormElement
              const formData = new FormData(form)
              const name = String(formData.get('name') || '')
              const email = String(formData.get('email') || '')
              const phone = String(formData.get('phone') || '')
              const message = String(formData.get('message') || '')
              const prefer = String(formData.get('prefer') || 'email')
              const ADMIN_WHATSAPP = '51999999999'
              const ADMIN_EMAIL = 'admin@fullmanguito.com'
              if (prefer === 'whatsapp' && phone) {
                const text = encodeURIComponent(`Contacto de ${name}\nTel: ${phone}\nEmail: ${email}\nMensaje: ${message}`)
                window.open(`https://wa.me/${ADMIN_WHATSAPP}?text=${text}`, '_blank')
              } else {
                const subject = encodeURIComponent('Nuevo contacto desde FullManguito')
                const body = encodeURIComponent(`Nombre: ${name}\nEmail: ${email}\nTel: ${phone}\n\nMensaje:\n${message}`)
                window.open(`mailto:${ADMIN_EMAIL}?subject=${subject}&body=${body}`, '_blank')
              }
              showToast('Gracias, recibimos tu mensaje.')
              form.reset()
            }}
          >
            <Row className="g-3">
              <Col sm={6}>
                <Form.Group controlId="contact-name">
                  <Form.Label>Nombre</Form.Label>
                  <Form.Control name="name" type="text" required placeholder="Tu nombre" />
                </Form.Group>
              </Col>
              <Col sm={6}>
                <Form.Group controlId="contact-email">
                  <Form.Label>Email</Form.Label>
                  <Form.Control name="email" type="email" required placeholder="tucorreo@ejemplo.com" />
                </Form.Group>
              </Col>
              <Col sm={6}>
                <Form.Group controlId="contact-phone">
                  <Form.Label>Teléfono</Form.Label>
                  <Form.Control name="phone" type="tel" placeholder="WhatsApp (opcional)" />
                </Form.Group>
              </Col>
              <Col sm={6}>
                <Form.Group controlId="contact-prefer">
                  <Form.Label>Preferencia de envío</Form.Label>
                  <Form.Select name="prefer" defaultValue="email">
                    <option value="email">Correo</option>
                    <option value="whatsapp">WhatsApp</option>
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col xs={12}>
                <Form.Group controlId="contact-message">
                  <Form.Label>Sugerencia / Mensaje</Form.Label>
                  <Form.Control as="textarea" name="message" rows={4} required placeholder="Cuéntanos tu idea o pedido" />
                </Form.Group>
              </Col>
              <Col xs={12} className="text-end">
                <Button type="submit" variant="primary">Enviar</Button>
              </Col>
            </Row>
          </form>
        </Col>
      </Row>
      <div className="position-fixed bottom-0 end-0 p-3" style={{ zIndex: 1080 }}>
        <Toast onClose={() => setToastShow(false)} show={toastShow} delay={2000} autohide bg="light">
          <Toast.Header closeButton>
            <i className="bi bi-chat-dots me-2"></i>
            <strong className="me-auto">Contacto</strong>
            <small>Ahora</small>
          </Toast.Header>
          <Toast.Body>{toastMsg}</Toast.Body>
        </Toast>
      </div>
    </Container>
  )
}

