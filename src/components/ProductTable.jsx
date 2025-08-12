import { Table, Button, Stack } from 'react-bootstrap'

export default function ProductTable({ items, onEdit, onDelete }) {
  return (
    <Table striped hover responsive className="shadow-sm rounded-4">
      <thead>
        <tr>
          <th>#</th><th>Nombre</th><th>Descripción</th><th>Precio</th><th>Stock</th><th style={{width:140}}>Acciones</th>
        </tr>
      </thead>
      <tbody>
        {items.map(p => (
          <tr key={p.id}>
            <td>{p.id}</td>
            <td>{p.name}</td>
            <td>{p.description}</td>
            <td>${Number(p.price).toFixed(2)}</td>
            <td>{p.stock}</td>
            <td>
              <Stack direction="horizontal" gap={2}>
                <Button size="sm" onClick={() => onEdit(p)}>Editar</Button>
                <Button size="sm" variant="outline-danger" onClick={() => onDelete(p.id)}>Eliminar</Button>
              </Stack>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  )
}