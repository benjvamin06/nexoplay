import ProductCard from './ProductCard.jsx'
import { productos, categorias } from '../data/productos.js'

export default function Catalogo({ filtro, setFiltro, busqueda, agregar, verDetalle }) {
  const texto = busqueda.trim().toLowerCase()
  const visibles = productos.filter((p) =>
    (filtro === 'todos' || p.categorias.includes(filtro)) &&
    p.nombre.toLowerCase().includes(texto)
  )

  return (
    <section>
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <h2 className="m-0">Videojuegos y equipo destacado</h2>
        <div className="d-flex flex-wrap gap-2">
          {categorias.map((c) => (
            <button key={c.clave} onClick={() => setFiltro(c.clave)}
              className={'btn btn-sm ' + (filtro === c.clave ? 'btn-primary' : 'btn-outline-secondary')}>
              {c.nombre}
            </button>
          ))}
        </div>
      </div>

      <div className="row g-4">
        {visibles.map((p, orden) => (
          <div key={filtro + p.id} className="col-sm-6 col-lg-4 subir"
            style={{ animationDelay: orden * 0.08 + 's' }}>
            <ProductCard producto={p} agregar={agregar} verDetalle={verDetalle} />
          </div>
        ))}
      </div>

      {visibles.length === 0 && (
        <p className="text-center text-secondary py-5">Sin resultados para tu búsqueda</p>
      )}
    </section>
  )
}