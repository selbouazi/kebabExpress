import { useState } from 'react'
import { useCarrito } from '../lib/carrito'
import { euros, precioBase } from '../lib/pedido'
import { Comida } from './Piezas'

const partes = (p) => p.desc.match(/^Nº (\d+)\.? ?(.*)$/).slice(1)

/** Las pizzas, por número como en el folleto. */
export default function Pizzas({ platos }) {
  const { setFicha, lineas, estado } = useCarrito()
  const [vista, setVista] = useState(platos[platos.length - 1])
  const [num] = partes(vista)
  return (
    <div className="mt-6 grid gap-8 lg:mt-12 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
      <div className="hidden lg:block">
        <div className="sticky top-44">
          <div className="sol px-2 [--sol:88%]">
            <Comida key={vista.id} foto={vista.foto} sizes="600px" className="gira mx-auto aspect-square w-full" />
          </div>
          <p className="font-rotulo mt-2 text-center text-3xl italic"><span className="text-brasa">{num}</span>&ensp;{vista.nombre}</p>
        </div>
      </div>
      <div>
        <ul>
          {platos.map((p) => {
            const [n, desc] = partes(p)
            const dentro = lineas.filter((l) => l.id === p.id).reduce((s, l) => s + l.cantidad, 0)
            return (
              <li key={p.id} className="border-b border-tinta/15">
                <button type="button" disabled={p.agotado} onClick={() => setFicha({ id: p.id })} onMouseEnter={() => setVista(p)} onFocus={() => setVista(p)} className="group -mx-3 flex w-[calc(100%+1.5rem)] items-center gap-3 rounded-2xl px-3 py-2 text-left transition-colors hover:bg-sol disabled:opacity-60 lg:gap-5 lg:py-3.5">
                  <span className="font-rotulo w-9 shrink-0 text-2xl italic text-brasa lg:w-14 lg:text-4xl"><span className="sr-only">Número </span>{n}</span>
                  <Comida foto={p.foto} sizes="90px" className="h-16 w-[5.2rem] shrink-0 lg:hidden" />
                  <span className="min-w-0 flex-1">
                    <span className="block text-lg font-bold leading-tight lg:text-xl">{p.nombre}</span>
                    {desc && <span className="block text-[.95rem] leading-tight text-(--suave)">{desc}</span>}
                  </span>
                  {dentro > 0 && <span className="grid h-7 min-w-7 place-items-center rounded-full bg-brasa px-1.5 text-sm font-bold text-white">{dentro}<span className="sr-only"> en tu pedido</span></span>}
                  <span className="shrink-0 text-lg font-bold tabular-nums">{p.agotado ? 'Hoy no' : euros(precioBase(p, estado?.dia))}</span>
                </button>
              </li>
            )
          })}
        </ul>
        <p className="mt-6 text-(--suave)">De la 1 a la 5 entran en el menú. De la 8 a la 12, por 1 € más. Cada ingrediente extra, 0,50 €.</p>
      </div>
    </div>
  )
}
