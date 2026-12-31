import { Accessibility, Navigation, Phone } from 'lucide-react'
import { local, reparto } from '../data/restaurantData'
import { useCarrito } from '../lib/carrito'
import { resumenHorario } from '../lib/horario'
import { Estado } from './Cabecera'

/** Las calles de verdad con los colores del local (public/mapa.svg, el local justo en el centro) y su cartel encima. */
export default function Donde() {
  useCarrito() // se vuelve a pintar si el panel cambia el horario
  const horas = resumenHorario()
  return (
    <section id="donde" aria-labelledby="titulo-donde" className="donde relative isolate scroll-mt-16 overflow-hidden bg-arena">
      <img src="/mapa.svg" alt="" width="3600" height="1400" loading="lazy" className="mapa" />
      <a href={local.comoLlegar} target="_blank" rel="noopener noreferrer" aria-label="Cómo llegar a Express Kebab, se abre en Google Maps" className="chincheta">
        <span className="chincheta-cartel"><img src="/rotulo.svg" alt="" width="1600" height="693" /></span>
      </a>
      <div className="caja pointer-events-none relative">
        <div className="cartel tono-noche pointer-events-auto">
          <h2 id="titulo-donde" className="titulo">Aquí estamos</h2>
          <address className="mt-4 text-xl font-bold not-italic leading-snug lg:text-2xl">{local.calle}<br />{local.ciudad}</address>
          <dl className="mt-6 border-y-2 border-dashed border-papel/25 py-5">
            {horas.map((h) => (
              <div key={h.dias} className={horas.length > 1 ? 'flex justify-between gap-4 text-lg' : ''}>
                <dt className="text-lg font-bold first-letter:uppercase">{h.dias}</dt>
                <dd className={horas.length > 1 ? 'tabular-nums' : 'font-precio mt-1 text-[2.6rem] leading-none text-sol sm:text-6xl'}>{h.horas}</dd>
              </div>
            ))}
            <div className="mt-3"><dt className="sr-only">Ahora</dt><dd><Estado /></dd></div>
          </dl>
          <p className="mt-5 flex items-start gap-3 leading-snug"><Accessibility size={22} aria-hidden="true" className="shrink-0 text-sol" /> {reparto ? 'Recoge tu pedido o te lo llevamos.' : 'Pedidos para recoger en el local.'} Entrada accesible en silla de ruedas.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={local.comoLlegar} target="_blank" rel="noopener noreferrer" className="boton boton-sol"><Navigation size={19} aria-hidden="true" /> Cómo llegar</a>
            <a href={`tel:${local.telefonoEnlace}`} className="boton boton-borde"><Phone size={19} aria-hidden="true" /> {local.telefono}</a>
          </div>
        </div>
      </div>
      <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer" className="absolute bottom-1 right-3 rounded bg-papel/80 px-1.5 text-xs font-semibold hover:underline">Mapa © OpenStreetMap</a>
    </section>
  )
}
