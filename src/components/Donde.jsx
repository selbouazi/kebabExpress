import { useState } from 'react'
import { MapPin, Navigation } from 'lucide-react'
import { local, reparto } from '../data/restaurantData'
import { useCarrito } from '../lib/carrito'
import { resumenHorario } from '../lib/horario'

export default function Donde() {
  useCarrito() // se vuelve a pintar si el panel cambia el horario
  const [mapa, setMapa] = useState(false)
  return (
    <section id="donde" aria-labelledby="titulo-donde" className="scroll-mt-16 bg-sol">
      <div className="caja py-16 lg:py-24">
        <h2 id="titulo-donde" className="titulo">Aquí estamos</h2>
        <div className="mt-8 grid gap-8 lg:mt-12 lg:grid-cols-3 lg:gap-12">
          <address className="text-2xl font-bold not-italic leading-snug lg:text-3xl">{local.calle}<br />{local.ciudad}</address>
          <dl className="text-xl">
            {resumenHorario().map((h) => (
              <div key={h.dias} className="flex flex-wrap gap-x-3">
                <dt className="font-bold first-letter:uppercase">{h.dias}</dt><dd>{h.horas}</dd>
              </div>
            ))}
          </dl>
          <p className="text-lg">{reparto ? 'Recoge tu pedido o te lo llevamos.' : 'Pedidos para recoger en el local. Entrada accesible en silla de ruedas.'}</p>
        </div>
        <div className="mt-9 flex flex-wrap gap-3">
          <a href={local.comoLlegar} target="_blank" rel="noopener noreferrer" className="boton bg-tinta text-white hover:bg-hoja"><Navigation size={19} aria-hidden="true" /> Cómo llegar</a>
          <button type="button" onClick={() => setMapa(!mapa)} aria-expanded={mapa} className="boton boton-borde hover:!bg-white"><MapPin size={19} aria-hidden="true" /> {mapa ? 'Quitar el mapa' : 'Ver el mapa'}</button>
        </div>
        {mapa && <iframe title="Mapa de Express Kebab" src={local.mapa} className="cambia mt-8 h-96 w-full rounded-[2rem] border-0" />}
      </div>
    </section>
  )
}
