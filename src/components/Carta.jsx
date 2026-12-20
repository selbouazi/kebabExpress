import { useEffect, useRef, useState } from 'react'
import { Plus } from 'lucide-react'
import { carta } from '../data/menuData'
import { useCarrito } from '../lib/carrito'
import { euros, necesitaElegir, precioBase } from '../lib/pedido'
import { Foto, Precio } from './Piezas'

const etiquetas = { vegetariano: 'Vegetariano', picante: 'Picante' }

function Plato({ p, ancho, anchoMovil }) {
  const { setFicha, anadir, avisar, lineas, estado } = useCarrito()
  const dentro = lineas.filter((l) => l.id === p.id).reduce((s, l) => s + l.cantidad, 0)
  const precio = precioBase(p, estado?.dia)
  const rapido = () => {
    if (necesitaElegir(p)) return setFicha({ id: p.id })
    anadir({ id: p.id, sel: {}, nota: '', cantidad: 1 })
    avisar(`${p.nombre}, añadido a tu pedido`)
  }
  return (
    <li className={`group relative flex flex-col ${anchoMovil ? 'max-lg:col-span-2' : ''} ${ancho ? 'lg:col-span-2' : ''}`}>
      <div className="relative overflow-hidden rounded-2xl bg-hoja">
        <Foto
          foto={p.foto}
          sizes={`(min-width: 1024px) ${ancho ? 610 : 295}px, ${anchoMovil ? 92 : 46}vw`}
          className={`w-full transition-transform duration-500 group-hover:scale-105 ${anchoMovil ? 'max-lg:aspect-[16/10]' : 'max-lg:aspect-[4/3]'} ${ancho ? 'difumina lg:aspect-[2.76] lg:object-contain' : 'lg:aspect-[4/3]'} ${p.agotado ? 'grayscale' : ''}`}
        />
        {dentro > 0 && (
          <span className="absolute left-2.5 top-2.5 grid h-8 min-w-8 place-items-center rounded-full bg-sol px-2 font-bold tabular-nums">
            {dentro}<span className="sr-only"> en tu pedido</span>
          </span>
        )}
        {!p.agotado && (
          <button type="button" onClick={rapido} aria-label={`Añadir ${p.nombre}`} className="absolute bottom-2.5 right-2.5 z-10 grid size-11 place-items-center rounded-full bg-papel text-tinta shadow-lg transition-colors hover:bg-sol">
            <Plus size={22} strokeWidth={2.5} aria-hidden="true" />
          </button>
        )}
      </div>
      <div className="flex flex-1 flex-col pt-3">
        <h4 className="font-bold leading-tight sm:text-lg">
          {p.agotado ? p.nombre : (
            <button type="button" onClick={() => setFicha({ id: p.id })} className="text-left after:absolute after:inset-0 after:rounded-2xl">{p.nombre}</button>
          )}
        </h4>
        {(p.desc || p.etiqueta) && (
          <p className="mt-1 text-sm leading-snug text-tinta/80 sm:text-base">
            {[p.desc, etiquetas[p.etiqueta]].filter(Boolean).join('. ')}
          </p>
        )}
        <p className="mt-auto flex items-center gap-2 pt-2">
          {p.agotado ? <span className="font-bold">Hoy no queda</span> : <Precio centimos={precio} className="text-2xl text-brasa" />}
          {precio < p.precio * 100 && <s className="text-tinta/70">{euros(p.precio * 100)}</s>}
        </p>
      </div>
    </li>
  )
}

export default function Carta() {
  const [activa, setActiva] = useState(carta[0].id)
  const carril = useRef(null)

  useEffect(() => {
    const o = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActiva(e.target.id)),
      { rootMargin: '-25% 0px -70% 0px' }
    )
    carta.forEach((c) => o.observe(document.getElementById(c.id)))
    return () => o.disconnect()
  }, [])
  useEffect(() => {
    const r = carril.current
    const a = r.querySelector('[aria-current="true"]')
    r.scrollTo({ left: a.offsetLeft - (r.clientWidth - a.offsetWidth) / 2 })
  }, [activa])

  return (
    <section id="carta" aria-labelledby="titulo-carta" className="scroll-mt-16 pb-16 lg:pb-24">
      <div className="caja">
        <h2 id="titulo-carta" className="text-5xl sm:text-7xl">La carta</h2>
      </div>
      <nav aria-label="Partes de la carta" className="sticky top-16 z-20 mt-6 bg-papel">
        <div ref={carril} className="carril caja relative flex gap-1.5 overflow-x-auto py-2.5">
          {carta.map((c) => (
            <a key={c.id} href={`#${c.id}`} aria-current={activa === c.id} className={`flex min-h-11 shrink-0 items-center rounded-full px-4 font-bold transition-colors ${activa === c.id ? 'bg-tinta text-papel' : 'hover:bg-arena'}`}>
              {c.nombre}
            </a>
          ))}
        </div>
      </nav>
      {carta.map((c) => {
        const n = c.platos.length
        // los primeros platos ocupan el doble para que no quede ninguna fila coja
        const anchos = (4 - (n % 4)) % 4
        return (
          <section key={c.id} id={c.id} aria-labelledby={`t-${c.id}`} className="caja scroll-mt-32 pt-10 lg:pt-14">
            <h3 id={`t-${c.id}`} className="text-3xl sm:text-4xl">{c.nombre}</h3>
            {c.desc && <p className="mt-1.5 text-lg text-tinta/80">{c.desc}</p>}
            <ul className="mt-5 grid grid-cols-2 gap-x-3.5 gap-y-7 lg:grid-cols-4 lg:gap-x-5 lg:gap-y-9">
              {c.platos.map((p, i) => <Plato key={p.id} p={p} ancho={i < anchos} anchoMovil={n % 2 === 1 && i === 0} />)}
            </ul>
          </section>
        )
      })}
      <p className="caja mt-12 text-tinta/80">
        Precios con IVA. Las fotos son orientativas. Si tienes alguna alergia, pregúntanos antes de pedir.
      </p>
    </section>
  )
}
