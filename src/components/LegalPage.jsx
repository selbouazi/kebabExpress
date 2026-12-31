import { NavLink } from 'react-router-dom'
import { local } from '../data/restaurantData'
import { legales } from './Pie'

/** Lo legal como el ticket del pedido: el cocinero lo resume y debajo va cada punto. */
export default function LegalPage({ titulo, resumen, fecha, puntos }) {
  return (
    <section className="tono-noche">
      <div className="caja grid items-start gap-x-16 pb-20 pt-14 lg:grid-cols-[20rem_minmax(0,42rem)] lg:justify-center lg:pb-28 lg:pt-20">
        <div className="mx-auto max-w-xs text-center lg:sticky lg:top-28">
          <p className="bocadillo px-5 py-3 text-lg font-bold leading-snug" style={{ '--pico': '55%' }}>{resumen}</p>
          <img src="/chef.svg" alt="" width="1234" height="1341" className="cocinero mx-auto mt-5 h-auto w-36 lg:w-60" />
        </div>
        <div className="mt-6 min-w-0 lg:mt-0">
          <nav aria-label="Textos legales" className="grid grid-cols-2 gap-1 pb-5 sm:flex sm:justify-center lg:justify-start">
            {legales.map(([a, t]) => (
              <NavLink key={a} to={a} className={({ isActive }) => `flex min-h-11 items-center justify-center rounded-full px-4 font-bold transition-colors ${isActive ? 'bg-sol text-tinta' : 'hover:text-sol'}`}>{t}</NavLink>
            ))}
          </nav>
          <article className="ticket px-6 pb-7 pt-8 sm:px-10">
            <h1 className="text-[2.1rem] sm:text-5xl">{titulo}</h1>
            <dl className="mt-6">
              {puntos.map(([t, texto]) => (
                <div key={t} className="border-t-2 border-dashed border-tinta/25 py-5">
                  <dt className="text-lg font-extrabold">{t}</dt>
                  <dd className="mt-1">{texto}</dd>
                </div>
              ))}
            </dl>
            <p className="flex flex-wrap justify-between gap-x-6 border-t-2 border-dashed border-tinta/25 pt-4 text-sm text-tinta/75">
              <span>{local.nombre}, {local.telefono}</span>
              <span>Actualizado el {fecha}</span>
            </p>
          </article>
        </div>
      </div>
    </section>
  )
}
