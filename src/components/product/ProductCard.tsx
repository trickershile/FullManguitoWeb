export type Product = {
  id: string
  name: string
  price: number
  imageUrl: string
  previousPrice?: number
  description?: string
}

type Props = {
  product: Product
  onAdd?: (product: Product) => void
  onBuy?: (product: Product) => void
}

import './ProductCard.scss'
import { useState } from 'react'
import { Modal, Button, Form, Toast } from 'react-bootstrap'
import { useCartStore } from '@/stores/cartStore'
import { useWishlistStore } from '@/stores/wishlistStore'
import { useNavigate } from 'react-router-dom'
import { formatCLP } from '@/utils/currency'

export default function ProductCard({ product, onAdd, onBuy }: Props) {
  const [show, setShow] = useState(false)
  const [qty, setQty] = useState(1)
  const [toastMsg, setToastMsg] = useState<string | null>(null)
  const [toastShow, setToastShow] = useState(false)
  const hasFavorite = useWishlistStore(s => s.has(product.id))
  const toggleFavorite = useWishlistStore(s => s.toggle)
  const showToast = (msg: string) => {
    setToastMsg(msg)
    setToastShow(true)
  }
  const addToCart = useCartStore(s => s.addItem)
  const navigate = useNavigate()
  return (
    <div className="product-card">
      <div className="favorite-wrap">
        <input
          type="checkbox"
          id={`favorite-${product.id}`}
          className="favorite-checkbox"
          checked={hasFavorite}
          onChange={async () => {
            await toggleFavorite(product.id, { name: product.name, price: product.price, image_url: product.imageUrl })
            showToast(!hasFavorite ? 'Added to favorites' : 'Removed from favorites')
          }}
        />
        <label htmlFor={`favorite-${product.id}`} className="favorite-label">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-heart">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
          <div className="action">
            <span className="option-1">Add to Favorites</span>
            <span className="option-2">Added to Favorites</span>
          </div>
        </label>
      </div>

      <img
        src={product.imageUrl}
        alt={product.name}
        className="product-img"
        style={{ cursor: 'pointer' }}
        onClick={() => setShow(true)}
      />

      <div className="product-body">
        <p className="price">
          {formatCLP(product.price)}
          {product.previousPrice !== undefined && (
            <span className="price-old">{formatCLP(product.previousPrice)}</span>
          )}
        </p>

        <h3 className="title">{product.name}</h3>

        {product.description && <p className="desc">{product.description}</p>}

        <div className="actions">
          <button
            className="btn-add"
            onClick={() => {
              if (onAdd) {
                onAdd(product)
              } else {
                addToCart({ product_id: product.id, name: product.name, price: product.price, image_url: product.imageUrl }, qty)
                showToast(`Añadido ${qty} x ${product.name} al carrito`)
              }
            }}
          >
            Añadir al carrito
          </button>
          <button
            type="button"
            className="btn-buy"
            onClick={() => {
              if (onBuy) {
                onBuy(product)
              } else {
                addToCart({ product_id: product.id, name: product.name, price: product.price, image_url: product.imageUrl }, qty)
                navigate('/checkout')
              }
            }}
          >
            Comprar ahora
          </button>
        </div>

        <Modal show={show} onHide={() => setShow(false)} centered>
          <Modal.Header closeButton>
            <Modal.Title>{product.name}</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <div className="d-flex gap-3 align-items-start">
              <img src={product.imageUrl} alt={product.name} style={{ width: 120, height: 120, objectFit: 'cover', borderRadius: 8 }} />
              <div className="flex-grow-1">
                <p className="mb-2 text-muted">{product.description || 'Fruta fresca de temporada, ideal para snacks y postres.'}</p>
                <p className="mb-3 fw-semibold">Precio: {formatCLP(product.price)}</p>
                <Form.Group controlId={`qty-${product.id}`} className="mb-3">
                  <Form.Label>Cantidad</Form.Label>
                  <Form.Control
                    type="number"
                    min={1}
                    value={qty}
                    onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))}
                  />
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
                  addToCart({ product_id: product.id, name: product.name, price: product.price, image_url: product.imageUrl }, qty)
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
      </div>
    </div>
  )
}
