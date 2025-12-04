import { useMemo } from 'react'
import { useWishlistStore } from '@/stores/wishlistStore'
import ProductCard from '@/components/product/ProductCard'
import { Button } from 'react-bootstrap'

export default function Favorites() {
  const items = useWishlistStore(s => s.items)
  const details = useWishlistStore(s => s.details)

  const products = useMemo(() => {
    return Array.from(items).map((id) => ({
      id,
      name: details[id]?.name || 'Producto favorito',
      price: details[id]?.price || 0,
      imageUrl: details[id]?.image_url || 'https://via.placeholder.com/300x200?text=Favorito',
      description: 'Guardado en tus favoritos'
    }))
  }, [items, details])

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="h4 mb-0">Mis Favoritos</h2>
        <span className="text-muted">{products.length} ítem(s)</span>
      </div>

      {products.length === 0 ? (
        <div className="text-center py-5">
          <p className="text-muted mb-2">No tienes productos en favoritos.</p>
          <a href="/shop" className="btn btn-primary">Ir a la tienda</a>
        </div>
      ) : (
        <div className="row">
          {products.map((p) => (
            <div key={p.id} className="col-12 col-sm-6 col-lg-4 mb-4">
              <ProductCard product={p} />
              <Button
                variant="outline-danger"
                size="sm"
                className="mt-2 w-100"
                onClick={() => useWishlistStore.getState().remove(p.id)}
              >
                Quitar de Favoritos
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
