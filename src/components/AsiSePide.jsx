import { CheckCheck } from 'lucide-react'
import { plato } from '../data/menuData'
import { local } from '../data/restaurantData'
import { euros } from '../lib/pedido'
import { Comida } from './Piezas'

/** El chat del local con un pedido como los que manda la web. */
function Movil() {
  const precio = euros(plato('kebab-completo').precio * 100)
  return (
    <div className="movil">
      <div className="movil-arriba">
        <img src="/icono-180.png" alt="" loading="lazy" width="180" height="180" />
        <p><b>{local.nombre}</b><br /><span>{local.telefono}</span></p>
      </div>
      <div className="movil-mensaje">
        <p>Hola, quiero hacer este pedido:</p>
        <p className="mt-2"><b>1 x Kebab completo</b> ({precio})<br />- Mixto<br />- Sin cebolla</p>
        <p className="mt-2 flex items-end justify-between"><b>Total: {precio}</b><span>14:05 <CheckCheck size={15} /></span></p>
      </div>
    </div>
  )
}

const pasos = [
  ['Elige', 'Toca lo que quieras de la carta y ponlo a tu gusto.', 'bg-hoja',
    <Comida foto="kebab-completo" sizes="(min-width: 640px) 300px, 110px" className="w-[88%] sm:h-44 lg:h-52" />],
  ['Mándalo', 'Se abre WhatsApp con el encargo ya escrito. Solo tienes que enviarlo.', 'bg-hoja',
    <Movil />],
  ['Recógelo', `Te lo confirmamos, vienes a ${local.calle} y pagas aquí.`, 'bg-hoja',
    <img src="/fachada.webp" alt="" loading="lazy" width="1536" height="944" className="size-full object-cover object-[30%_0]" />],
]

export default function AsiSePide() {
  return (
    <section aria-labelledby="titulo-pasos">
      <div className="caja py-10 lg:py-16">
        <h2 id="titulo-pasos" className="titulo">Encarga y recoge</h2>
        <ol className="mt-8 grid gap-6 sm:grid-cols-3 lg:mt-12 lg:gap-8">
          {pasos.map(([t, d, fondo, dibujo], i) => (
            <li key={t} className="grid grid-cols-[7.5rem_1fr] items-center gap-5 sm:block">
              <div className={`grid h-30 place-items-center overflow-hidden rounded-xl sm:h-52 lg:h-64 ${fondo}`} aria-hidden="true">{dibujo}</div>
              <div className="sm:mt-5">
                <h3 className="flex items-baseline gap-2.5 text-2xl lg:text-3xl"><span className="font-precio not-italic text-sol" aria-hidden="true">{i + 1}</span>{t}</h3>
                <p className="mt-1 max-w-xs leading-snug lg:text-lg">{d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
