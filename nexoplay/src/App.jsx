import { useEffect, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Catalogo from './components/Catalogo.jsx'
import DetalleModal from './components/DetalleModal.jsx'
import Carrito from './components/Carrito.jsx'
import { productos, destacado } from './data/productos.js'

const todos = [...productos, destacado]
const MAXIMO = 10 // máximo de unidades por producto

// Lee el carrito guardado y descarta cualquier dato alterado
function leerCarrito() {
  try {
    const guardado = JSON.parse(localStorage.getItem('carrito')) || {}
    return Object.fromEntries(
      Object.entries(guardado).filter(([id, cantidad]) =>
        todos.some((p) => p.id === Number(id)) &&
        Number.isInteger(cantidad) && cantidad >= 1 && cantidad <= MAXIMO
      )
    )
  } catch {
    return {}
  }
}

export default function App() {
  const [carrito, setCarrito] = useState(leerCarrito) // { idProducto: cantidad }
  const [filtro, setFiltro] = useState('todos')
  const [busqueda, setBusqueda] = useState('')
  const [detalle, setDetalle] = useState(null)
  const [verCarrito, setVerCarrito] = useState(false)
  const [aviso, setAviso] = useState('')

  // Se guarda solo ID y cantidad, nunca el precio
  useEffect(() => {
    localStorage.setItem('carrito', JSON.stringify(carrito))
  }, [carrito])

  // El aviso desaparece solo
  useEffect(() => {
    if (!aviso) return
    const reloj = setTimeout(() => setAviso(''), 2200)
    return () => clearTimeout(reloj)
  }, [aviso])

  // Si la cantidad llega a 0 se quita; nunca es negativa ni pasa el máximo
  function cambiarCantidad(id, cantidad) {
    setCarrito((actual) => {
      const nuevo = { ...actual }
      if (cantidad <= 0) delete nuevo[id]
      else nuevo[id] = Math.min(cantidad, MAXIMO)
      return nuevo
    })
  }

  function agregar(producto) {
    cambiarCantidad(producto.id, (carrito[producto.id] || 0) + 1)
    setAviso('Añadido: ' + producto.nombre)
  }

  // El precio siempre sale del catálogo
  const items = Object.entries(carrito).map(([id, cantidad]) => ({
    ...todos.find((p) => p.id === Number(id)),
    cantidad,
  }))
  const unidades = items.reduce((suma, i) => suma + i.cantidad, 0)

  return (
    <>
      <Navbar unidades={unidades} busqueda={busqueda} setBusqueda={setBusqueda}
        abrirCarrito={() => setVerCarrito(true)} />

      <main className="container py-4">
        <Hero agregar={agregar} />
        <Catalogo filtro={filtro} setFiltro={setFiltro} busqueda={busqueda}
          agregar={agregar} verDetalle={setDetalle} />
      </main>

      {detalle && (
        <DetalleModal producto={detalle} agregar={agregar} cerrar={() => setDetalle(null)} />
      )}
      {verCarrito && (
        <Carrito items={items} cambiarCantidad={cambiarCantidad} cerrar={() => setVerCarrito(false)} />
      )}
      {aviso && <div className="aviso" role="status">{aviso}</div>}
    </>
  )
}