import { destacado, formatoPrecio } from '../data/productos.js'

export default function Hero({ agregar }) {
  return (
    <section className="row g-0 align-items-center bg-white border mb-5">
      <div className="col-md-5 p-4 p-lg-5 entrada">
        <span className="badge bg-light text-primary">Destacado de la semana</span>
        <h1 className="my-3">{destacado.nombre}</h1>
        <p className="text-secondary">{destacado.detalle}</p>
        <div className="d-flex align-items-center gap-4">
          <div>
            <small className="text-secondary text-decoration-line-through">
              {formatoPrecio(destacado.precioAntes)}
            </small>
            <div className="fs-2 fw-bold">{formatoPrecio(destacado.precio)}</div>
          </div>
          <button className="btn btn-primary btn-lg" onClick={() => agregar(destacado)}>
            Comprar ahora
          </button>
        </div>
      </div>
      <div className="col-md-7">
        <img src={destacado.img} alt={destacado.nombre} className="img-fluid w-100 zoom-entrada" />
      </div>
    </section>
  )
}