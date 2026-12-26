import { plato } from '../data/menuData'
import { useCarrito } from '../lib/carrito'
import { euros, precioBase } from '../lib/pedido'
import { Comida, Precio } from './Piezas'

const etiquetas = { vegetariano: 'Vegetariano', picante: 'Picante' }

export default function Plato({ p, ancho, anchoMovil, titulo: Titulo = 'h4' }) {
  const { setFicha, lineas, estado } = useCarrito()
  const dentro = lineas.filter((l) => l.id === p.id).reduce((s, l) => s + l.cantidad, 0)
  const vale = precioBase(p, estado?.dia)
  const menu = p.menu && plato(p.menu)
  const texto = [p.desc, etiquetas[p.etiqueta]].filter(Boolean).join('. ')
  return (
    <li className={`plato [--sale:2.25rem] lg:[--sale:3.5rem] ${anchoMovil ? 'max-lg:col-span-2' : ''} ${ancho === 2 ? 'lg:col-span-2' : ''}`}>
      <div className={`relative -mt-9 px-3 lg:-mt-14 lg:px-5 ${anchoMovil ? 'h-52' : 'h-34 sm:h-48'} ${ancho ? 'lg:h-auto lg:min-h-64 lg:flex-1' : 'lg:h-56'}`}>
        <Comida foto={p.foto} sizes={`(min-width: 1024px) ${ancho ? 420 : 290}px, ${anchoMovil ? 80 : 44}vw`} className={`mx-auto size-full object-bottom ${ancho ? 'lg:absolute lg:inset-0' : ''} ${p.agotado ? 'grayscale' : ''}`} />
        {dentro > 0 && (
          <span className="absolute left-3 top-9 grid h-8 min-w-8 place-items-center rounded-full bg-brasa px-2 font-bold text-white lg:left-5 lg:top-16">
            {dentro}<span className="sr-only"> en tu pedido</span>
          </span>
        )}
      </div>
      <div className={`relative flex flex-col px-4 pb-4 pt-4 lg:px-6 lg:pb-6 lg:pt-5 ${ancho ? 'lg:flex-row lg:items-end lg:justify-between lg:gap-8' : 'flex-1'}`}>
        <div>
          <Titulo className="text-[1.12rem] leading-[1.15] sm:text-[1.4rem]">
            {p.agotado ? p.nombre : (
              <button type="button" onClick={() => setFicha({ id: p.id })} className="text-left before:absolute before:inset-x-0 before:-top-60 before:bottom-0 before:z-[1] before:rounded-3xl">{p.nombre}</button>
            )}
          </Titulo>
          {texto && <p className="mt-1 text-[.95rem] leading-snug text-(--suave) sm:text-base">{texto}</p>}
        </div>
        <div className={`mt-auto flex flex-wrap items-end justify-between gap-x-3 pt-3 ${ancho ? 'lg:mt-0 lg:flex-col lg:items-end lg:pt-0' : ''}`}>
          {p.agotado ? <span className="font-bold">Hoy no queda</span> : (
            <span className="flex items-end gap-2">
              <Precio centimos={vale} className="text-[2rem] text-(--precio) sm:text-[2.6rem]" />
              {vale < p.precio * 100 && <s className="text-(--suave)">{euros(p.precio * 100)}</s>}
            </span>
          )}
          {menu && !menu.agotado && (
            <button type="button" onClick={() => setFicha({ id: menu.id })} className="relative z-[2] -mb-2 min-h-11 whitespace-nowrap text-sm font-bold underline decoration-(--precio) decoration-2 underline-offset-4 hover:text-(--precio) sm:text-base">
              Menú {euros(menu.precio * 100)}
            </button>
          )}
        </div>
      </div>
    </li>
  )
}
