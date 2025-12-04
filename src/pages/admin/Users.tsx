import { useEffect, useState } from 'react'
import { Container, Card, Table, Badge, Form, Button } from 'react-bootstrap'
import { supabase, User } from '@/lib/supabase'

export default function Users() {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')

  const fetchUsers = async () => {
    setLoading(true)
    const { data } = await supabase.from('users').select('*').order('created_at', { ascending: false })
    setUsers(data || [])
    setLoading(false)
  }

  useEffect(() => { fetchUsers() }, [])

  const updateUser = async (id: string, patch: Partial<User>) => {
    await supabase.from('users').update(patch).eq('id', id)
    fetchUsers()
  }

  const filtered = users.filter(u => search ? (u.name?.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase())) : true)

  return (
    <Container fluid>
      <div className="d-flex align-items-center mb-3 gap-2">
        <Form.Control style={{ maxWidth: 300 }} placeholder="Buscar por nombre o email" value={search} onChange={e => setSearch(e.target.value)} />
        <Button variant="outline-secondary" onClick={fetchUsers} disabled={loading}>{loading ? 'Cargando...' : 'Actualizar'}</Button>
      </div>

      <Card className="border-0 shadow-sm">
        <Card.Header className="bg-transparent"><h5 className="mb-0">Gestión de Usuarios</h5></Card.Header>
        <Card.Body className="p-0">
          <Table responsive hover className="mb-0">
            <thead className="table-light">
              <tr>
                <th>Nombre</th>
                <th>Email</th>
                <th>Rol</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(u => (
                <tr key={u.id}>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>
                    <Form.Select size="sm" value={u.role} onChange={e => updateUser(u.id, { role: e.target.value as User['role'] })}>
                      <option value="admin">Admin</option>
                      <option value="manager">Manager</option>
                      <option value="viewer">Viewer</option>
                    </Form.Select>
                  </td>
                  <td><Badge bg={u.is_active ? 'success' : 'secondary'}>{u.is_active ? 'Activo' : 'Inactivo'}</Badge></td>
                  <td>
                    <Button size="sm" variant="outline-warning" onClick={() => updateUser(u.id, { is_active: !u.is_active })}>{u.is_active ? 'Desactivar' : 'Activar'}</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
          {filtered.length === 0 && (<div className="text-center py-4 text-muted">No hay usuarios</div>)}
        </Card.Body>
      </Card>
    </Container>
  )
}

