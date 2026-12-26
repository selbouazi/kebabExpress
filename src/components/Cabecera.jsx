import { ShoppingBag } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCarrito } from '../lib/carrito'
import { textoEstado } from '../lib/horario'
import { euros } from '../lib/pedido'

const enlaces = [['/carta', 'La carta'], ['/#opiniones', 'Opiniones'], ['/#donde', 'Dónde estamos']]

export function Estado({ className = '' }) {
  const { estado } = useCarrito()
  return (
    <span className={`inline-flex items-center gap-2 font-bold ${className}`}>
      <span className={`size-2.5 shrink-0 rounded-full ${estado?.abierto ? 'bg-[#4FC46B]' : 'bg-sol'}`} aria-hidden="true" />
      {textoEstado(estado)}
    </span>
  )
}

export default function Cabecera() {
  const { ajustes, unidades, total, setAbierto } = useCarrito()
  return (
    <>
    {ajustes.aviso && <p className="bg-brasa px-5 py-2 text-center font-bold text-white">{ajustes.aviso}</p>}
    <header className="sticky top-0 z-30 h-16 bg-noche text-papel">
      <div className="caja flex h-full items-center gap-4">
        <Link to="/" aria-label="Express Kebab, ir al inicio" className="shrink-0">
          <img src="/rotulo.svg" alt="" width="1600" height="693" className="h-12 w-auto max-w-none" />
        </Link>
        <nav aria-label="Secciones" className="hidden gap-1 lg:flex">
          {enlaces.map(([href, t]) => (
            <Link key={href} to={href} className="flex min-h-11 items-center px-3 font-bold hover:text-sol">{t}</Link>
          ))}
        </nav>
        <Estado className="ml-auto text-sm sm:text-base" />
        <button type="button" onClick={() => setAbierto(true)} aria-label={`Tu pedido: ${unidades} ${unidades === 1 ? 'plato' : 'platos'}`} className="flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-2 rounded-full bg-sol px-3.5 font-bold text-tinta transition-colors hover:bg-white">
          <ShoppingBag size={20} aria-hidden="true" />
          {unidades > 0 && <span className="tabular-nums">{unidades}<span className="hidden sm:inline"> · {euros(total)}</span></span>}
        </button>
      </div>
    </header>
    </>
  )
}

/** En el móvil, el pedido siempre a mano abajo. */
export function BarraPedido() {
  const { unidades, total, setAbierto, aviso } = useCarrito()
  return (
    <>
      <p role="status" className="sr-only">{aviso.texto}</p>
      {unidades > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-30 p-3 lg:inset-x-auto lg:bottom-3 lg:right-3">
          <button key={aviso.n} type="button" onClick={() => setAbierto(true)} className="boton boton-rojo salta w-full justify-between gap-6">
            <span>Ver pedido ({unidades})</span>
            <span className="tabular-nums">{euros(total)}</span>
          </button>
        </div>
      )}
    </>
  )
}
