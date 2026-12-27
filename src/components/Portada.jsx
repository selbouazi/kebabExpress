import { useState } from 'react'
import { Link } from 'react-router-dom'
import { plato } from '../data/menuData'
import { dias, local } from '../data/restaurantData'
import { useCarrito } from '../lib/carrito'
import { ahoraLocal, aHora, nombreDia } from '../lib/horario'
import { euros } from '../lib/pedido'

/* Lo que dice el cocinero. La primera frase depende del día y la hora; al tocarlo va cambiando. */
const frases = [
  '¿Pollo, ternera o mixto?',
  'Las pizzas van por número. La 12 es la de la casa.',
  'Prueba el durum gratinado, con el queso bien tostado.',
  '¿Lo quieres en menú? Va con patatas y bebida.',
]

function saludo(estado) {
  if (!estado) return 'Ahora está cerrado.'
  if (!estado.abierto) return `Ahora está cerrado. Abrimos ${nombreDia(estado)} a las ${aHora(estado.abre)}.`
  const { oferta } = plato('kebab-completo')
  if (oferta?.dia === ahoraLocal().dia) return `¡Hoy es ${dias[oferta.dia]}! Kebab completo a ${euros(oferta.precio * 100)}.`
  return '¡Hola! ¿Qué te pongo?'
}

/** La fachada de verdad, con su rótulo encendido, y el cocinero en la puerta. */
export default function Portada() {
  const { estado } = useCarrito()
  const [n, setN] = useState(0)
  const dice = n === 0 ? saludo(estado) : frases[(n - 1) % frases.length]
  return (
    <section id="inicio" aria-label="Express Kebab" className="portada relative isolate overflow-hidden bg-noche text-papel">
      <picture>
        <source media="(max-width: 1023px)" srcSet="/fachada-m.webp" />
        <img src="/fachada.webp" alt="La entrada de Express Kebab, con el rótulo verde encendido encima de la puerta" width="1536" height="944" fetchPriority="high" className="fachada" />
      </picture>
      <div className="caja portada-dentro">
        <div className="relative z-10 pb-9 text-center lg:pb-14 lg:text-left">
          <h1 className="text-[2.1rem] sm:text-5xl lg:text-[4.25rem]">Kebab, tacos y pizza en Santa Oliva</h1>
          <div className="mt-6 flex justify-center gap-3 max-[359px]:gap-2 lg:mt-8 lg:justify-start">
            <Link to="/carta" className="boton boton-sol whitespace-nowrap max-[359px]:px-4 sm:px-9">Haz tu encargo</Link>
            <a href={`tel:${local.telefonoEnlace}`} className="boton boton-borde whitespace-nowrap max-[359px]:px-4">{local.telefono}</a>
          </div>
        </div>
        <div className="cocinero-caja">
          <p key={n} role="status" className="cambia bocadillo relative z-10 mx-auto mb-2 w-fit max-w-[17rem] px-4 py-2.5 text-center text-[.95rem] font-bold leading-snug lg:mb-3 lg:max-w-[24rem] lg:px-5 lg:py-3 lg:text-lg" style={{ '--pico': '58%' }}>{dice}</p>
          <button type="button" onClick={() => setN(n + 1)} aria-label="Que el cocinero diga otra cosa" className="mx-auto block w-44 sm:w-64 lg:w-full">
            <span key={n} className={`block ${n ? 'bote' : ''}`}>
              <img src="/chef.svg" alt="" width="1234" height="1341" fetchPriority="high" className="cocinero h-auto w-full drop-shadow-2xl" />
            </span>
          </button>
        </div>
      </div>
    </section>
  )
}
