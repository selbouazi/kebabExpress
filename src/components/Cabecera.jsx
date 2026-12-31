import { useEffect, useRef, useState } from 'react'
import { Menu, Phone, ShoppingBag, X } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { local } from '../data/restaurantData'
import { useCarrito } from '../lib/carrito'
import { textoEstado } from '../lib/horario'
import { euros } from '../lib/pedido'
import { Faldon } from './Piezas'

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

/** El toldo del local: el rótulo cuelga en medio y, en el móvil, se desenrolla con el menú. */
export default function Cabecera() {
  const { ajustes, unidades, total, setAbierto } = useCarrito()
  const { pathname } = useLocation()
  const [menu, setMenu] = useState(false)
  const toldo = useRef(null)
  const boton = useRef(null)
  const enCarta = pathname === '/carta'

  useEffect(() => {
    if (!menu) return
    const tecla = (e) => {
      if (e.key !== 'Escape') return
      setMenu(false)
      boton.current.focus()
    }
    const fuera = (e) => !toldo.current.contains(e.target) && setMenu(false)
    document.addEventListener('keydown', tecla)
    document.addEventListener('pointerdown', fuera)
    return () => {
      document.removeEventListener('keydown', tecla)
      document.removeEventListener('pointerdown', fuera)
    }
  }, [menu])

  return (
    <>
      {ajustes.aviso && <p className="bg-brasa px-5 py-2 text-center font-bold text-white">{ajustes.aviso}</p>}
      <header ref={toldo} className="sticky top-0 z-30 h-16 bg-noche text-papel">
        <div className="caja relative z-10 grid h-full grid-cols-[1fr_auto_1fr] items-center gap-3">
          <button ref={boton} type="button" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-controls="menu-toldo" className="-ml-2 flex min-h-11 items-center gap-2 justify-self-start rounded-full px-2 font-bold lg:hidden">
            {menu ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
            <span className="max-[359px]:sr-only">Menú</span>
          </button>
          <nav aria-label="Secciones" className="lenguetas -ml-4 hidden h-full lg:flex">
            {enlaces.map(([href, t]) => (
              <Link key={href} to={href} aria-current={pathname === href ? 'page' : undefined} className="lengueta">{t}</Link>
            ))}
          </nav>
          <Link to="/" onClick={() => setMenu(false)} aria-label="Express Kebab, ir al inicio" className={`colgado ${enCarta || menu ? 'recogido' : ''}`}>
            <img src="/rotulo.svg" alt="" width="1600" height="693" />
          </Link>
          <div className="flex items-center gap-5 justify-self-end">
            <span className="hidden whitespace-nowrap lg:block"><Estado /></span>
            <button type="button" onClick={() => setAbierto(true)} aria-label={`Tu pedido: ${unidades} ${unidades === 1 ? 'plato' : 'platos'}`} className="flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-2 rounded-full bg-sol px-3.5 font-bold text-tinta transition-colors hover:bg-white">
              <ShoppingBag size={20} aria-hidden="true" />
              {unidades > 0 && <span className="tabular-nums">{unidades}<span className="hidden sm:inline"> · {euros(total)}</span></span>}
            </button>
          </div>
        </div>
        <div className="absolute inset-x-0 top-full">
          <div id="menu-toldo" inert={!menu} className={`toldo lg:hidden ${menu ? 'bajado' : ''}`}>
            <div className="overflow-hidden bg-noche">
              <nav aria-label="Menú" className="caja grid pb-5 pt-3 text-center">
                {[['/', 'Inicio'], ...enlaces].map(([href, t]) => (
                  <Link key={href} to={href} onClick={() => setMenu(false)} className="font-rotulo border-b border-papel/15 py-3 text-3xl italic hover:text-sol">{t}</Link>
                ))}
                <Estado className="mt-5 justify-self-center" />
                <a href={`tel:${local.telefonoEnlace}`} className="boton boton-borde mt-4 justify-self-center"><Phone size={18} aria-hidden="true" /> {local.telefono}</a>
              </nav>
            </div>
          </div>
          {(!enCarta || menu) && <Faldon />}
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
