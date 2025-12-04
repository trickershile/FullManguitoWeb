import { useState, useEffect } from 'react'
import { Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap'
import { useAuthStore } from '../../stores/authStore'
import { User, Mail, Edit3 } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import CustomerLayout from '../../components/customer/CustomerLayout'

export default function CustomerProfile() {
  const { user, isLoading, error } = useAuthStore()
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: ''
  })
  const [successMessage, setSuccessMessage] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name,
        email: user.email
      })
    }
  }, [user])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const { data, error: upError } = await import('../../lib/supabase').then(({ supabase }) =>
        supabase
          .from('users')
          .update({ name: formData.name, email: formData.email })
          .eq('id', user!.id)
          .select()
          .maybeSingle()
      )
      if (upError) throw upError
      if (!data) throw new Error('Error al actualizar perfil')
      setIsEditing(false)
      setSuccessMessage('Perfil actualizado correctamente')
      setTimeout(() => setSuccessMessage(''), 3000)
    } catch (error) {
      console.error('Update error:', error)
    }
  }

  if (!user) {
    return (
      <CustomerLayout>
        <Container className="py-5">
          <div className="text-center">
            <h3>No has iniciado sesión</h3>
            <p>Por favor, inicia sesión para ver tu perfil</p>
            <Button variant="primary" onClick={() => navigate('/login')}>
              Iniciar Sesión
            </Button>
          </div>
        </Container>
      </CustomerLayout>
    )
  }

  return (
    <CustomerLayout>
      <Container className="py-4">
        <Row>
          <Col lg={8} className="mx-auto">
            <Card className="border-0 shadow-sm">
              <Card.Header className="bg-transparent py-3">
                <div className="d-flex justify-content-between align-items-center">
                  <h5 className="mb-0">Información Personal</h5>
                  <Button
                    variant="outline-primary"
                    size="sm"
                    onClick={() => setIsEditing(!isEditing)}
                    disabled={isLoading}
                  >
                    <Edit3 size={16} className="me-1" />
                    {isEditing ? 'Cancelar' : 'Editar'}
                  </Button>
                </div>
              </Card.Header>
              <Card.Body className="p-4">
                {error && <Alert variant="danger">{error}</Alert>}
                {successMessage && <Alert variant="success">{successMessage}</Alert>}

                <Form onSubmit={handleSubmit}>
                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>
                          <User size={16} className="me-1" />
                          Nombre Completo
                        </Form.Label>
                        <Form.Control
                          type="text"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          disabled={!isEditing || isLoading}
                          required
                        />
                      </Form.Group>
                    </Col>

                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>
                          <Mail size={16} className="me-1" />
                          Correo Electrónico
                        </Form.Label>
                        <Form.Control
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          disabled={!isEditing || isLoading}
                          required
                        />
                      </Form.Group>
                    </Col>
                  </Row>

                  {isEditing && (
                    <div className="d-flex gap-2">
                      <Button type="submit" variant="primary" disabled={isLoading}>
                        {isLoading ? 'Guardando...' : 'Guardar Cambios'}
                      </Button>
                      <Button 
                        type="button" 
                        variant="outline-secondary" 
                        onClick={() => setIsEditing(false)}
                        disabled={isLoading}
                      >
                        Cancelar
                      </Button>
                    </div>
                  )}
                </Form>
              </Card.Body>
            </Card>

            {/* Account Settings */}
            <Card className="border-0 shadow-sm mt-4">
              <Card.Header className="bg-transparent py-3">
                <h5 className="mb-0">Configuración de Cuenta</h5>
              </Card.Header>
              <Card.Body className="p-4">
                <div className="d-flex flex-column gap-3">
                  <div className="d-flex justify-content-between align-items-center p-3 border rounded">
                    <div>
                      <h6 className="mb-1">Cambiar Contraseña</h6>
                      <small className="text-muted">Actualiza tu contraseña de acceso</small>
                    </div>
                    <Button variant="outline-primary" size="sm" disabled>
                      Cambiar
                    </Button>
                  </div>

                  <div className="d-flex justify-content-between align-items-center p-3 border rounded">
                    <div>
                      <h6 className="mb-1">Eliminar Cuenta</h6>
                      <small className="text-muted">Elimina permanentemente tu cuenta</small>
                    </div>
                    <Button variant="outline-danger" size="sm" disabled>
                      Eliminar
                    </Button>
                  </div>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </CustomerLayout>
  )
}
