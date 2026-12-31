import { resenas, valoracion } from '../data/reviewsData'
import { local } from '../data/restaurantData'
import { Comida } from './Piezas'

const kebab = { foto: 'kebab-completo', sizes: '130px', className: 'aspect-[655/420] w-full' }

/** La nota de Google, contada en kebabs en vez de estrellas, y lo que dicen los clientes. */
export default function Opiniones() {
  const nota = String(valoracion.media).replace('.', ',')
  return (
    <section id="opiniones" aria-labelledby="titulo-opiniones">
      <div className="caja py-10 lg:py-16">
        <h2 id="titulo-opiniones" className="titulo">{nota} kebabs de 5</h2>
        <a href={local.googleMaps} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-11 items-center text-lg font-bold underline decoration-sol decoration-2 underline-offset-4 hover:text-sol lg:text-xl">Es nuestra nota en Google, con {valoracion.total} reseñas</a>
        <div className="mt-4 flex max-w-3xl gap-1.5 sm:gap-4" aria-hidden="true">
          {[0, 1, 2, 3, 4].map((i) => {
            const falta = 100 - Math.min(1, Math.max(0, valoracion.media - i)) * 100
            return (
              <div key={i} className="relative flex-1">
                <div className="opacity-25 grayscale"><Comida {...kebab} /></div>
                <div className="absolute inset-0" style={{ clipPath: `inset(0 ${falta}% 0 0)` }}><Comida {...kebab} /></div>
              </div>
            )
          })}
        </div>
        <div className="mt-10 grid gap-8 md:grid-cols-3 lg:mt-14 lg:gap-12">
          {resenas.map((r) => (
            <figure key={r.nombre} className="border-t-2 border-sol pt-5">
              <blockquote className="text-lg lg:text-xl">{r.texto}</blockquote>
              <figcaption className="mt-3 font-bold text-sol">{r.nombre}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
