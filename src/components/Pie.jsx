import { Link } from 'react-router-dom'
import { local } from '../data/restaurantData'
import { useCarrito } from '../lib/carrito'
import { IconoWhatsApp } from './Piezas'

export const legales = [['/aviso-legal', 'Aviso legal'], ['/privacidad', 'Privacidad'], ['/cookies', 'Cookies'], ['/terminos', 'Condiciones']]

export default function Pie() {
  const { unidades } = useCarrito()
  return (
    <footer className={`bg-noche text-papel ${unidades ? 'pb-24' : ''}`}>
      <div className="mantel cinta" aria-hidden="true" />
      <div className="caja flex flex-col items-center py-12 text-center">
        <img src="/rotulo.svg" alt="Express Kebab" loading="lazy" width="1600" height="693" className="w-full max-w-xs" />
        <a href={`tel:${local.telefonoEnlace}`} className="font-rotulo mt-6 inline-flex min-h-11 items-center gap-3 text-3xl italic text-sol sm:text-4xl"><IconoWhatsApp size="0.95em" /> {local.telefono}</a>
        <p className="mt-2 text-lg">{local.direccion}</p>
      </div>
      <nav aria-label="Textos legales" className="caja flex flex-wrap justify-center gap-x-6 pb-6">
        {legales.map(([a, t]) => <Link key={a} to={a} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">{t}</Link>)}
      </nav>
      <p className="px-5 pb-6 text-center text-sm text-papel/75">La foto de la fachada está retocada con IA.</p>
    </footer>
  )
}
