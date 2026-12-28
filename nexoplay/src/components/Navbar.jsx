export default function Navbar({ unidades, busqueda, setBusqueda, abrirCarrito }) {
  return (
    <header className="sticky-top bg-white border-bottom">
      <div className="container py-3 d-flex flex-wrap align-items-center justify-content-between gap-3">
        <a href="/" className="logo"><i className="bi bi-controller"></i> NexoPlay</a>

        <input type="search" className="form-control buscador" maxLength={50}
          placeholder="Buscar Zelda, mando, estuche..." aria-label="Buscar productos"
          value={busqueda} onChange={(e) => setBusqueda(e.target.value)} />

        <button className="btn btn-outline-secondary" onClick={abrirCarrito}>
          <i className="bi bi-cart3"></i> Carrito{' '}
          {/* "key" hace que la animación se repita cada vez que cambia el número */}
          <span key={unidades} className="badge bg-primary latido">{unidades}</span>
        </button>
      </div>
    </header>
  )
}