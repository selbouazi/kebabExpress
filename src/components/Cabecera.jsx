import { ShoppingBag } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { local } from '../data/restaurantData'
import { useCarrito } from '../lib/carrito'
import { textoEstado } from '../lib/horario'
import { euros } from '../lib/pedido'

export function Estado({ className = '' }) {
  const { estado } = useCarrito()
  return (
    <span className={`inline-flex items-center gap-2 font-bold ${className}`}>
      <span className={`size-2.5 shrink-0 rounded-full ${estado?.abierto ? 'bg-[#4FC46B]' : 'bg-sol'}`} aria-hidden="true" />
      {textoEstado(estado)}
    </span>
  )
}

/** La barra: el logo, los sitios de siempre con la letra de los títulos y el pedido. */
export default function Cabecera() {
  const { ajustes, unidades, total, setAbierto, aviso } = useCarrito()
  const { pathname } = useLocation()
  return (
    <>
      {ajustes.aviso && <p className="bg-brasa px-5 py-2 text-center font-bold text-white">{ajustes.aviso}</p>}
      <header className="barra">
        <p role="status" className="sr-only">{aviso.texto}</p>
        <nav aria-label="Principal" className="caja barra-dentro">
          <Link to="/" aria-label="Express Kebab, ir al inicio" className="barra-logo"><img src="/rotulo.svg" alt="" width="1600" height="693" /></Link>
          <Link to="/carta" aria-current={pathname === '/carta' ? 'page' : undefined} className="barra-enlace"><span className="hidden md:inline">La&nbsp;</span>carta</Link>
          <Link to="/#donde" className="barra-enlace">Dónde<span className="hidden md:inline">&nbsp;estamos</span></Link>
          <Link to="/#opiniones" className="barra-enlace max-md:!hidden">Opiniones</Link>
          <a href={`tel:${local.telefonoEnlace}`} className="barra-enlace max-[359px]:!hidden md:max-lg:!hidden"><span className="md:hidden">Llamar</span><span className="hidden md:inline">{local.telefono}</span></a>
          <button key={aviso.n} type="button" onClick={() => setAbierto(true)} aria-label={`Tu pedido: ${unidades} ${unidades === 1 ? 'plato' : 'platos'}`} className={`flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-lg bg-sol px-3 font-bold text-tinta transition-colors hover:bg-white md:px-4 ${unidades ? 'salta' : ''}`}>
            <ShoppingBag size={20} aria-hidden="true" />
            <span className={`tabular-nums ${unidades ? '' : 'max-md:hidden'}`}>{unidades ? euros(total) : 'Tu pedido'}</span>
          </button>
        </nav>
      </header>
    </>
  )
}
