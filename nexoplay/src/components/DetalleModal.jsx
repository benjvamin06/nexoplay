import { formatoPrecio } from '../data/productos.js'

export default function DetalleModal({ producto, agregar, cerrar }) {
  return (
    <div className="fondo d-flex align-items-center justify-content-center p-3" onClick={cerrar}>
      {/* stopPropagation: un clic dentro de la ventana no la cierra */}
      <div className="bg-white rounded-3 p-4 ventana" role="dialog" aria-modal="true"
        onClick={(e) => e.stopPropagation()}>
        <div className="d-flex justify-content-between gap-3">
          <h3 className="h4">{producto.nombre}</h3>
          <button className="btn-close" aria-label="Cerrar" onClick={cerrar}></button>
        </div>
        <p className="text-secondary">{producto.detalle}</p>
        <div className="d-flex justify-content-between align-items-center border-top pt-3">
          <span className="fs-3">{formatoPrecio(producto.precio)}</span>
          <button className="btn btn-primary" onClick={() => { agregar(producto); cerrar() }}>
            Añadir al carrito
          </button>
        </div>
      </div>
    </div>
  )
}