import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { carta, plato } from '../data/menuData'
import { useCarrito } from '../lib/carrito'
import Plato from './Plato'

const elegidos = ['menu-kebab', 'durum-completo', 'doner-box', 'burger-ternera']

/** Un bocado de la carta; el resto, en su página. */
export default function Destacados() {
  useCarrito() // se vuelve a pintar si el panel cambia precios
  return (
    <section id="destacados" aria-labelledby="titulo-destacados" className="tono-noche scroll-mt-16">
      <div className="caja py-14 lg:py-24">
        <h2 id="titulo-destacados" className="titulo">Lo que más destaca</h2>
        <ul className="mt-6 grid grid-cols-2 gap-x-3.5 gap-y-6 lg:mt-10 lg:grid-cols-4 lg:gap-x-6">
          {elegidos.map((id) => <Plato key={id} p={plato(id)} titulo="h3" />)}
        </ul>
        <div className="mt-12 flex flex-col items-center gap-6 lg:mt-16">
          <Link to="/carta" className="boton boton-sol w-full text-lg sm:w-auto sm:px-12">Ver toda la carta <ArrowRight size={20} aria-hidden="true" /></Link>
          <nav aria-label="Ir a una parte de la carta" className="flex flex-wrap justify-center gap-x-6">
            {carta.map((c) => <Link key={c.id} to={`/carta#${c.id}`} className="inline-flex min-h-11 items-center font-bold underline-offset-4 hover:text-sol hover:underline">{c.nombre}</Link>)}
          </nav>
        </div>
      </div>
    </section>
  )
}
