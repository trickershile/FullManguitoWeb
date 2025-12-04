import { useEffect, useState } from 'react'
import { Container, Card, Table, Form, Button, Badge, Alert } from 'react-bootstrap'
import { supabase, Product } from '@/lib/supabase'
import { formatCLP } from '@/utils/currency'

export default function OffersAdmin() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [importing, setImporting] = useState(false)
  const [discountPercent, setDiscountPercent] = useState<number>(0)
  const [notice, setNotice] = useState<{ text: string; variant: 'success' | 'danger' | 'info' | 'warning' | null }>({ text: '', variant: null })

  const fetchProducts = async () => {
    setLoading(true)
    const { data } = await supabase.from('products').select('*').order('updated_at', { ascending: false })
    setProducts(data || [])
    setLoading(false)
  }

  useEffect(() => { fetchProducts() }, [])

  const setOffer = async (p: Product, enabled: boolean) => {
    await supabase.from('products').update({ is_offer: enabled, previous_price: enabled ? p.price : null }).eq('id', p.id)
    fetchProducts()
  }

  const setSalePrice = async (p: Product, amount: number) => {
    await supabase.from('products').update({ sale_price: amount, previous_price: p.price, is_offer: true }).eq('id', p.id)
    fetchProducts()
  }

  const filtered = products.filter(p => {
    const q = search.toLowerCase()
    return !q || p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
  })

  const offersCount = products.filter(p => p.is_offer).length

  const importCsv = async (file: File) => {
    try {
      setImporting(true)
      const text = await file.text()
      const rows = text.split(/\r?\n/).filter(l => l.trim().length > 0)
      if (rows.length < 2) { setImporting(false); return }
      const headers = rows[0].split(',').map(h => h.trim().toLowerCase())
      const idxId = headers.indexOf('product_id')
      const idxName = headers.indexOf('name')
      const idxPrice = headers.indexOf('sale_price')
      if (idxPrice === -1 || (idxId === -1 && idxName === -1)) { setImporting(false); return }
      const updates: Array<{ id: string; price: number; previous_price: number }> = []
      let success = 0
      let fail = 0
      for (let i = 1; i < rows.length; i++) {
        const cols = rows[i].split(',').map(c => c.trim())
        const id = idxId !== -1 ? cols[idxId] : ''
        const name = idxName !== -1 ? cols[idxName] : ''
        const priceVal = Number(cols[idxPrice])
        if (!priceVal || priceVal <= 0) { fail++; continue }
        const match = id ? products.find(p => p.id === id) : products.find(p => p.name.toLowerCase() === name.toLowerCase())
        if (!match) { fail++; continue }
        updates.push({ id: match.id, price: priceVal, previous_price: Number(match.previous_price ?? match.price) })
      }
      await Promise.all(updates.map(u => supabase.from('products').update({ sale_price: u.price, is_offer: true, previous_price: u.previous_price }).eq('id', u.id)))
      success = updates.length
      setImporting(false)
      fetchProducts()
      setNotice({ text: `Importadas: ${success}. Fallidas: ${fail}.`, variant: 'info' })
    } catch {
      setImporting(false)
    }
  }

  const downloadTemplate = () => {
    const headers = ['product_id','name','category','price','sale_price']
    const rows = [headers.join(',')]
    products.forEach(p => {
      rows.push([p.id, p.name, p.category, String(p.price), ''].join(','))
    })
    const csv = rows.join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'offers_template.csv'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const applyDiscountToFiltered = async () => {
    const pct = Number(discountPercent)
    if (isNaN(pct) || pct <= 0 || pct >= 100) return
    const targets = filtered
    await Promise.all(targets.map(p => {
      const sale = Number((Number(p.price) * (1 - pct / 100)).toFixed(2))
      return supabase.from('products').update({ sale_price: sale, is_offer: true, previous_price: p.price }).eq('id', p.id)
    }))
    fetchProducts()
    setNotice({ text: `Aplicadas ofertas con ${pct}% a ${targets.length} producto(s).`, variant: 'success' })
  }

  const removeOffersFromFiltered = async () => {
    const targets = filtered.filter(p => p.is_offer)
    if (targets.length === 0) return
    await Promise.all(targets.map(p => supabase.from('products').update({ sale_price: null, is_offer: false, previous_price: null }).eq('id', p.id)))
    fetchProducts()
    setNotice({ text: `Quitadas ofertas de ${targets.length} producto(s).`, variant: 'warning' })
  }

  return (
    <Container fluid>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5 className="mb-0">Gestión de Ofertas</h5>
        <Badge bg="warning">{offersCount} activas</Badge>
      </div>
      {notice.variant && (
        <Alert variant={notice.variant} onClose={() => setNotice({ text: '', variant: null })} dismissible>
          {notice.text}
        </Alert>
      )}
      <div className="d-flex gap-2 mb-3">
        <Form.Control placeholder="Buscar por nombre o categoría" value={search} onChange={e => setSearch(e.target.value)} style={{ maxWidth: 320 }} />
        <Button variant="outline-secondary" onClick={fetchProducts} disabled={loading}>{loading ? 'Cargando...' : 'Actualizar'}</Button>
        <Form.Control type="file" accept=".csv" disabled={importing} onChange={e => { const f = e.target.files?.[0]; if (f) importCsv(f) }} style={{ maxWidth: 240 }} />
        <Button variant="outline-primary" onClick={downloadTemplate}>Descargar plantilla</Button>
      </div>
      <div className="d-flex align-items-end gap-2 mb-3">
        <Form.Group>
          <Form.Label>Descuento (%)</Form.Label>
          <Form.Control type="number" min={1} max={90} step={1} value={discountPercent} onChange={e => setDiscountPercent(Number(e.target.value) || 0)} style={{ maxWidth: 140 }} />
        </Form.Group>
        <Button variant="primary" onClick={applyDiscountToFiltered}>Aplicar a filtrados</Button>
        <Button variant="outline-danger" onClick={removeOffersFromFiltered}>Quitar ofertas de filtrados</Button>
      </div>
      <Card className="border-0 shadow-sm">
        <Card.Body className="p-0">
          <Table responsive hover className="mb-0">
            <thead className="table-light">
              <tr>
                <th>Imagen</th>
                <th>Producto</th>
                <th>Categoría</th>
                <th>Precio Regular</th>
                <th>Precio Oferta</th>
                <th>Oferta</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(p => (
                <tr key={p.id}>
                  <td>{p.image_url ? <img src={p.image_url} alt={p.name} style={{ width: 48, height: 48, objectFit: 'cover', borderRadius: 6 }} /> : '-'}</td>
                  <td>{p.name}</td>
                  <td>{p.category}</td>
                  <td>{formatCLP(Number(p.price))}</td>
                  <td>
                    <Form.Control
                      type="number"
                      step="0.01"
                      placeholder="0.00"
                      defaultValue={p.sale_price ? Number(p.sale_price) : ''}
                      onBlur={(e) => {
                        const val = Number(e.target.value)
                        if (!isNaN(val) && val > 0) setSalePrice(p, val)
                      }}
                    />
                  </td>
                  <td>
                    {p.is_offer ? <Badge bg="warning">Activa</Badge> : <Badge bg="secondary">No</Badge>}
                  </td>
                  <td className="d-flex gap-2">
                    {p.is_offer ? (
                      <Button size="sm" variant="outline-danger" onClick={() => setOffer(p, false)}>Quitar oferta</Button>
                    ) : (
                      <Button size="sm" variant="outline-primary" onClick={() => setOffer(p, true)}>Marcar oferta</Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
          {filtered.length === 0 && (<div className="text-center py-4 text-muted">Sin resultados</div>)}
        </Card.Body>
      </Card>
    </Container>
  )
}
