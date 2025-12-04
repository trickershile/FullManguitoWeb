import { Link } from 'react-router-dom'
import './FloatingCart.scss'
import { useCartStore } from '@/stores/cartStore'

export default function FloatingCart() {
  const count = useCartStore(s => s.count())
  return (
    <Link to="/cart" aria-label="Ir al carrito" className="floating-cart">
      <i className="bi bi-cart icon"></i>
      <span className="floating-cart__badge">{count}</span>
    </Link>
  )
}
