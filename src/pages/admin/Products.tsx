import { useEffect, useState } from 'react'
import { Container, Card, Table, Badge, Form, Button, Row, Col, Modal } from 'react-bootstrap'
import { supabase, Product, ensureProductImagesBucket, storagePathFromPublicUrl } from '@/lib/supabase'
import { formatCLP } from '@/utils/currency'

export default function Products() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState<Partial<Product>>({ name: '', description: '', category: '', price: 0, stock: 0, is_active: true, is_offer: false, sale_price: undefined, is_featured: false })
  const [file, setFile] = useState<File | null>(null)
  const [uploading, setUploading] = useState(false)

  const fetchProducts = async () => {
    setLoading(true)
    const { data } = await supabase.from('products').select('*').order('created_at', { ascending: false })
    setProducts(data || [])
    setLoading(false)
  }

  useEffect(() => { 
    ensureProductImagesBucket()
    fetchProducts() 
  }, [])

  const openNew = () => { setForm({ name: '', description: '', category: '', price: 0, stock: 0, is_active: true }); setShowModal(true) }
  const openEdit = (p: Product) => { setForm(p); setShowModal(true) }
  const saveProduct = async () => {
    if (!form.name || !form.category) return
    let uploadedUrl: string | undefined = form.image_url
    // Upload image to Supabase Storage if a new file is selected
    if (file) {
      try {
        setUploading(true)
        const bucket = 'product-images'
        const ext = file.name.split('.').pop() || 'jpg'
        const path = `products/${Date.now()}_${Math.random().toString(36).slice(2)}.${ext}`
        const { error: upErr } = await supabase.storage.from(bucket).upload(path, file, { upsert: true })
        if (upErr) throw upErr
        const { data } = supabase.storage.from(bucket).getPublicUrl(path)
        uploadedUrl = data.publicUrl
        setForm(prev => ({ ...prev, image_url: uploadedUrl }))
      } catch (e) {
        alert(`Error al subir imagen: ${(e as Error).message}`)
      } finally {
        setUploading(false)
      }
    }

    if (form.id) {
      await supabase.from('products').update({
        name: form.name,
        description: form.description,
        category: form.category,
        price: form.price,
        stock: form.stock,
        image_url: uploadedUrl,
        is_active: form.is_active,
        is_offer: form.is_offer,
        sale_price: form.sale_price,
        previous_price: form.sale_price ? form.price : null,
        is_featured: form.is_featured,
      }).eq('id', form.id)
    } else {
      await supabase.from('products').insert([{ 
        name: form.name,
        description: form.description,
        category: form.category,
        price: form.price,
        stock: form.stock,
        image_url: uploadedUrl,
        is_active: form.is_active,
        is_offer: form.is_offer || false,
        sale_price: form.sale_price,
        previous_price: form.sale_price ? form.price : null,
        is_featured: form.is_featured || false,
      }])
    }
    setShowModal(false)
    fetchProducts()
  }

  const filtered = products.filter(p => search ? p.name.toLowerCase().includes(search.toLowerCase()) || p.category.toLowerCase().includes(search.toLowerCase()) : true)

  return (
    <Container fluid>
      <Row className="mb-3 g-2">
        <Col md={4}><Form.Control placeholder="Buscar por nombre o categoría" value={search} onChange={e => setSearch(e.target.value)} /></Col>
        <Col md={2}><Button onClick={openNew}>Nuevo Producto</Button></Col>
        <Col md={2}><Button variant="outline-secondary" onClick={fetchProducts} disabled={loading}>{loading ? 'Cargando...' : 'Actualizar'}</Button></Col>
      </Row>

      <Card className="border-0 shadow-sm">
        <Card.Header className="bg-transparent"><h5 className="mb-0">Gestión de Productos</h5></Card.Header>
        <Card.Body className="p-0">
          <Table responsive hover className="mb-0">
            <thead className="table-light">
              <tr>
                <th>Imagen</th>
                <th>Nombre</th>
                <th>Categoría</th>
                <th>Precio</th>
                <th>Oferta</th>
                <th>Stock</th>
                <th>Estado</th>
                <th>Destacado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(p => (
                <tr key={p.id}>
                  <td>{p.image_url ? <img src={p.image_url} alt={p.name} style={{ width: 48, height: 48, objectFit: 'cover', borderRadius: 6 }} /> : '-'}</td>
                  <td>{p.name}</td>
                  <td>{p.category}</td>
                  <td>
                    {p.sale_price ? (
                      <>
                        <span className="text-success fw-semibold">{formatCLP(Number(p.sale_price))}</span>
                        <span className="text-muted ms-2" style={{ textDecoration: 'line-through' }}>{formatCLP(Number(p.previous_price ?? p.price))}</span>
                      </>
                    ) : (
                      <>{formatCLP(Number(p.price))}</>
                    )}
                  </td>
                  <td>{p.is_offer ? <Badge bg="warning">Sí</Badge> : <Badge bg="secondary">No</Badge>}</td>
                  <td>{p.stock}</td>
                  <td><Badge bg={p.is_active ? 'success' : 'secondary'}>{p.is_active ? 'Activo' : 'Inactivo'}</Badge></td>
                  <td>{p.is_featured ? <Badge bg="info">Sí</Badge> : <Badge bg="secondary">No</Badge>}</td>
                  <td className="d-flex gap-2">
                    <Button size="sm" variant="outline-primary" onClick={() => openEdit(p)}>Editar</Button>
                    <Button size="sm" variant="outline-warning" onClick={async () => { await supabase.from('products').update({ is_active: !p.is_active }).eq('id', p.id); fetchProducts() }}>{p.is_active ? 'Desactivar' : 'Activar'}</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
          {filtered.length === 0 && (<div className="text-center py-4 text-muted">No hay productos</div>)}
        </Card.Body>
      </Card>

      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton><Modal.Title>{form.id ? 'Editar Producto' : 'Nuevo Producto'}</Modal.Title></Modal.Header>
        <Modal.Body>
          <Form.Group className="mb-2"><Form.Label>Nombre</Form.Label><Form.Control value={form.name || ''} onChange={e => setForm({ ...form, name: e.target.value })} /></Form.Group>
          <Form.Group className="mb-2"><Form.Label>Descripción</Form.Label><Form.Control as="textarea" rows={3} value={form.description || ''} onChange={e => setForm({ ...form, description: e.target.value })} /></Form.Group>
          <Row className="g-2">
            <Col md={6}><Form.Group><Form.Label>Categoría</Form.Label><Form.Control value={form.category || ''} onChange={e => setForm({ ...form, category: e.target.value })} /></Form.Group></Col>
            <Col md={3}><Form.Group><Form.Label>Precio</Form.Label><Form.Control type="number" step="0.01" value={Number(form.price || 0)} onChange={e => setForm({ ...form, price: Number(e.target.value) })} /></Form.Group></Col>
            <Col md={3}><Form.Group><Form.Label>Stock</Form.Label><Form.Control type="number" value={Number(form.stock || 0)} onChange={e => setForm({ ...form, stock: Number(e.target.value) })} /></Form.Group></Col>
          </Row>
          <Row className="g-2 mt-1">
            <Col md={3}><Form.Group><Form.Label>Precio Oferta</Form.Label><Form.Control type="number" step="0.01" value={Number(form.sale_price || 0)} onChange={e => setForm({ ...form, sale_price: Number(e.target.value) || undefined })} /></Form.Group></Col>
            <Col md={3} className="d-flex align-items-end"><Form.Check type="switch" label="Marcar como oferta" checked={!!form.is_offer} onChange={e => setForm({ ...form, is_offer: e.target.checked })} /></Col>
            <Col md={3} className="d-flex align-items-end"><Form.Check type="switch" label="Destacado" checked={!!form.is_featured} onChange={e => setForm({ ...form, is_featured: e.target.checked })} /></Col>
          </Row>
          <Form.Group className="mt-2">
            <Form.Label>Imagen del producto</Form.Label>
            <div className="d-flex align-items-center gap-2">
              <Form.Control type="file" accept="image/*" onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFile(e.target.files?.[0] || null)} />
              <Button variant="outline-secondary" disabled={uploading} onClick={async () => { if (!file) return; setUploading(true); try { const bucket = 'product-images'; const ext = file.name.split('.').pop() || 'jpg'; const path = `products/${Date.now()}_${Math.random().toString(36).slice(2)}.${ext}`; const { error: upErr } = await supabase.storage.from(bucket).upload(path, file, { upsert: true }); if (upErr) throw upErr; const { data } = supabase.storage.from(bucket).getPublicUrl(path); setForm(prev => ({ ...prev, image_url: data.publicUrl })); alert('Imagen subida'); } catch (e) { alert(`Error al subir: ${(e as Error).message}`) } finally { setUploading(false) } }}>Subir</Button>
            </div>
            <Form.Text className="text-muted">Se sube a Supabase Storage (bucket: product-images). Luego se guarda la URL pública.</Form.Text>
            {form.image_url && (
              <div className="mt-2">
                <img src={form.image_url} alt="preview" style={{ width: 120, height: 120, objectFit: 'cover', borderRadius: 8 }} />
                <div className="mt-2">
                  <Button size="sm" variant="outline-danger" onClick={async () => { 
                    const path = storagePathFromPublicUrl(form.image_url || '')
                    if (path) { await supabase.storage.from('product-images').remove([path]) }
                    setForm(prev => ({ ...prev, image_url: '' }))
                  }}>Quitar imagen</Button>
                </div>
              </div>
            )}
          </Form.Group>
          <Form.Check className="mt-2" type="switch" label="Activo" checked={!!form.is_active} onChange={e => setForm({ ...form, is_active: e.target.checked })} />
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>Cancelar</Button>
          <Button variant="primary" onClick={saveProduct} disabled={uploading}>{uploading ? 'Subiendo...' : 'Guardar'}</Button>
        </Modal.Footer>
      </Modal>
    </Container>
  )
}
