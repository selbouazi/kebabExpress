import { Link } from 'react-router-dom'
import { carta } from '../data/menuData'
import { local } from '../data/restaurantData'
import { Estado } from './Cabecera'

export const legales = [['/aviso-legal', 'Aviso legal'], ['/privacidad', 'Privacidad'], ['/cookies', 'Cookies'], ['/terminos', 'Condiciones']]

const enlace = 'inline-flex min-h-11 items-center underline-offset-4 hover:text-sol hover:underline lg:min-h-9'

export default function Pie() {
  return (
    <footer className="bg-bosque">
      <div className="caja grid gap-x-16 gap-y-10 pb-8 pt-12 md:grid-cols-[1fr_auto] lg:pt-16">
        <div>
          <p className="text-lg font-bold lg:text-xl">Llama y te lo vamos haciendo</p>
          <a href={`tel:${local.telefonoEnlace}`} className="font-precio mt-1 block w-fit whitespace-nowrap text-[clamp(3.4rem,9.5vw,8rem)] leading-[1.1] text-sol hover:text-white">{local.telefono}</a>
          <Estado className="mt-3 text-lg" />
        </div>
        <div className="grid grid-cols-2 gap-x-10 md:gap-x-14">
          <nav aria-label="La carta, en el pie">
            <p className="mb-1 font-bold text-sol">La carta</p>
            <ul>{carta.map((c) => <li key={c.id}><Link to={`/carta#${c.id}`} className={enlace}>{c.nombre}</Link></li>)}</ul>
          </nav>
          <div>
            <p className="mb-1 font-bold text-sol">El local</p>
            <address className="py-2 not-italic leading-snug">{local.calle.replace('Bloc ', 'Bloc\u00a0')}<br />{local.ciudad}</address>
            <ul>
              <li><a href={local.comoLlegar} target="_blank" rel="noopener noreferrer" className={enlace}>Cómo llegar</a></li>
              <li><Link to="/#opiniones" className={enlace}>Opiniones</Link></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="caja">
        <div className="flex flex-wrap items-center gap-x-6 border-t border-papel/15 py-4 text-sm text-papel/80">
          {legales.map(([a, t]) => <Link key={a} to={a} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">{t}</Link>)}
          <p className="py-2 md:ml-auto">La foto de la fachada está retocada con IA.</p>
        </div>
      </div>
    </footer>
  )
}
