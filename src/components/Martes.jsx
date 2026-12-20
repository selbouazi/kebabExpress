import { plato } from '../data/menuData'
import { useCarrito } from '../lib/carrito'
import { ahoraLocal } from '../lib/horario'
import { euros } from '../lib/pedido'
import { Precio } from './Piezas'

const pasos = [
  ['Elige', 'Añade lo que quieras y ponlo a tu gusto.'],
  ['Mándalo', 'Se abre WhatsApp con el pedido ya escrito. Solo tienes que enviarlo.'],
  ['Recógelo', 'Te lo confirmamos, vienes a por él y pagas aquí.'],
]

export default function Martes() {
  const { setFicha, estado } = useCarrito()
  const k = plato('kebab-completo')
  const hoy = ahoraLocal().dia === k.oferta.dia
  const sirve = estado?.dia === k.oferta.dia
  return (
    <section className="caja grid gap-10 py-14 lg:grid-cols-2 lg:items-center lg:gap-16 lg:py-24">
      <div className="relative overflow-hidden rounded-3xl bg-brasa p-6 text-papel sm:p-9">
        <h2 className="relative z-10 text-4xl sm:text-5xl">{hoy ? 'Hoy es martes' : 'Los martes'}</h2>
        <p className="relative z-10 mt-2 text-lg">Kebab completo, con la carne que quieras.</p>
        <div className="mt-5 flex items-center justify-between gap-2">
          <div className="relative z-10">
            <Precio centimos={k.oferta.precio * 100} className="text-7xl text-sol sm:text-8xl" />
            <p className="mt-2">Los demás días, {euros(k.precio * 100)}</p>
          </div>
          <img src="/portada/kebab-m.webp" alt="" loading="lazy" width="560" height="345" className="-mr-16 w-1/2 min-w-52 rotate-6 sm:-mr-14" />
        </div>
        <button type="button" onClick={() => setFicha({ id: k.id })} className="boton relative z-10 mt-5 bg-sol text-tinta hover:bg-white">
          {sirve ? 'Pedir a 2,99 €' : 'Añadir kebab completo'}
        </button>
      </div>
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center lg:gap-8">
        <div className="flex-1">
          <h2 className="text-4xl">Así se pide</h2>
          <ol className="mt-5 grid gap-5">
            {pasos.map(([t, d], i) => (
              <li key={t} className="flex gap-4">
                <span className="font-rotulo w-9 shrink-0 text-4xl leading-none text-brasa" aria-hidden="true">{i + 1}</span>
                <div><h3 className="text-xl">{t}</h3><p>{d}</p></div>
              </li>
            ))}
          </ol>
        </div>
        <picture className="mx-auto w-52 shrink-0 lg:w-60">
          <source media="(prefers-reduced-motion: reduce)" srcSet="/logo.webp" />
          <img src="/mascota.webp" alt="La mascota de Express Kebab comiéndose un durum" loading="lazy" width="300" height="223" className="w-full" />
        </picture>
      </div>
    </section>
  )
}
