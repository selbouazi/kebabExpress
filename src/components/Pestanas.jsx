import { useEffect, useRef, useState } from 'react'

/** Qué parte de la página se está viendo. */
export function useParteVista(partes) {
  const [vista, setVista] = useState(partes[0].id)
  useEffect(() => {
    const o = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setVista(e.target.id)),
      { rootMargin: '-30% 0px -65% 0px' }
    )
    partes.forEach((c) => o.observe(document.getElementById(c.id)))
    return () => o.disconnect()
  }, [partes])
  return vista
}

/** Tira de botones pegada arriba que marca la parte de la página que se está viendo. */
export default function Pestanas({ partes, nombre }) {
  const activa = useParteVista(partes)
  const carril = useRef(null)

  useEffect(() => {
    const r = carril.current
    const a = r.querySelector('[aria-current="true"]')
    r.scrollTo({ left: a.offsetLeft - (r.clientWidth - a.offsetWidth) / 2 })
  }, [activa])

  return (
    <nav aria-label={nombre} className="sticky top-16 z-20 border-t border-white/10 bg-bosque text-papel">
      <div ref={carril} className="carril caja relative flex gap-1 overflow-x-auto py-2 xl:justify-center">
        {partes.map((c) => (
          <a key={c.id} href={`#${c.id}`} aria-current={activa === c.id} className={`flex min-h-11 shrink-0 items-center rounded-lg px-4 font-bold transition-colors lg:px-5 ${activa === c.id ? 'bg-sol text-tinta' : 'hover:text-sol'}`}>
            {c.nombre}
          </a>
        ))}
      </div>
    </nav>
  )
}
