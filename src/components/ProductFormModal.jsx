import { useEffect, useState } from 'react'
import { Modal, Button, Form, Row, Col } from 'react-bootstrap'

export default function ProductFormModal({ show, onHide, onSubmit, initial }) {
  const [form, setForm] = useState({ name: '', description: '', price: 0, stock: 0 })
  useEffect(() => { setForm(initial || { name:'', description:'', price:0, stock:0 }) }, [initial])
  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  const handleSubmit = () => onSubmit({ ...form, price: Number(form.price), stock: Number(form.stock) })
  return (
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header closeButton><Modal.Title>{initial? 'Editar' : 'Nuevo'} Producto</Modal.Title></Modal.Header>
      <Modal.Body>
        <Form>
          <Row className="g-3">
            <Col md={6}><Form.Group><Form.Label>Nombre</Form.Label>
              <Form.Control name="name" value={form.name} onChange={handleChange} required /></Form.Group></Col>
            <Col md={6}><Form.Group><Form.Label>Precio</Form.Label>
              <Form.Control type="number" step="0.01" name="price" value={form.price} onChange={handleChange} required /></Form.Group></Col>
            <Col md={12}><Form.Group><Form.Label>Descripción</Form.Label>
              <Form.Control name="description" value={form.description} onChange={handleChange} /></Form.Group></Col>
            <Col md={6}><Form.Group><Form.Label>Stock</Form.Label>
              <Form.Control type="number" name="stock" value={form.stock} onChange={handleChange} required /></Form.Group></Col>
          </Row>
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onHide}>Cancelar</Button>
        <Button onClick={handleSubmit}>Guardar</Button>
      </Modal.Footer>
    </Modal>
  )
}