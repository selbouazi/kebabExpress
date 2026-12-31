import { resenas, valoracion } from '../data/reviewsData'
import { local } from '../data/restaurantData'

/** Lo que dicen los clientes, en bocadillos como los del cocinero. */
export default function Opiniones() {
  const [e, d] = String(valoracion.media).split('.')
  return (
    <section id="opiniones" aria-labelledby="titulo-opiniones" className="tono-noche scroll-mt-16">
      <div className="caja grid gap-12 py-16 md:grid-cols-[15rem_1fr] md:items-center lg:grid-cols-[19rem_1fr] lg:gap-20 lg:py-24">
        <div className="text-center md:text-left">
          <h2 id="titulo-opiniones" className="text-5xl lg:text-6xl">Lo dicen ellos</h2>
          <a href={local.googleMaps} target="_blank" rel="noopener noreferrer" className="group mt-6 inline-block">
            <span className="font-precio block text-[8rem] leading-none text-sol lg:text-[10rem]"><span className="sr-only">{e},{d} sobre 5</span><span aria-hidden="true">{e}’{d}</span></span>
            <span className="estrellas" style={{ '--nota': `${valoracion.media * 20}%` }} aria-hidden="true">★★★★★</span>
            <span className="mt-1 block text-lg font-bold underline underline-offset-4 group-hover:no-underline">{valoracion.total} reseñas en Google</span>
          </a>
        </div>
        <div className="grid gap-x-6 gap-y-9 sm:grid-cols-2">
          {resenas.map((r, i) => (
            <figure key={r.nombre} className={i ? '' : 'sm:col-span-2'}>
              <blockquote className={`bocadillo px-6 py-5 lg:px-8 lg:py-7 ${i ? '!bg-(--panel) text-lg !text-papel' : 'font-rotulo text-[1.45rem] italic leading-snug lg:text-[2rem]'}`}>{r.texto}</blockquote>
              <figcaption className="ml-20 mt-3 font-bold">{r.nombre}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
