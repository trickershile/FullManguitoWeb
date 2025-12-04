import { useState } from 'react'
import { Modal, Button, Form, Toast } from 'react-bootstrap'
import './FeaturedProductCard.scss'
import { formatCLP } from '@/utils/currency'

export type FeaturedProduct = {
  id: string
  name: string
  price: number
  imageUrl: string
  album?: string[]
  code?: string
  benefits?: string[]
}

type Props = {
  product: FeaturedProduct
  onAdd?: (p: FeaturedProduct) => void
}

export default function FeaturedProductCard({ product, onAdd }: Props) {
  const album = product.album && product.album.length > 0 ? product.album : [product.imageUrl, product.imageUrl, product.imageUrl, product.imageUrl]
  const [mainImage, setMainImage] = useState(product.imageUrl)
  const [show, setShow] = useState(false)
  const [qty, setQty] = useState(1)
  const [toastMsg, setToastMsg] = useState<string | null>(null)
  const [toastShow, setToastShow] = useState(false)
  const showToast = (msg: string) => {
    setToastMsg(msg)
    setToastShow(true)
  }

  return (
    <section className="product">
      <div className="product__photo">
        <div className="photo-container">
          <div className="photo-main">
            <div className="controls">
              <button aria-label="Compartir"><i className="bi bi-share"></i></button>
              <button aria-label="Favorito"><i className="bi bi-heart"></i></button>
            </div>
            <img
              src={mainImage}
              alt={product.name}
              style={{ cursor: 'pointer' }}
              onClick={() => setShow(true)}
            />
          </div>
          <div className="photo-album">
            <ul>
              {album.map((img, idx) => (
                <li key={idx} onClick={() => setMainImage(img)}>
                  <img src={img} alt={`${product.name} ${idx + 1}`} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="product__info">
        <div className="title">
          <h1>{product.name}</h1>
          <span>{product.code ? `COD: ${product.code}` : product.id.toUpperCase()}</span>
        </div>
        <div className="price">
          <span>{formatCLP(product.price)}</span>
        </div>

        <div className="variant">
          <h3>SELECCIONA UNA VARIANTE</h3>
          <ul>
            {album.slice(0, 4).map((img, idx) => (
              <li key={`v-${idx}`} onClick={() => setMainImage(img)}>
                <img src={img} alt={`${product.name} variante ${idx + 1}`} />
              </li>
            ))}
          </ul>
        </div>

        <div className="description">
          <h3>BENEFICIOS</h3>
          <ul>
            {(product.benefits || [
              'Fruta fresca de temporada',
              'Fuente natural de vitaminas',
              'Ideal para snacks y postres',
              'Seleccionada con calidad garantizada',
            ]).map((b, i) => (
              <li key={`b-${i}`}>{b}</li>
            ))}
          </ul>
        </div>

        <button className="buy--btn" onClick={() => (onAdd ? onAdd(product) : showToast(`Añadido ${qty} x ${product.name} al carrito`))}>
          AÑADIR AL CARRITO
        </button>
      </div>

      <Modal show={show} onHide={() => setShow(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>{product.name}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="d-flex gap-3 align-items-start">
            <img src={mainImage} alt={product.name} style={{ width: 120, height: 120, objectFit: 'cover', borderRadius: 8 }} />
            <div className="flex-grow-1">
              <p className="mb-2 text-muted">{product.benefits?.join(', ') || 'Fruta fresca de temporada con beneficios nutricionales.'}</p>
              <p className="mb-3 fw-semibold">Precio: {formatCLP(product.price)}</p>
              <Form.Group controlId={`featured-qty-${product.id}`} className="mb-3">
                <Form.Label>Cantidad</Form.Label>
                <Form.Control type="number" min={1} value={qty} onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))} />
              </Form.Group>
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShow(false)}>Cerrar</Button>
            <Button
              variant="primary"
              onClick={() => {
                setShow(false)
                if (onAdd) {
                  onAdd(product)
                } else {
                  showToast(`Añadido ${qty} x ${product.name} al carrito`)
                }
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
    </section>
  )
}
