import { useEffect, useState } from 'react'
import { supabase, Product } from '@/lib/supabase'
import ProductCard from '@/components/product/ProductCard'

export default function Offers() {
  const [items, setItems] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchOffers = async () => {
      setLoading(true)
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('is_offer', true)
        .order('updated_at', { ascending: false })
      if (!error) setItems(data || [])
      setLoading(false)
    }
    fetchOffers()
  }, [])

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="h4 mb-0">Ofertas</h2>
        <span className="text-muted">{items.length} producto(s)</span>
      </div>

      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status"><span className="visually-hidden">Cargando...</span></div>
        </div>
      ) : items.length === 0 ? (
        <div className="text-center py-5">
          <p className="text-muted mb-2">No hay ofertas activas.</p>
          <a href="/shop" className="btn btn-primary">Ir a la tienda</a>
        </div>
      ) : (
        <div className="row g-4">
          {items.map((p) => (
            <div key={p.id} className="col-12 col-sm-6 col-lg-4">
              <ProductCard product={{
                id: p.id,
                name: p.name,
                price: Number(p.sale_price ?? p.price),
                imageUrl: p.image_url || '',
                previousPrice: p.sale_price ? Number(p.previous_price ?? p.price) : undefined,
                description: p.description || ''
              }} />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
