import { Star } from 'lucide-react'
import { resenas, valoracion } from '../data/reviewsData'
import { local } from '../data/restaurantData'

export default function Opiniones() {
  const nota = String(valoracion.media).replace('.', ',')
  return (
    <section id="opiniones" aria-labelledby="titulo-opiniones" className="scroll-mt-16 bg-hoja text-papel">
      <div className="caja grid gap-10 py-16 lg:grid-cols-[auto_1fr] lg:gap-20 lg:py-24">
        <div>
          <h2 id="titulo-opiniones" className="text-4xl">Lo que dicen</h2>
          <p className="font-rotulo mt-4 text-8xl leading-none text-sol lg:text-9xl">{nota}</p>
          <div className="mt-3 flex gap-1 text-sol" role="img" aria-label={`${nota} de 5 estrellas`}>
            {[1, 2, 3, 4, 5].map((n) => (
              <span key={n} className="relative size-6">
                <Star size={24} aria-hidden="true" />
                <span className="absolute inset-0 overflow-hidden" style={{ width: `${Math.max(0, Math.min(1, valoracion.media - n + 1)) * 100}%` }}>
                  <Star size={24} fill="currentColor" aria-hidden="true" />
                </span>
              </span>
            ))}
          </div>
          <a href={local.googleMaps} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-11 items-center font-semibold underline underline-offset-4 hover:text-sol">
            {valoracion.total} reseñas en Google
          </a>
        </div>
        <ul className="grid gap-9">
          {resenas.map((r, i) => (
            <li key={r.nombre}>
              <blockquote className={i === 0 ? 'text-2xl font-semibold leading-snug sm:text-4xl' : 'max-w-2xl text-xl leading-snug'}>«{r.texto}»</blockquote>
              <p className="mt-2 font-semibold text-sol">{r.nombre}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
