import { resenas, valoracion } from '../data/reviewsData'
import { local } from '../data/restaurantData'

export default function Opiniones() {
  const [e, d] = String(valoracion.media).split('.')
  const [primera, ...otras] = resenas
  return (
    <section id="opiniones" aria-labelledby="titulo-opiniones" className="scroll-mt-16 bg-papel">
      <div className="caja grid gap-10 py-16 lg:grid-cols-[auto_1fr] lg:gap-24 lg:py-28">
        <div className="text-center lg:text-left">
          <h2 id="titulo-opiniones" className="sr-only">Opiniones</h2>
          <a href={local.googleMaps} target="_blank" rel="noopener noreferrer" className="group inline-grid size-60 place-content-center rounded-full bg-sol text-center lg:size-80">
            <span className="font-precio text-8xl leading-none lg:text-[8.5rem]"><span className="sr-only">{e},{d} sobre 5</span><span aria-hidden="true">{e}’{d}</span></span>
            <span className="mt-2 font-bold underline-offset-4 group-hover:underline">{valoracion.total} reseñas en Google</span>
          </a>
        </div>
        <div className="grid content-center gap-10">
          <figure>
            <blockquote className="font-rotulo text-[1.6rem] italic leading-snug lg:text-[2.4rem]">{primera.texto}</blockquote>
            <figcaption className="mt-4 font-bold text-brasa">{primera.nombre}</figcaption>
          </figure>
          <div className="grid gap-8 sm:grid-cols-2 lg:gap-12">
            {otras.map((r) => (
              <figure key={r.nombre}>
                <blockquote className="text-lg">{r.texto}</blockquote>
                <figcaption className="mt-2 font-bold text-brasa">{r.nombre}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
