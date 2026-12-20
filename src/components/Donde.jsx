import { useState } from 'react'
import { MapPin, Navigation, Phone } from 'lucide-react'
import { local, reparto } from '../data/restaurantData'
import { resumenHorario } from '../lib/horario'

export default function Donde() {
  const [mapa, setMapa] = useState(false)
  return (
    <section id="donde" aria-labelledby="titulo-donde" className="caja grid scroll-mt-16 gap-8 py-16 lg:grid-cols-[1.35fr_1fr] lg:items-center lg:gap-16 lg:py-24">
      <figure>
        {mapa ? (
          <iframe title="Mapa de Express Kebab" src={local.mapa} className="aspect-[4/3] w-full rounded-3xl border-0 sm:aspect-[16/10]" />
        ) : (
          <img src="/local.webp" srcSet="/local-m.webp 640w, /local.webp 1200w" sizes="(min-width: 1024px) 700px, 92vw" alt="La entrada de Express Kebab, con el rótulo verde encima de la puerta" loading="lazy" width="1200" height="703" className="aspect-[4/3] w-full rounded-3xl object-cover sm:aspect-[16/10]" />
        )}
        <figcaption className="mt-2 flex min-h-11 items-center justify-between gap-4 text-sm text-tinta/80">
          {mapa ? 'Mapa de OpenStreetMap' : 'Foto del local retocada con IA'}
          <button type="button" onClick={() => setMapa(!mapa)} className="inline-flex min-h-11 items-center gap-2 text-base font-semibold text-tinta underline underline-offset-4 hover:text-brasa">
            <MapPin size={18} aria-hidden="true" /> {mapa ? 'Ver la foto' : 'Ver el mapa'}
          </button>
        </figcaption>
      </figure>
      <div>
        <h2 id="titulo-donde" className="text-4xl sm:text-5xl">Ven a por él</h2>
        <address className="mt-5 text-xl not-italic">{local.calle}<br />{local.ciudad}</address>
        <dl className="mt-5 text-xl">
          {resumenHorario().map((h) => (
            <div key={h.dias} className="flex flex-wrap gap-x-3">
              <dt className="font-bold first-letter:uppercase">{h.dias}</dt><dd>{h.horas}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-5">{reparto ? 'Recoge tu pedido o te lo llevamos.' : 'Pedidos para recoger en el local. Entrada accesible en silla de ruedas.'}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href={local.comoLlegar} target="_blank" rel="noopener noreferrer" className="boton boton-rojo"><Navigation size={19} aria-hidden="true" /> Cómo llegar</a>
          <a href={`tel:${local.telefonoEnlace}`} className="boton boton-borde"><Phone size={19} aria-hidden="true" /> {local.telefono}</a>
        </div>
      </div>
    </section>
  )
}
