import { formatoPrecio } from '../data/productos.js'

export default function Carrito({ items, cambiarCantidad, cerrar }) {
  const total = items.reduce((suma, i) => suma + i.precio * i.cantidad, 0)

  return (
    <div className="fondo d-flex justify-content-end" onClick={cerrar}>
      <aside className="bg-white h-100 p-4 panel d-flex flex-column" onClick={(e) => e.stopPropagation()}>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h3 className="h4 m-0">Tu carrito</h3>
          <button className="btn-close" aria-label="Cerrar" onClick={cerrar}></button>
        </div>

        <div className="flex-grow-1 overflow-auto">
          {items.length === 0 && <p className="text-secondary">Todavía no agregas productos.</p>}
          {items.map((i) => (
            <div key={i.id} className="border-bottom py-3">
              <div className="fw-semibold">{i.nombre}</div>
              <div className="d-flex justify-content-between align-items-center mt-2">
                <div className="btn-group btn-group-sm">
                  <button className="btn btn-outline-secondary" aria-label="Quitar uno"
                    onClick={() => cambiarCantidad(i.id, i.cantidad - 1)}>−</button>
                  <span className="btn btn-outline-secondary disabled">{i.cantidad}</span>
                  <button className="btn btn-outline-secondary" aria-label="Agregar uno"
                    onClick={() => cambiarCantidad(i.id, i.cantidad + 1)}>+</button>
                </div>
                <span>{formatoPrecio(i.precio * i.cantidad)}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="d-flex justify-content-between fs-5 fw-bold py-3">
          <span>Total</span><span>{formatoPrecio(total)}</span>
        </div>
        {/* El pago se conectará después, desde un servidor */}
        <button className="btn btn-primary" disabled>Pagar (próximamente)</button>
      </aside>
    </div>
  )
}