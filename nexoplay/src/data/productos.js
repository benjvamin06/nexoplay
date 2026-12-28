// Datos de prueba. 
export const productos = [
  { id: 1, nombre: 'Astro Bot', etiqueta: 'PS5 · Juego físico', precio: 54.9, descuento: 15,
    categorias: ['juegos', 'ofertas'], img: '/img/astro.jpg',
    detalle: 'Incluye póster reversible de lanzamiento.' },
  { id: 2, nombre: 'Zelda: Echoes of Wisdom', etiqueta: 'Switch · Juego físico', precio: 49.9,
    categorias: ['juegos'], img: '/img/zelda.jpg',
    detalle: 'Aventura completa en formato físico.' },
  { id: 3, nombre: 'Consola Portátil Nexo S', etiqueta: 'Consola portátil', precio: 279,
    categorias: ['consolas'], img: '/img/consola.jpg',
    detalle: 'Pantalla de 6,5 pulgadas y 128 GB.' },
  { id: 4, nombre: 'Mando Inalámbrico DualWave', etiqueta: 'Accesorios · Mandos', precio: 59.9, descuento: 14,
    categorias: ['accesorios', 'ofertas'], img: '/img/mando.jpg',
    detalle: 'Bluetooth y USB-C, con vibración.' },
  { id: 5, nombre: 'Estuche Rígido Portátil', etiqueta: 'Accesorios · Estuches', precio: 22.9,
    categorias: ['accesorios'], img: '/img/estuche.jpg',
    detalle: 'Interior de microfibra suave.' },
]

// El banner también es un producto, así el carrito lo reconoce
export const destacado = {
  id: 100, nombre: 'Pack Consola + Mando Pro', precio: 489, precioAntes: 549.9, img: '/img/hero.jpg',
  detalle: 'Edición física lista para jugar con mando inalámbrico adicional y dos años de garantía oficial.',
}

export const categorias = [
  { clave: 'todos', nombre: 'Destacados' },
  { clave: 'juegos', nombre: 'Juegos' },
  { clave: 'consolas', nombre: 'Consolas' },
  { clave: 'accesorios', nombre: 'Accesorios' },
  { clave: 'ofertas', nombre: 'Ofertas' },
]

// Cambia la moneda 
export const formatoPrecio = (valor) =>
  new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP' }).format(valor)