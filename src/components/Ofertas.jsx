import { plato } from '../data/menuData'
import { useCarrito } from '../lib/carrito'
import { dias } from '../data/restaurantData'
import { ahoraLocal } from '../lib/horario'
import { euros } from '../lib/pedido'
import { Comida, Precio } from './Piezas'

const e = (id) => euros(plato(id).precio * 100).replace(' ', '\u00a0')
const resto = () => [
  { id: 'plato-arroz', nombre: 'Plato kebab con arroz', extra: 'Todos los días' },
  { id: 'menu-taco', nombre: 'Menú taco', extra: `El taco solo, ${e('taco')}` },
  { id: 'durum-gratinado', nombre: 'Durum gratinado', extra: `En menú, ${e('menu-durum-gratinado')}` },
  { id: 'plato-gratinado', nombre: 'Plato gratinado', extra: `Infantil, ${e('gratinado-infantil')}` },
]

/** Las cinco ofertas de la primera página de su folleto. */
export default function Ofertas() {
  const { setFicha } = useCarrito()
  const k = plato('kebab-completo')
  const hoy = k.oferta && ahoraLocal().dia === k.oferta.dia
  const dia = k.oferta && dias[k.oferta.dia]
  return (
    <section aria-labelledby="titulo-ofertas" className="overflow-hidden bg-papel">
      <div className="mantel cinta" aria-hidden="true" />
      <div className="caja grid gap-4 py-12 lg:grid-cols-2 lg:gap-6 lg:py-24">
        <div className="relative flex min-h-[29rem] flex-col overflow-clip rounded-[2rem] bg-sol p-6 lg:min-h-0 lg:p-10">
          <h2 id="titulo-ofertas" className="titulo">{!dia ? 'Kebab completo' : hoy ? `Hoy es ${dia}` : <span className="inline-block first-letter:uppercase">{dia} de kebab</span>}</h2>
          <p className="mt-3 max-w-xs text-lg lg:text-xl">{dia ? `Kebab completo con la carne que quieras. Los demás días, ${euros(k.precio * 100)}.` : 'Pan turco, verdura, salsa de yogur y la carne que quieras.'}</p>
          <Precio centimos={(k.oferta ?? k).precio * 100} className="relative z-10 mt-5 text-8xl text-brasa lg:mt-8 lg:text-[9.5rem]" />
          <Comida foto={k.foto} sizes="(min-width: 1024px) 700px, 110vw" className="absolute -bottom-6 -right-[10%] w-[104%] max-w-none sm:-right-[4%] sm:w-[62%] -rotate-6 drop-shadow-2xl lg:-bottom-8 lg:-right-[9%] lg:w-[90%]" />
          <button type="button" disabled={k.agotado} onClick={() => setFicha({ id: k.id })} aria-label="Pedir kebab completo" className="absolute inset-0 rounded-[2rem]" />
        </div>
        <ul className="grid grid-cols-2 gap-4 lg:gap-6">
          {resto().map((o) => (
            <li key={o.id} className="tono-noche group relative flex flex-col overflow-hidden rounded-[1.75rem] !bg-hoja p-4 lg:p-6">
              <h3 className="text-[1.15rem] sm:text-2xl">
                <button type="button" disabled={plato(o.id).agotado} onClick={() => setFicha({ id: o.id })} className="text-left after:absolute after:inset-0 after:z-10 after:rounded-[1.75rem]">{o.nombre}</button>
              </h3>
              <p className="mt-1 text-[.95rem] leading-snug text-(--suave) sm:text-base">{plato(o.id).agotado ? 'Hoy no queda' : o.extra}</p>
              <Comida foto={plato(o.id).foto} sizes="(min-width: 1024px) 300px, 44vw" className="mx-auto my-3 h-28 w-full transition-transform duration-500 group-hover:scale-106 sm:h-40 lg:h-44" />
              <Precio centimos={plato(o.id).precio * 100} className="mt-auto text-[2rem] text-sol sm:text-5xl" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
