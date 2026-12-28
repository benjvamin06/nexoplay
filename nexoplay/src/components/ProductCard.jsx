import { formatoPrecio } from '../data/productos.js'

export default function ProductCard({ producto, agregar, verDetalle }) {
  return (
    <article className="card h-100 tarjeta">
      <div className="card-body">
        <div className="foto"><img src={producto.img} alt={producto.nombre} /></div>
        <div className="d-flex justify-content-between mt-3">
          <small className="text-primary fw-semibold">{producto.etiqueta}</small>
          {producto.descuento && <span className="badge descuento">-{producto.descuento} %</span>}
        </div>
        <h3 className="h5 mt-1">{producto.nombre}</h3>
        <button className="btn btn-link btn-sm p-0 text-secondary" onClick={() => verDetalle(producto)}>
          Ver detalles
        </button>
      </div>
      <div className="card-footer bg-white d-flex justify-content-between align-items-center">
        <span className="fs-5">{formatoPrecio(producto.precio)}</span>
        <button className="btn btn-primary btn-sm" onClick={() => agregar(producto)}>
          <i className="bi bi-cart-plus"></i> Añadir
        </button>
      </div>
    </article>
  )
}