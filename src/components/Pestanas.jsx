import { useEffect, useRef, useState } from 'react'
import { Faldon } from './Piezas'

/** Tira de botones pegada arriba que marca la parte de la página que se está viendo. */
export default function Pestanas({ partes, nombre }) {
  const [activa, setActiva] = useState(partes[0].id)
  const carril = useRef(null)

  useEffect(() => {
    const o = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActiva(e.target.id)),
      { rootMargin: '-25% 0px -70% 0px' }
    )
    partes.forEach((c) => o.observe(document.getElementById(c.id)))
    return () => o.disconnect()
  }, [partes])
  useEffect(() => {
    const r = carril.current
    const a = r.querySelector('[aria-current="true"]')
    r.scrollTo({ left: a.offsetLeft - (r.clientWidth - a.offsetWidth) / 2 })
  }, [activa])

  return (
    <nav aria-label={nombre} className="sticky top-16 z-20 border-t border-white/10 bg-noche text-papel">
      <div ref={carril} className="carril caja relative flex gap-1 overflow-x-auto py-2 xl:justify-center">
        {partes.map((c) => (
          <a key={c.id} href={`#${c.id}`} aria-current={activa === c.id} className={`flex min-h-11 shrink-0 items-center rounded-full px-4 font-bold transition-colors lg:px-5 ${activa === c.id ? 'bg-sol text-tinta' : 'hover:text-sol'}`}>
            {c.nombre}
          </a>
        ))}
      </div>
      <div className="absolute inset-x-0 top-full"><Faldon /></div>
    </nav>
  )
}
