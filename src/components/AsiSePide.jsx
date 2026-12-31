import { local } from '../data/restaurantData'
import { Comida, IconoWhatsApp } from './Piezas'

const pasos = [
  ['Elige', 'Toca lo que quieras de la carta y ponlo a tu gusto.', 'bg-arena',
    <Comida foto="kebab-completo" sizes="(min-width: 640px) 300px, 110px" className="w-[88%] -rotate-6 sm:h-44 lg:h-52" />],
  ['Mándalo', 'Se abre WhatsApp con el encargo ya escrito. Solo tienes que enviarlo.', 'bg-hoja text-white',
    <>
      <span className="md:hidden"><IconoWhatsApp size={56} /></span>
      <p className="mensaje hidden md:block"><b>1 x Kebab completo</b><br />Carne: Mixto<br />Sin cebolla</p>
    </>],
  ['Recógelo', `Te lo confirmamos, vienes a ${local.calle} y pagas aquí.`, 'bg-arena',
    <img src="/chef.svg" alt="" loading="lazy" width="1234" height="1341" className="h-26 w-auto sm:h-44 lg:h-56" />],
]

export default function AsiSePide() {
  return (
    <section aria-labelledby="titulo-pasos" className="bg-papel">
      <div className="caja py-14 lg:py-24">
        <h2 id="titulo-pasos" className="titulo">Encarga y recoge</h2>
        <ol className="mt-8 grid gap-6 sm:grid-cols-3 lg:mt-12 lg:gap-8">
          {pasos.map(([t, d, fondo, dibujo], i) => (
            <li key={t} className="grid grid-cols-[7.5rem_1fr] items-center gap-5 sm:block">
              <div className={`grid h-30 place-items-center overflow-hidden rounded-[1.75rem] sm:h-52 lg:h-64 ${fondo}`} aria-hidden="true">{dibujo}</div>
              <div className="sm:mt-5">
                <h3 className="flex items-baseline gap-2.5 text-2xl lg:text-3xl"><span className="font-precio not-italic text-brasa" aria-hidden="true">{i + 1}</span>{t}</h3>
                <p className="mt-1 max-w-xs leading-snug lg:text-lg">{d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
