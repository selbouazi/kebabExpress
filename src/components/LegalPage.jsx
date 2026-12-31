import { NavLink } from 'react-router-dom'
import { legales } from './Pie'

/** Página legal: a un lado de qué va y el resto de textos; al otro, punto por punto. */
export default function LegalPage({ titulo, resumen, fecha, puntos }) {
  return (
    <section>
      <div className="caja grid gap-x-20 gap-y-8 pb-20 pt-14 lg:grid-cols-[22rem_minmax(0,1fr)] lg:pb-28 lg:pt-24">
        <div>
          <h1 className="text-5xl lg:text-6xl">{titulo}</h1>
          <p className="mt-4 text-xl leading-snug">{resumen}</p>
          <nav aria-label="Textos legales" className="mt-7 flex flex-wrap gap-x-6 lg:flex-col">
            {legales.map(([a, t]) => (
              <NavLink key={a} to={a} className={({ isActive }) => `inline-flex min-h-11 w-fit items-center font-bold decoration-2 underline-offset-8 hover:underline ${isActive ? 'text-sol underline' : ''}`}>{t}</NavLink>
            ))}
          </nav>
        </div>
        <div className="max-w-3xl">
          <dl className="border-b border-papel/20">
            {puntos.map(([t, texto]) => (
              <div key={t} className="grid gap-x-8 gap-y-1 border-t border-papel/20 py-6 sm:grid-cols-[13rem_1fr]">
                <dt className="text-lg font-bold leading-snug">{t}</dt>
                <dd className="[&_a]:font-bold [&_a]:underline [&_a]:underline-offset-4">{texto}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-sm text-papel/75">Actualizado el {fecha}</p>
        </div>
      </div>
    </section>
  )
}
