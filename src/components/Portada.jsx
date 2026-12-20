import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { plato } from '../data/menuData'
import { useCarrito } from '../lib/carrito'
import { precioBase } from '../lib/pedido'
import { Precio } from './Piezas'

const colores = {
  sol: { fondo: '#FCC917', palabra: '#CF2F1A', texto: '#14301C', boton: 'boton-rojo' },
  brasa: { fondo: '#CF2F1A', palabra: '#FCC917', texto: '#FFF6E3', boton: 'bg-sol text-tinta hover:bg-white' },
  hoja: { fondo: '#1A4824', palabra: '#FFF6E3', texto: '#FFF6E3', boton: 'bg-sol text-tinta hover:bg-white' },
}

/* k: tamaño de la palabra para que ocupe el ancho de la pantalla */
const laminas = [
  { foto: 'kebab', palabra: 'Kebab', k: 23.5, color: 'sol', id: 'kebab-completo' },
  { foto: 'durum', palabra: 'Durum', k: 21.5, color: 'brasa', id: 'durum-completo' },
  { foto: 'pizza', palabra: 'Pizza', k: 26, color: 'hoja', id: 'pizza-mixta', nombre: 'Pizzas', desc: 'Doce para elegir, con los ingredientes extra que quieras', href: '#pizzas' },
  { foto: 'taco', palabra: 'Taco', k: 29, color: 'sol', id: 'taco' },
  { foto: 'doner-box', palabra: 'Doner', k: 22, color: 'brasa', id: 'doner-box' },
  { foto: 'burger', palabra: 'Burger', k: 18.5, color: 'hoja', id: 'burger-pollo' },
]

function Lamina({ l, entra, primera }) {
  const c = colores[l.color]
  return (
    <div className={`lamina ${entra ? 'entra' : ''}`} style={{ background: c.fondo, '--k': l.k }} aria-hidden="true">
      <span className="palabra font-rotulo" style={{ color: c.palabra }}>{l.palabra}</span>
      <div className="producto isolate">
        <img src={`/portada/${l.foto}.webp`} srcSet={`/portada/${l.foto}-m.webp 560w, /portada/${l.foto}.webp 1000w`} sizes="(min-width: 1024px) 46vw, 88vw" alt="" fetchPriority={primera ? 'high' : 'auto'} />
      </div>
    </div>
  )
}

export default function Portada() {
  const { setFicha, ficha, abierto, estado } = useCarrito()
  const [{ i, antes }, setVista] = useState({ i: 0, antes: null })
  const [auto, setAuto] = useState(() => !matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [visible, setVisible] = useState(true)
  const caja = useRef(null)
  const toque = useRef(null)
  const quieta = !auto || !visible || !!ficha || abierto

  const ir = (n) => setVista((v) => (n === v.i ? v : { i: (n + laminas.length) % laminas.length, antes: v.i }))
  const elegir = (n) => { setAuto(false); ir(n) }

  useEffect(() => {
    const o = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.4 })
    o.observe(caja.current)
    return () => o.disconnect()
  }, [])
  useEffect(() => {
    if (quieta) return
    const t = setTimeout(() => {
      const n = (i + 1) % laminas.length
      // no se cambia de plato hasta que su foto está lista
      const im = new Image()
      im.sizes = '(min-width: 1024px) 46vw, 88vw'
      im.srcset = `/portada/${laminas[n].foto}-m.webp 560w, /portada/${laminas[n].foto}.webp 1000w`
      im.decode().catch(() => {}).then(() => !document.hidden && setVista((v) => (v.i === i ? { i: n, antes: i } : v)))
    }, 5000)
    return () => clearTimeout(t)
  }, [i, quieta])

  const l = laminas[i]
  const c = colores[l.color]
  const p = plato(l.id)
  return (
    <section
      id="inicio"
      ref={caja}
      aria-label="Express Kebab"
      className="relative -mt-16 h-[max(40rem,100svh)] touch-pan-y overflow-hidden transition-colors duration-700"
      style={{ color: c.texto }}
      onPointerDown={(e) => { toque.current = e.clientX }}
      onPointerUp={(e) => {
        const d = e.clientX - (toque.current ?? e.clientX)
        toque.current = null
        if (Math.abs(d) > 50) elegir(i + (d < 0 ? 1 : -1))
      }}
      onDragStart={(e) => e.preventDefault()}
    >
      {antes !== null && <Lamina key={`a${antes}`} l={laminas[antes]} />}
      <Lamina key={i} l={l} entra={antes !== null} primera={antes === null} />

      <div className="caja pointer-events-none absolute inset-x-0 bottom-0 flex flex-col gap-4 pb-5 *:pointer-events-auto lg:flex-row lg:items-end lg:justify-between lg:pb-10">
        <div className="lg:w-80">
          <h1 className="text-[1.35rem] lg:text-3xl">Kebab, tacos y pizza recién hechos en Santa Oliva</h1>
          <div key={i} className="cambia mt-3 flex items-end justify-between gap-4 lg:mt-6 lg:block">
            <div>
              <p className="text-lg font-bold">{l.nombre ?? p.nombre}</p>
              <p className="hidden lg:block">{l.desc ?? p.desc}</p>
            </div>
            <Precio centimos={precioBase(p, estado?.dia)} className="text-4xl lg:mt-3 lg:text-6xl" />
          </div>
          <div className="mt-3 flex gap-2.5 lg:mt-5">
            {l.href ? (
              <a href={l.href} className={`boton flex-1 ${c.boton}`}>Elegir pizza</a>
            ) : (
              <button type="button" onClick={() => setFicha({ id: l.id })} className={`boton flex-1 ${c.boton}`}>Añadir al pedido</button>
            )}
            <a href="#carta" className="boton boton-borde">Ver carta</a>
          </div>
        </div>
        <div className="flex items-center justify-between gap-1 lg:justify-end lg:gap-2">
          {laminas.map((x, n) => (
            <button key={x.foto} type="button" onClick={() => elegir(n)} aria-label={`Ver ${x.palabra}`} aria-current={n === i} className={`size-12 rounded-full p-1.5 transition-colors lg:size-16 lg:p-2 ${n === i ? 'bg-papel' : 'bg-black/15 hover:bg-black/30'}`}>
              <img src={`/portada/${x.foto}-m.webp`} alt="" loading="lazy" className="size-full object-contain" />
            </button>
          ))}
          <button type="button" onClick={() => setAuto(!auto)} aria-label={auto ? 'Parar el pase de platos' : 'Pasar los platos solos'} className="grid size-11 place-items-center rounded-full hover:bg-black/15">
            {auto ? <Pause size={20} aria-hidden="true" /> : <Play size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </section>
  )
}
