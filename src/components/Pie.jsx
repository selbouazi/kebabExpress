import { Link } from 'react-router-dom'
import { local } from '../data/restaurantData'
import { resumenHorario } from '../lib/horario'
import { useCarrito } from '../lib/carrito'

const legales = [['/aviso-legal', 'Aviso legal'], ['/privacidad', 'Privacidad'], ['/cookies', 'Cookies'], ['/terminos', 'Condiciones']]

export default function Pie() {
  const { unidades } = useCarrito()
  return (
    <footer className={`bg-noche text-papel ${unidades ? 'pb-20' : ''}`}>
      <div className="caja flex flex-col gap-8 py-12 sm:flex-row sm:items-center sm:justify-between">
        <img src="/logo.webp" alt="Express Kebab" loading="lazy" width="288" height="303" className="w-32" />
        <div className="sm:text-right">
          <p>{local.direccion}</p>
          {resumenHorario().map((h) => <p key={h.dias}>{h.dias}, {h.horas}</p>)}
          <a href={`tel:${local.telefonoEnlace}`} className="font-rotulo inline-flex min-h-11 items-center text-3xl text-sol">{local.telefono}</a>
        </div>
      </div>
      <nav aria-label="Textos legales" className="caja flex flex-wrap gap-x-6 pb-6">
        {legales.map(([a, t]) => <Link key={a} to={a} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">{t}</Link>)}
      </nav>
    </footer>
  )
}
