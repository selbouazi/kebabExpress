import { Link } from 'react-router-dom'
import { local } from '../data/restaurantData'

/** La fachada de verdad, con su rótulo encendido. */
export default function Portada() {
  return (
    <section id="inicio" aria-label="Express Kebab" className="portada relative isolate overflow-hidden bg-bosque text-papel">
      <picture>
        <source media="(max-width: 1023px)" srcSet="/fachada-m.webp" />
        <img src="/fachada.webp" alt="La entrada de Express Kebab, con el rótulo verde encendido encima de la puerta" width="1536" height="944" fetchPriority="high" className="fachada" />
      </picture>
      <div className="caja portada-dentro">
        <div className="w-full lg:flex lg:items-end lg:justify-between lg:gap-12">
          <h1 className="text-[2.9rem] sm:text-7xl lg:max-w-4xl lg:text-[5.75rem]">Kebab, tacos y pizza en Santa Oliva</h1>
          <div className="mt-6 flex shrink-0 flex-wrap gap-3 max-[359px]:gap-2 lg:mb-3">
            <Link to="/carta" className="boton boton-sol whitespace-nowrap max-[359px]:px-4 sm:px-9">Haz tu encargo</Link>
            <a href={`tel:${local.telefonoEnlace}`} className="boton boton-borde whitespace-nowrap max-[359px]:px-4">{local.telefono}</a>
          </div>
        </div>
      </div>
    </section>
  )
}
