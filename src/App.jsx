import { useEffect, useState } from 'react'
import ProductTable from './components/ProductTable'
import ProductFormModal from './components/ProductFormModal'
import { api } from './api/cliente'
import { Navbar, Row, Container, Button, Alert, Col } from 'react-bootstrap'

export default function App() {
  const [products, setProducts] = useState([])
  const [error, setError] = useState('')
  const [modal, setModal] = useState({ show: false, initial: null })

  const load = async () => {
    setError('')
    try {
      const { data } = await api.get('/api/products')
      setProducts(data)
    } catch (e) {
      setError('No se pudo cargar la lista. Verifica el backend.')
    }
  }

  useEffect(() => { load() }, [])

  const createOrUpdate = async (payload) => {
    try {
      if (modal.initial) {
        await api.put(`/api/products/${modal.initial.id}`, payload)
      } else {
        await api.post('/api/products', payload)
      }
      setModal({ show: false, initial: null })
      load()
    } catch (e) {
      setError('Operación fallida. Revisa los datos.')
    }
  }

  const remove = async (id) => {
    try {
      await api.delete(`/api/products/${id}`)
      load()
    } catch {
      setError('No se pudo eliminar.')
    }
  }

  return (
    <>
      <Navbar bg="dark" data-bs-theme="dark" className="mb-3 shadow">
        <Container fluid className="px-4">
          <Navbar.Brand>Inventario</Navbar.Brand>
          <Button onClick={() => setModal({ show: true, initial: null })}>
            Nuevo Producto
          </Button>
        </Container>
      </Navbar>

      {/* Contenedor a pantalla completa de ancho */}
      <Container fluid className="px-4">
        {error && (
          <Alert variant="danger" className="rounded-4 shadow-sm">
            {error}
          </Alert>
        )}
        <Row>
          <Col>
            <ProductTable
              items={products}
              onEdit={(p) => setModal({ show: true, initial: p })}
              onDelete={remove}
            />
          </Col>
        </Row>
      </Container>

      <ProductFormModal
        show={modal.show}
        initial={modal.initial}
        onHide={() => setModal({ show: false, initial: null })}
        onSubmit={createOrUpdate}
      />
    </>
  )
}
