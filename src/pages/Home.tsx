import { Container, Row, Col, Button, Carousel, Card, Modal, Form, Toast, Spinner } from 'react-bootstrap'
import { formatCLP } from '@/utils/currency'
import { useEffect, useState } from 'react'
import ProductCard from '@/components/product/ProductCard'
import './Home.scss'
import { supabase } from '@/lib/supabase'
import { useMemo } from 'react'

export default function Home() {
  const [quickProduct, setQuickProduct] = useState<null | { name: string; price: number; imageUrl: string }>(null)
  const [quickQty, setQuickQty] = useState(1)
  const [quickShow, setQuickShow] = useState(false)
  const [toastMsg, setToastMsg] = useState<string | null>(null)
  const [toastShow, setToastShow] = useState(false)
  const [offers, setOffers] = useState<any[]>([])
  const [offersLoading, setOffersLoading] = useState(true)
  const showToast = (msg: string) => {
    setToastMsg(msg)
    setToastShow(true)
  }
  useEffect(() => {
    const fetchOffers = async () => {
      setOffersLoading(true)
      const { data } = await supabase.from('products').select('*').eq('is_offer', true).order('updated_at', { ascending: false }).limit(6)
      setOffers(data || [])
      setOffersLoading(false)
    }
    fetchOffers()
  }, [])
  return (
    <div>
      {/* Navbar común se renderiza desde MainLayout */}

      {/* Hero Section */}
      <div id="hero" className="hero-section mb-5">
        <Container>
          <Row className="align-items-center min-vh-50">
          <Col lg={6} className="text-center text-lg-start">
            <h1 className="display-4 fw-bold mb-4 hero-title">Frutas Trozadas y Congeladas</h1>
            <p className="lead mb-4">
              Descubre nuestra selección de frutas de temporada: manzanas deliciosas, mangos jugosos,
              plátanos dulces y mucho más. Calidad garantizada, directo del huerto a tu mesa.
            </p>
            <Button variant="primary" size="lg" className="me-3" href="/offers">
              Ver Ofertas
            </Button>
            
          </Col>
          <Col lg={6} className="mt-4 mt-lg-0">
            <div className="text-center">
              <img
                src="https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=High%20detail%20fresh%20fruit%20assortment%20on%20a%20wooden%20table%20including%20mango%2C%20strawberries%2C%20bananas%2C%20apples%20with%20soft%20natural%20light%20and%20vivid%20colors%2C%20photorealistic&image_size=landscape_16_9"
                alt="Frutas Frescas"
                className="img-fluid rounded-3 shadow-lg"
              />
            </div>
          </Col>
        </Row>
        </Container>
      </div>

      {/* Features Section */}
      <Container id="features" className="mb-5">
        <h2 className="text-center mb-5">Por qué comprar en Full Manguito</h2>
        <Row className="g-4">
          <Col md={6} lg={4}>
            <Card className="h-100 border-0 shadow-sm bg-success-subtle features-card">
              <Card.Body className="text-center p-4">
                <div className="mb-3">
                  <i className="bi bi-emoji-smile fs-1 text-success">🍎</i>
                </div>
                <h5 className="card-title">Frescura Garantizada</h5>
                <p className="card-text">Seleccionamos las mejores frutas cada día para ti.</p>
              </Card.Body>
            </Card>
          </Col>
          <Col md={6} lg={4}>
            <Card className="h-100 border-0 shadow-sm bg-success-subtle features-card">
              <Card.Body className="text-center p-4">
                <div className="mb-3">
                  <i className="bi bi-bag fs-1 text-warning">🥭</i>
                </div>
                <h5 className="card-title">Variedad de Temporada</h5>
                <p className="card-text">Encuentra mangos, fresas, manzanas, plátanos y más.</p>
              </Card.Body>
            </Card>
          </Col>
          <Col md={6} lg={4}>
            <Card className="h-100 border-0 shadow-sm bg-success-subtle features-card">
              <Card.Body className="text-center p-4">
                <div className="mb-3">
                  <i className="bi bi-truck fs-1 text-primary">�</i>
                </div>
                <h5 className="card-title">Entrega Rápida</h5>
                <p className="card-text">Recibe tus frutas frescas en tiempo récord.</p>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      {/* Carousel Section */}
      <Container id="gallery" className="mb-5">
        <h2 className="text-center mb-4">Galería de Frutas</h2>
        <Carousel className="shadow-lg rounded-3 overflow-hidden">
          <Carousel.Item>
            <img
              className="d-block w-100"
              src="https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=Close-up%20of%20ripe%20mangoes%20with%20dew%20drops%20on%20a%20wooden%20surface%2C%20warm%20natural%20lighting%2C%20photorealistic&image_size=landscape_16_9"
              alt="Mangos frescos"
              height="400"
              style={{ objectFit: 'cover', cursor: 'pointer' }}
              onClick={() => {
                setQuickProduct({ name: 'Mango', price: 2.99, imageUrl: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=Close-up%20of%20ripe%20mangoes%20with%20dew%20drops%20on%20a%20wooden%20surface%2C%20warm%20natural%20lighting%2C%20photorealistic&image_size=landscape_16_9' })
                setQuickQty(1)
                setQuickShow(true)
              }}
            />
            <Carousel.Caption>
              <h3>Mangos Jugosos</h3>
              <p>El sabor tropical que te encanta.</p>
            </Carousel.Caption>
          </Carousel.Item>
          <Carousel.Item>
            <img
              className="d-block w-100"
              src="https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=Bunch%20of%20bananas%20on%20a%20kitchen%20counter%20with%20soft%20morning%20light%2C%20natural%20colors%2C%20photorealistic&image_size=landscape_16_9"
              alt="Plátanos"
              height="400"
              style={{ objectFit: 'cover', cursor: 'pointer' }}
              onClick={() => {
                setQuickProduct({ name: 'Plátano', price: 1.1, imageUrl: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?query=Bunch%20of%20bananas%20on%20a%20kitchen%20counter%20with%20soft%20morning%20light%2C%20natural%20colors%2C%20photorealistic&image_size=landscape_16_9' })
                setQuickQty(1)
                setQuickShow(true)
              }}
            />
            <Carousel.Caption>
              <h3>Plátanos Dulces</h3>
              <p>Perfectos para tus snacks saludables.</p>
            </Carousel.Caption>
          </Carousel.Item>
          <Carousel.Item>
            <img
              className="d-block w-100"
              src="https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=Fresh%20red%20strawberries%20in%20a%20bowl%20with%20mint%20leaves%2C%20bright%20natural%20light%2C%20clean%20background%2C%20photorealistic&image_size=landscape_16_9"
              alt="Fresas"
              height="400"
              style={{ objectFit: 'cover', cursor: 'pointer' }}
              onClick={() => {
                setQuickProduct({ name: 'Fresas', price: 3.5, imageUrl: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=Fresh%20red%20strawberries%20in%20a%20bowl%20with%20mint%20leaves%2C%20bright%20natural%20light%2C%20clean%20background%2C%20photorealistic&image_size=landscape_16_9' })
                setQuickQty(1)
                setQuickShow(true)
              }}
            />
            <Carousel.Caption>
              <h3>Fresas Frescas</h3>
              <p>Ideales para postres y batidos.</p>
            </Carousel.Caption>
          </Carousel.Item>
        </Carousel>
      </Container>

      <Modal show={quickShow} onHide={() => setQuickShow(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>{quickProduct?.name}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="d-flex gap-3 align-items-start">
            {quickProduct && (
              <img src={quickProduct.imageUrl} alt={quickProduct.name || 'Producto'} style={{ width: 120, height: 120, objectFit: 'cover', borderRadius: 8 }} />
            )}
            <div className="flex-grow-1">
              <p className="mb-2 text-muted">Fruta fresca de temporada con calidad garantizada.</p>
              <p className="mb-3 fw-semibold">Precio: {quickProduct ? formatCLP(quickProduct.price) : ''}</p>
              <Form.Group controlId={`quick-qty`} className="mb-3">
                <Form.Label>Cantidad</Form.Label>
                <Form.Control type="number" min={1} value={quickQty} onChange={(e) => setQuickQty(Math.max(1, Number(e.target.value) || 1))} />
              </Form.Group>
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setQuickShow(false)}>Cerrar</Button>
          <Button
            variant="primary"
            onClick={() => {
              setQuickShow(false)
              if (quickProduct) showToast(`Añadido ${quickQty} x ${quickProduct.name} al carrito`)
            }}
          >
            Añadir al carrito
          </Button>
        </Modal.Footer>
      </Modal>

      <div className="position-fixed bottom-0 end-0 p-3" style={{ zIndex: 1080 }}>
        <Toast onClose={() => setToastShow(false)} show={toastShow} delay={2000} autohide bg="light">
          <Toast.Header closeButton>
            <i className="bi bi-cart me-2"></i>
            <strong className="me-auto">Carrito</strong>
            <small>Ahora</small>
          </Toast.Header>
          <Toast.Body>{toastMsg}</Toast.Body>
        </Toast>
      </div>

      <Container id="featured" className="mb-5">
        <h2 className="text-center mb-4">Ofertas</h2>
        {offersLoading ? (
          <div className="text-center py-4"><Spinner animation="border" variant="primary" /></div>
        ) : offers.length === 0 ? (
          <div className="text-center py-5">
            <p className="text-muted mb-2">No hay ofertas activas por ahora.</p>
            <a href="/shop" className="btn btn-primary">Ver tienda</a>
          </div>
        ) : (
          <Row className="g-4">
            {offers.map((p: any) => (
              <Col key={p.id} xs={12} sm={6} md={4}>
                <div className="featured-card">
                  <ProductCard 
                    product={{
                      id: p.id,
                      name: p.name,
                      price: Number(p.sale_price ?? p.price),
                      imageUrl: p.image_url || '',
                      previousPrice: p.sale_price ? Number(p.previous_price ?? p.price) : undefined,
                      description: p.description || ''
                    }}
                  />
                </div>
              </Col>
            ))}
          </Row>
        )}
      </Container>

      <Container className="mb-5">
        <h2 className="text-center mb-4">Destacados</h2>
        <FeaturedFromSupabase />
      </Container>

      {/* Footer común se renderiza desde MainLayout */}
    </div>
  )
}
function FeaturedFromSupabase() {
  const [items, setItems] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    const fetch = async () => {
      setLoading(true)
      const { data } = await supabase.from('products').select('*').eq('is_featured', true).order('updated_at', { ascending: false }).limit(6)
      setItems(data || [])
      setLoading(false)
    }
    fetch()
  }, [])
  if (loading) return <div className="text-center py-4"><Spinner animation="border" variant="primary" /></div>
  if (items.length === 0) return <div className="text-center text-muted">No hay destacados por ahora.</div>
  return (
    <Row className="g-4">
      {items.map((p: any) => (
        <Col key={p.id} xs={12} sm={6} md={4}>
          <ProductCard
            product={{
              id: p.id,
              name: p.name,
              price: Number(p.price),
              imageUrl: p.image_url || '',
              previousPrice: undefined,
              description: p.description || ''
            }}
          />
        </Col>
      ))}
    </Row>
  )
}
