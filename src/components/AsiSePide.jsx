import { local } from '../data/restaurantData'

const pasos = [
  ['Elige', 'Toca lo que quieras de la carta y ponlo a tu gusto.'],
  ['Mándalo', 'Se abre WhatsApp con el encargo ya escrito. Solo tienes que enviarlo.'],
  ['Recógelo', `Te lo confirmamos, vienes a ${local.calle} y pagas aquí.`],
]

export default function AsiSePide() {
  return (
    <section aria-labelledby="titulo-pasos" className="bg-brasa text-white">
      <div className="caja py-16 lg:py-24">
        <h2 id="titulo-pasos" className="titulo">Encarga y recoge</h2>
        <ol className="mt-9 grid gap-8 lg:mt-14 lg:grid-cols-3 lg:gap-12">
          {pasos.map(([t, d], i) => (
            <li key={t} className="flex gap-5 lg:block">
              <span className="font-precio w-12 shrink-0 text-7xl leading-[.9] text-sol lg:text-8xl" aria-hidden="true">{i + 1}</span>
              <div><h3 className="text-2xl lg:mt-5 lg:text-3xl">{t}</h3><p className="mt-1.5 max-w-xs text-lg leading-snug">{d}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
